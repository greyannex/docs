# Privacy Policy — EnvMatrix (Grey Annex)

**Effective:** November 28, 2026  
**Publisher:** Grey Annex (`https://greyannex.com`)  
**Product:** EnvMatrix (`com.envmatrix.plugin`)

EnvMatrix runs 100% locally inside your JetBrains IDE JVM process. It stores only lightweight UI preferences in your local IDE settings and transmits nothing to Grey Annex or any third party. We cannot see your code, configuration files, environment values, or detected secrets.

This policy covers EnvMatrix published by Grey Annex on the JetBrains Marketplace. It does not cover JetBrains products or JetBrains Marketplace purchasing services, which are governed by [JetBrains' Privacy Policy](https://www.jetbrains.com/legal/docs/privacy/privacy/).

## Local-Only Architecture and Zero Network Egress

- **In-IDE execution:** All parsing (`.env*`, Docker Compose, Dockerfiles, `application*.yml`/`.properties`, GitHub Actions, `.envmatrix.yml`), multi-language code-reference scanning, AI ignore-file checks (`.aiexclude`, `.cursorignore`, `.claudeignore`, `.copilotignore`), Secret Guard entropy analysis, pre-commit checks, `.env.example` sync planning, and JSON/SARIF v2.1.0 report exports execute entirely on your local machine inside the JetBrains IDE JVM.
- **No outbound network requests:** EnvMatrix operates no backend servers, collects no analytics or crash telemetry, and performs zero outbound HTTP/socket calls from plugin code. Clicking optional documentation links (such as [AgentCurtain](../../ai-guard/)) opens your default system browser only when explicitly clicked by you.

## What EnvMatrix Stores Locally

EnvMatrix stores only local IDE workspace/application UI state using standard IntelliJ Platform settings storage on your machine:

| Scope | Stored Locally on Your Machine | Transmitted Off-Machine |
| --- | --- | --- |
| IDE Project / Application Settings | UI preferences such as the `***` masked-display toggle state, Commit Guard enabled/disabled toggle, and matrix filter/sort selections. | Never |
| Optional User-Initiated Exports | Masked JSON or SARIF v2.1.0 files written to your local workspace only when you click **Export Report**, or `.env.example` updates when you confirm **Sync .env.example**. | Never |

## What We Do Not Collect

- **No project data:** We do not collect, copy, upload, or log your source code, `.env` keys or values, Docker/YAML/workflow files, `.envmatrix.yml` policies, or Secret Guard findings.
- **No personal identifiers from the IDE:** EnvMatrix does not collect JetBrains account usernames, emails, machine IDs, IP addresses, cookies, analytics events, or advertising identifiers.
- **No remote diagnostics:** EnvMatrix does not send crash reports or usage metrics to Grey Annex.

## Licensing and JetBrains Marketplace Order Metadata

- **Offline license verification inside the IDE:** EnvMatrix checks license status locally through JetBrains' built-in `LicensingFacade` and offline PKIX certificate verification (`CheckLicenseVerifier`) against JetBrains root certificates bundled in the plugin. No network request is made by EnvMatrix during verification.
- **JetBrains s.r.o. as Merchant of Record:** Paid subscriptions (`$2.90/month` or `$29/year` Individual; `$5.90/month` or `$59/year` Organization) and 30-day evaluation trials are processed by **JetBrains s.r.o.** as Merchant of Record through JetBrains Marketplace. JetBrains may share limited buyer/order metadata (such as licensee name, organization, contact email, country, and license/order ID) with Grey Annex strictly for customer support, license troubleshooting, and tax/accounting compliance.
- **Refunds:** Billing and refund requests are handled by JetBrains s.r.o. in accordance with the JetBrains Marketplace Terms of Use and refund policy.

## Retention and Deletion

- **IDE state:** Uninstalling EnvMatrix removes the plugin from your IDE. Resetting or deleting your IDE project/application configuration files clears all locally stored EnvMatrix preferences.
- **Support emails:** If you contact `support@greyannex.com`, we retain your support correspondence only as long as needed to resolve your inquiry and maintain business records. Please redact real passwords, tokens, and confidential values before emailing screenshots or logs.

## Security, Children, and Policy Changes

- **Security:** Contact `security@greyannex.com` (include `[SECURITY]` in the subject line). We target acknowledgment of security reports within 2 business days.
- **Children:** EnvMatrix is a software-development tool for professionals and organizations and is not directed at children under 13 (or the equivalent minimum age in your jurisdiction).
- **Changes:** If we update this Privacy Policy, we will update the effective date above. We will provide at least **30 days advance notice** before any change takes effect that introduces new data collection or alters local storage behavior.

## Contact

Grey Annex  
North Charleston, SC 29405, United States  
Website: `https://greyannex.com`  
Support: `support@greyannex.com`  
Legal inquiries: `legal@greyannex.com`  
Security reports: `security@greyannex.com`
