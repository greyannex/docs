#!/usr/bin/env node
/*
 * Docs-as-Code Sync: push a folder of Markdown from a CI job to Confluence.
 *
 *   node docs-sync-push.mjs --url <triggerUrl> --target <targetId> --dir <docsFolder>
 *     [--repo <label>] [--commit <sha>] [--run-id <id>] [--part-bytes <n>] [--max-calls <n>] [--dry-run]
 *
 * The token comes from the DOCS_SYNC_TOKEN environment variable only, so it never
 * appears in a command line or a log. Node 20 or later, no dependencies. Exit
 * codes: 0 done, 1 done with errors, 2 usage or a file the app would refuse,
 * 3 unauthorized / unlicensed / not configured, 4 busy, 5 invalid / unknown run /
 * too large, 70 error or network failure, 75 rate limited or --max-calls reached
 * (run it again with the same --run-id to resume).
 *
 * Grey Annex, https://greyannex.com. Copy of record:
 * apps/docs-as-code-sync/tools/docs-sync-push.mjs.
 */
import crypto from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const MAX_FILE_BYTES = 100000;
const MAX_FILES = 1000;
const MAX_PARTS = 64;
const MAX_PATH_CHARS = 300;
const MAX_DEPTH = 10;
const RUN_ID_RE = /^[A-Za-z0-9._-]{8,64}$/;
const COMMIT_RE = /^[0-9a-f]{7,64}$/;
const TARGET_RE = /^t[a-z2-7]{10}$/;
// Seconds between retries of a network error or a 5xx: 2, 4, 8. Tests shorten it.
const RETRY_BASE_MS = Number(process.env.DOCS_SYNC_RETRY_BASE_MS) || 2000;
const EXIT = {
  done: 0,
  "done-with-errors": 1,
  unauthorized: 3,
  "license-inactive": 3,
  unlicensed: 3,
  "not-configured": 3,
  busy: 4,
  invalid: 5,
  "unknown-run": 5,
  "too-large": 5,
  error: 70,
  "rate-limited": 75,
};
const MESSAGES = {
  unauthorized: "The app refused the token. Check DOCS_SYNC_TOKEN and --target, or make a new token in Confluence settings.",
  "license-inactive": "The app's license isn't active on this site.",
  unlicensed: "The app's license isn't active on this site.",
  "not-configured": "No sync targets are set up yet. Create one in Confluence settings.",
  busy: "Another sync for this target is running. Try again when it finishes or after 15 minutes.",
  invalid: "The app refused the request. See the sync log in Confluence settings.",
  "unknown-run": "The app doesn't know this run (it may have expired). Start again without --run-id.",
  "too-large": "A request was over the app's size limit. Try a smaller --part-bytes.",
  "done-with-errors": "Some files failed. See the sync log in Confluence settings.",
};

// What an answer means when its body isn't the app's JSON (a proxy or gateway page, say).
const HTTP_STATUS = { 401: "unauthorized", 402: "license-inactive", 404: "unknown-run", 409: "busy", 413: "too-large", 429: "rate-limited" };

class UsageError extends Error {}

/** Runs a file-system read, turning a failure into a usage error that names the path. */
function readOrRefuse(what, read) {
  try {
    return read();
  } catch (err) {
    throw new UsageError(`${what}: this job can't read it (${err && err.code ? err.code : "error"}).`);
  }
}

function parseArgs(argv) {
  const opts = { partBytes: 900000, maxCalls: 200, dryRun: false };
  const names = { "--url": "url", "--target": "target", "--dir": "dir", "--repo": "repo", "--commit": "commit", "--run-id": "runId", "--part-bytes": "partBytes", "--max-calls": "maxCalls" };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") opts.dryRun = true;
    else if (Object.hasOwn(names, arg) && i + 1 < argv.length) opts[names[arg]] = argv[++i];
    else throw new UsageError(`Unknown or incomplete option: ${arg}`);
  }
  const env = process.env;
  opts.repo ??= env.GITHUB_REPOSITORY || env.CI_PROJECT_PATH || env.BITBUCKET_REPO_FULL_NAME;
  opts.commit ??= env.GITHUB_SHA || env.CI_COMMIT_SHA || env.BITBUCKET_COMMIT;
  opts.runId ??= crypto.randomUUID();
  opts.partBytes = Number(opts.partBytes);
  opts.maxCalls = Number(opts.maxCalls);
  return opts;
}

function checkOptions(opts) {
  if (!opts.url || !opts.target || !opts.dir) throw new UsageError("Give --url, --target and --dir.");
  let url;
  try {
    url = new URL(opts.url);
  } catch {
    throw new UsageError("--url is not a valid address.");
  }
  const local = url.hostname === "127.0.0.1" || url.hostname === "localhost";
  if (url.protocol !== "https:" && !(local && url.protocol === "http:")) throw new UsageError("--url must start with https://");
  if (url.searchParams.has("token")) throw new UsageError("Don't put the token in --url; set DOCS_SYNC_TOKEN instead.");
  if (!TARGET_RE.test(opts.target)) throw new UsageError("--target is the target ID shown in Confluence settings (t followed by 10 characters).");
  if (!opts.repo || opts.repo.trim().length === 0 || opts.repo.length > 200) throw new UsageError("Give --repo (1 to 200 characters).");
  if (!COMMIT_RE.test(String(opts.commit || "").toLowerCase())) throw new UsageError("Give --commit as a commit hash (7 to 64 hex characters).");
  opts.commit = opts.commit.toLowerCase();
  if (!RUN_ID_RE.test(opts.runId)) throw new UsageError("--run-id must be 8 to 64 letters, digits, dots, dashes or underscores.");
  if (!Number.isInteger(opts.partBytes) || opts.partBytes < 1000) throw new UsageError("--part-bytes must be a whole number of at least 1000.");
  if (!Number.isInteger(opts.maxCalls) || opts.maxCalls < 1) throw new UsageError("--max-calls must be a whole number of at least 1.");
  if (!readOrRefuse(opts.dir, () => statSync(opts.dir)).isDirectory()) throw new UsageError(`${opts.dir}: --dir must be a folder.`);
}

/** Every *.md under `dir`, skipping dot folders and node_modules, as sorted forward-slash paths. */
function collect(dir) {
  const found = [];
  const walk = (rel) => {
    const entries = readOrRefuse(path.join(dir, rel), () => readdirSync(path.join(dir, rel), { withFileTypes: true }));
    for (const entry of entries) {
      const child = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        if (!entry.name.startsWith(".") && entry.name !== "node_modules") walk(child);
      } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
        found.push(child);
      }
    }
  };
  walk("");
  return found.sort();
}

/**
 * The app's rules that refuse a whole run, checked before anything is sent. A file
 * too deep for the app is still sent: the app skips just that file and lists it as
 * failed in the sync log, so the script names it here first.
 */
function readFiles(dir, paths) {
  if (paths.length === 0) throw new UsageError(`No Markdown files under ${dir}.`);
  if (paths.length > MAX_FILES) throw new UsageError(`${paths.length} files; the app takes at most ${MAX_FILES} per run.`);
  const seen = new Set();
  return paths.map((rel) => {
    const bad = rel.length > MAX_PATH_CHARS || /[\u0000-\u001f\u007f\\]/.test(rel) || rel.split("/").some((s) => s === "" || s === "." || s === "..");
    if (bad) throw new UsageError(`${rel}: the app doesn't accept this path (at most ${MAX_PATH_CHARS} characters, no control characters).`);
    if (seen.has(rel.toLowerCase())) throw new UsageError(`${rel}: another file differs from it only in letter case.`);
    seen.add(rel.toLowerCase());
    if (rel.split("/").length > MAX_DEPTH) console.error(`${rel}: more than ${MAX_DEPTH} folder levels; the app will skip it and list it as failed in the sync log.`);
    const bytes = readOrRefuse(rel, () => readFileSync(path.join(dir, rel)));
    if (bytes.length > MAX_FILE_BYTES) throw new UsageError(`${rel}: ${bytes.length} bytes; the app takes files up to ${MAX_FILE_BYTES} bytes.`);
    const content = bytes.toString("utf8");
    return { path: rel, content, sha256: crypto.createHash("sha256").update(content, "utf8").digest("hex") };
  });
}

const partSize = (body) => Buffer.byteLength(JSON.stringify(body), "utf8");

/** Greedy packing in path order; each part's request body stays under `limit` bytes. */
function packParts(files, limit, base) {
  const parts = [];
  let current = [];
  for (const file of files) {
    const next = [...current, file];
    if (partSize({ ...base, index: parts.length, files: next }) <= limit) {
      current = next;
      continue;
    }
    if (current.length === 0) throw new UsageError(`${file.path}: too big for one request at --part-bytes ${limit}.`);
    parts.push(current);
    current = [file];
    if (partSize({ ...base, index: parts.length, files: current }) > limit) {
      throw new UsageError(`${file.path}: too big for one request at --part-bytes ${limit}.`);
    }
  }
  if (current.length > 0) parts.push(current);
  if (parts.length > MAX_PARTS) throw new UsageError(`${parts.length} parts; the app takes at most ${MAX_PARTS}. Raise --part-bytes.`);
  return parts;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** POST one action; returns the app's status word. Retries network errors and 5xx (not a 4xx). */
async function send(opts, token, body) {
  let lastProblem = "";
  for (let attempt = 0; attempt <= 3; attempt += 1) {
    if (attempt > 0) await sleep(RETRY_BASE_MS * 2 ** (attempt - 1));
    let res;
    try {
      res = await fetch(opts.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(120000),
      });
    } catch (err) {
      lastProblem = `network error (${err && err.cause && err.cause.code ? err.cause.code : err.name})`;
      continue;
    }
    let status = "";
    try {
      status = String((await res.json()).status || "");
    } catch {
      status = "";
    }
    const retry = res.status >= 500 && (status === "error" || !Object.hasOwn(EXIT, status));
    if (retry) {
      lastProblem = `HTTP ${res.status}`;
      continue;
    }
    if (Object.hasOwn(EXIT, status) || status === "received" || status === "in-progress") return status;
    return HTTP_STATUS[res.status] || `http-${res.status}`;
  }
  console.error(`Gave up after 3 retries: ${lastProblem}`);
  return "error";
}

function finish(status, opts) {
  const code = Object.hasOwn(EXIT, status) ? EXIT[status] : status.startsWith("http-4") ? 5 : 70;
  if (status === "done") console.log("Done. Every file is in Confluence.");
  else if (MESSAGES[status]) console.error(MESSAGES[status]);
  else if (code !== 75) console.error(`The app answered ${status}.`);
  if (code === 75) console.error(`Not finished yet. Run the same command again with --run-id ${opts.runId} to resume.`);
  return code;
}

async function main(argv) {
  const opts = parseArgs(argv);
  checkOptions(opts);
  const token = process.env.DOCS_SYNC_TOKEN || "";
  if (!token && !opts.dryRun) throw new UsageError("Set DOCS_SYNC_TOKEN to the target's token (store it as a CI secret).");
  const files = readFiles(opts.dir, collect(opts.dir));
  const parts = packParts(files, opts.partBytes, { action: "part", runId: opts.runId, targetId: opts.target });
  const bytes = files.reduce((n, f) => n + Buffer.byteLength(f.content, "utf8"), 0);
  console.log(`${files.length} files, ${parts.length} parts, ${bytes} bytes. Run ${opts.runId}.`);
  if (opts.dryRun) return 0;
  const base = { runId: opts.runId, targetId: opts.target };
  let status = await send(opts, token, { action: "begin", ...base, commit: opts.commit, repo: opts.repo.trim(), fileCount: files.length, partCount: parts.length });
  if (status !== "received") return finish(status, opts);
  for (let i = 0; i < parts.length; i += 1) {
    status = await send(opts, token, { action: "part", ...base, index: i, files: parts[i] });
    if (status !== "received") return finish(status, opts);
  }
  for (let calls = 0; calls < opts.maxCalls; calls += 1) {
    status = await send(opts, token, { action: "continue", ...base });
    if (status !== "in-progress") return finish(status, opts);
    console.log("Writing pages…");
  }
  return finish("rate-limited", opts);
}

main(process.argv.slice(2)).then(
  (code) => process.exit(code),
  (err) => {
    console.error(err instanceof UsageError ? err.message : `Unexpected error: ${err && err.message ? err.message : err}`);
    process.exit(err instanceof UsageError ? 2 : 70);
  }
);
