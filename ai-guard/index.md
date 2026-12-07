# AgentCurtain — Companion IDE Context & Secret Exposure Auditor

**Publisher:** Grey Annex (`https://greyannex.com`)  
**Shared Engine:** Built on the `com.envmatrix` 100% local secret & ignore-rule engine  
**Companion Plugin:** Pairs directly with **[EnvMatrix for JetBrains IDEs](../envmatrix/)**

---

## Why `.gitignore` Alone Does Not Stop AI Context Leaks

Developers routinely list `.env`, `.env.local`, and `application-local.yml` in `.gitignore` so secrets are never pushed to Git. However, many IDE-integrated AI coding assistants index or read local workspace files on disk unless those paths are also excluded in assistant-specific ignore files:

- **JetBrains AI Assistant / Junie:** `.aiexclude`
- **Cursor:** `.cursorignore`
- **Claude Code:** `.claudeignore`
- **GitHub Copilot / Windsurf / Codeium:** `.copilotignore`, `.windsurfignore`, `.codeiumignore`

---

## How EnvMatrix + AgentCurtain Work Together

1. **In [EnvMatrix](../envmatrix/):** The **AI Exposure** column inspects every configuration key and secret finding against your workspace's `.aiexclude`, `.cursorignore`, `.claudeignore`, and `.copilotignore` rules:
   - `EXPOSED_SECRET`: File contains a detected credential (`SECRET_RISK`) and is **not** excluded from AI coding assistants.
   - `EXPOSED_CONFIG`: Non-template configuration file (`.env`, `.env.production`, etc.) is readable by AI coding assistants.
   - `PROTECTED`: Covered by AI ignore rules (or template-only such as `.env.example`).
2. **In AgentCurtain (Plugin #2):** Extends the shared `com.envmatrix` engine across your entire repository tree (PEM certificates, cloud credential JSONs, SQL dumps, SSH configs, and `.env*` files) with 1-click `.aiexclude` / `.cursorignore` / `.claudeignore` synchronization and pre-commit verification.

---

## Quick Remediation Snippet

To protect local dotenv files immediately while keeping `.env.example` visible to AI assistants for schema context, add the following to `.aiexclude`, `.cursorignore`, and `.claudeignore`:

```gitignore
# Exclude live dotenv and local override files from AI context
.env
.env.*
!.env.example
!.env.template
```

---

## Zero Network Egress

Like every Grey Annex tool, **EnvMatrix** and **AgentCurtain** execute 100% locally inside your IDE with zero telemetry and zero outbound network calls.

- Explore **[EnvMatrix for JetBrains IDEs](../envmatrix/)**
- Contact & feedback: `support@greyannex.com`
