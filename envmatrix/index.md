# EnvMatrix for JetBrains IDEs — User Guide

**Publisher:** Grey Annex  
**Plugin ID:** `com.envmatrix.plugin`  
**Compatibility:** IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider, PhpStorm, DataGrip, CLion (`2025.1+`, single `.zip`)

**EnvMatrix** brings a 100% local environment-variable and configuration drift matrix directly into your JetBrains IDE. It aligns keys across `.env*`, Docker Compose, `Dockerfile`, Spring/Micronaut `application*.yml`/`.properties`, and GitHub Actions workflows against real source-code reads—without rebuilding or duplicating JetBrains' bundled `.env` code completion or Find Usages.

---

## Free Tier vs. Pro / Organization

| Capability | Free Tier (`$0`) | Pro (`$29/yr`) & Org (`$59/yr`) + 30-Day Trial |
| --- | :---: | :---: |
| Unified N-file drift matrix across all 6 config formats | Yes | Yes |
| 6-language code-reference scan (Python, JS/TS, Java/Kotlin, Go, C#, PHP) | Yes | Yes |
| Inline editor drift & Secret Guard diagnostics | Yes | Yes |
| Reversible `***` value masking for screen sharing | Yes | Yes |
| **Pre-commit VCS blocker** (`SECRET_RISK` & `UNDECLARED_USAGE`) | — | **Yes** |
| **Idempotent 1-click `.env.example` sync** | — | **Yes** |
| **1-click editor quick-fixes** (mask/replace secret, add to `.env.example`) | — | **Yes** |
| **`AI Exposure` column** (`.aiexclude` / `.cursorignore` / `.claudeignore` audit) | — | **Yes** (links to [AgentCurtain](../ai-guard/)) |
| **Shared `.envmatrix.yml` team policy** | — | **Yes** |
| **Masked JSON & SARIF v2.1.0 report export** | — | **Yes** |

---

## Shared Team Configuration (`.envmatrix.yml`)

Commit a `.envmatrix.yml` (or `.envmatrix.yaml`) file at your repository root to standardize rules across your team:

```yaml
syncTarget: .env.example
requiredKeys:
  - DATABASE_URL
  - APP_ENV
ignoredKeys:
  - LOCAL_DEV_TRACE
ignoredPaths:
  - test-fixtures/**
allowlistPatterns:
  - "^mock_token_.*$"
aiIgnoreFiles:
  - .aiexclude
  - .cursorignore
  - .claudeignore
  - .copilotignore
commitGuard:
  blockOnSecrets: true
  blockOnUndeclared: true
  blockOnMissingRequired: true
```

---

## Companion Tool: AgentCurtain

Even when `.env` is listed in `.gitignore`, local IDE AI assistants can still read unignored workspace files unless excluded via `.aiexclude`, `.cursorignore`, or `.claudeignore`. EnvMatrix's **AI Exposure** column highlights exposed secret/config rows and pairs directly with **[AgentCurtain](../ai-guard/)**, which shares the same deterministic local detection core.

---

## Legal & Support

- [EnvMatrix Privacy Policy](./privacy/)
- [EnvMatrix End-User License Agreement (EULA)](./eula/)
- Support: `support@greyannex.com`
