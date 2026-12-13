# Docs-as-Code Sync — User Guide

**Works in:** Confluence Cloud (settings page, a page banner, and an inbound web trigger address)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. Your pipeline sends Markdown to a Forge web trigger hosted by Atlassian, and pages are written through Confluence's own API.
**Cloud:** commercial Confluence Cloud only. Not offered for Atlassian Government Cloud.

Keep your documentation as Markdown in Git, and let your CI pipeline publish it to Confluence on every push. The folder becomes a page tree under a parent page you choose; files that didn't change are skipped; each synced page carries a banner that says where it comes from.

---

## Set up a sync target

You need to be a Confluence administrator.

1. Go to **Confluence settings → Apps → Docs-as-Code Sync** and click **New target**.
2. Give it a **Name**, pick the **Space**, then find the **Parent page** by part of its title, its page ID or its address. New pages go under it.
3. Choose what happens **When someone edits a synced page in Confluence**: replace their edits on the next sync (the default), or leave the page and log it.
4. Click **Save target**. The app checks that it can write pages under the parent first.
5. Copy the three values the dialog shows. **The token is shown only once.**
   - the **token**: store it as a secret named `DOCS_SYNC_TOKEN` in your CI system;
   - the **web trigger address**: `--url`;
   - the **target ID**: `--target`.

You can have up to 10 targets, for example one per repository. **New token** replaces a target's token at once; the old one stops working. **Check access** repeats the write check. **Delete** removes the target and what the app stored for it; the pages stay in Confluence.

## Push from your pipeline

Download [`docs-sync-push.mjs`](./tools/docs-sync-push.mjs) into your repository, for example as `tools/docs-sync-push.mjs`. It is one file with no dependencies and needs Node 20 or later.

```bash
DOCS_SYNC_TOKEN=<token> node tools/docs-sync-push.mjs --url "<address>" --target <target ID> --dir docs
```

| Option | Meaning |
| --- | --- |
| `--url` | The web trigger address. Never put the token in it. |
| `--target` | The target ID. |
| `--dir` | The folder to publish. Every `.md` file under it is sent, except in folders starting with a dot and `node_modules`. |
| `--repo` | The label shown in the banner. Defaults to `GITHUB_REPOSITORY`, `CI_PROJECT_PATH` or `BITBUCKET_REPO_FULL_NAME`. |
| `--commit` | The commit hash. Defaults to `GITHUB_SHA`, `CI_COMMIT_SHA` or `BITBUCKET_COMMIT`. |
| `--run-id` | Name of this sync. Defaults to a random ID; pass the same one to resume. |
| `--part-bytes` | Largest request, default 900000 bytes. |
| `--max-calls` | How many times to ask the app to keep writing before stopping, default 200. |
| `--dry-run` | Count the files and parts, check them, and send nothing. |

The token is read only from `DOCS_SYNC_TOKEN`, never from a flag, so it stays out of command lines and logs. The script checks every file against the app's rules before it sends anything.

### GitHub Actions

```yaml
name: Sync docs to Confluence
on:
  push:
    branches: [main]
    paths: ["docs/**"]
concurrency:
  group: docs-sync
  cancel-in-progress: false
permissions:
  contents: read
jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Sync docs to Confluence
        run: node tools/docs-sync-push.mjs --url "$DOCS_SYNC_URL" --target "$DOCS_SYNC_TARGET" --dir docs
        env:
          DOCS_SYNC_TOKEN: ${{ secrets.DOCS_SYNC_TOKEN }}
          DOCS_SYNC_URL: ${{ vars.DOCS_SYNC_URL }}
          DOCS_SYNC_TARGET: ${{ vars.DOCS_SYNC_TARGET }}
```

### GitLab CI

```yaml
docs-sync:
  image: node:20
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      changes: ["docs/**/*"]
  resource_group: docs-sync
  script:
    - node tools/docs-sync-push.mjs --url "$DOCS_SYNC_URL" --target "$DOCS_SYNC_TARGET" --dir docs
```

Add `DOCS_SYNC_TOKEN` as a masked CI/CD variable, and `DOCS_SYNC_URL` and `DOCS_SYNC_TARGET` as ordinary ones.

### Bitbucket Pipelines

```yaml
pipelines:
  branches:
    main:
      - step:
          name: Sync docs to Confluence
          image: node:20
          script:
            - node tools/docs-sync-push.mjs --url "$DOCS_SYNC_URL" --target "$DOCS_SYNC_TARGET" --dir docs
```

Add `DOCS_SYNC_TOKEN` as a secured repository variable.

### Publish generated docs

Anything that writes Markdown into a folder works: an API reference generator, a changelog tool or your own script. Generate first, then push that folder:

```bash
npx typedoc --plugin typedoc-plugin-markdown --out build/api-docs
node tools/docs-sync-push.mjs --url "$DOCS_SYNC_URL" --target "$DOCS_SYNC_TARGET" --dir build/api-docs
```

## How folders and files become pages

- Each folder becomes a page with the folder's name. If the folder has an `index.md` or `README.md`, that file is the folder's page; otherwise the folder page lists its children.
- A `README.md` or `index.md` at the top of `--dir` becomes one page above everything else. Without one, the top-level pages sit directly under the parent page.
- A page's title is the `title:` in the file's front matter, else its first `# heading`, else the file name with dashes and underscores turned into spaces (`release-notes_2026.md` becomes "release notes 2026"). Titles longer than 255 characters are cut.
- Page titles must be unique in a Confluence space. Two files with the same title both fail and neither is written. A title already used by a page the app didn't create also fails; rename one of them.
- At most 1,000 files per sync, 100,000 bytes per file and 10 folder levels. The script refuses a sync over the first two limits before sending anything. A file more than 10 folder levels deep is named in the script's output; the app skips it, writes the rest and lists it as failed in the sync log.

## Links and images

- A link to another Markdown file in the same sync, such as `[Setup](../guide/setup.md)`, becomes a link to that file's page. Links to sections (`setup.md#install`) go to the page; the section part is dropped and logged.
- A link to a file that isn't in the sync stays as plain text and is logged.
- `https` and `mailto` links are kept as they are.
- Images aren't synced yet. An image from an `https` address is shown; an image stored in the repository is replaced by `[image: alt text]` and logged once per file.

## Edits made in Confluence

Every synced page starts with a banner: "Synced from *repository*: *path*. Edit it in Git; changes made here are replaced on the next sync." The **Docs-as-Code Sync** macro shows the same information with the time and commit of the last sync.

If someone edits a synced page anyway, the next sync replaces their edits (and logs it), or, if you chose to leave such pages, skips the page and logs it. A synced page deleted in Confluence is created again. A page in a space that needs page approval can't be updated by the app; it is logged and left alone.

The app never moves or deletes pages. A page whose file moved to another folder in Git keeps its place in Confluence.

## Files removed from Git

When a file that was synced before is missing from a sync, its page is left in Confluence and listed under **Pages no longer in Git** in the sync log. **Forget** stops tracking it; delete or archive the page yourself if you no longer need it. If the file comes back, the app updates the same page again.

## Large syncs, rate limits and resuming

The app writes up to 40 pages per request and tells the script to keep going until everything is written; unchanged files cost no Confluence call. If Confluence asks the app to slow down, or `--max-calls` runs out, the script stops with exit code 75 and prints the `--run-id` to resume with. Run the same command again with that `--run-id`; the app continues where it stopped. A sync that isn't finished within 24 hours expires and its files are deleted.

Only one sync per target runs at a time. Another one gets exit code 4 until the first finishes, or 15 minutes after its last request.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Done: every file is in Confluence. |
| 1 | Done with errors: some files failed. See the sync log in Confluence settings. |
| 2 | A usage problem, `DOCS_SYNC_TOKEN` not set, or a file the app would refuse. Nothing was sent. |
| 3 | Wrong token, no active license, or no sync target set up. |
| 4 | Another sync for this target is running. |
| 5 | The app refused a request, didn't know the run, or a request was too large. |
| 70 | An unexpected error, or the network failed after 3 retries. |
| 75 | Not finished: rate limited or `--max-calls` reached. Resume with the printed `--run-id`. |

## The sync log

**Confluence settings → Apps → Docs-as-Code Sync** shows the last 50 syncs: when, which target, the commit, how many pages were created, updated, unchanged and failed, and up to 100 messages per sync. Rejected requests (a wrong token, for example) are logged without any of the request's content.

## Security

- Every request needs the target's token. The app stores only a SHA-256 hash of it and compares in constant time. A wrong token gets HTTP 401 and changes nothing.
- The Markdown your pipeline sends is stored only until its sync ends, or for 24 hours at most.
- Page content is converted to Confluence's own format; raw HTML in Markdown is shown as text, and nothing in a file can run code in Confluence.
- The app writes only pages it created, under the parent page you chose.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the sync targets, a hash of each token, which file maps to which page, the sync in progress and the sync log. |
| `read:space:confluence` | List the spaces you can see when you choose a target space. |
| `read:page:confluence` | Find the parent page, and read the version of pages the app created before updating them. |
| `write:page:confluence` | Create and update pages under the parent page you chose. |

Pages are written by the app itself, because no Confluence user is present when a pipeline pushes. Choosing spaces and parent pages on the settings page uses your own permissions.

## FAQ

**Does my documentation pass through your servers?** No. The web trigger is hosted by Atlassian Forge, and the app has no outbound network access.

**Can it sync from Confluence back to Git?** No. Git is the source; changes flow one way.

**Does it work with GitLab, Bitbucket or other CI systems?** Yes. Anything that can run Node 20 can run the script.
