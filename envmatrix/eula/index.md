# End-User License Agreement (EULA) — EnvMatrix (Grey Annex)

**Effective:** November 28, 2026  
**Licensor:** Grey Annex, North Charleston, SC 29405, United States (`https://greyannex.com`)  
**Product:** EnvMatrix (`com.envmatrix.plugin`)

This End-User License Agreement ("EULA") is a legal agreement between **Grey Annex** ("Licensor", "we", "us") and you, either an individual or a single legal entity ("Customer", "You"), governing your installation and use of **EnvMatrix** ("Software") distributed through the **JetBrains Marketplace**. By installing, activating, evaluating, or using the Software, You agree to be bound by this EULA.

## 1. JetBrains Marketplace Reseller and Non-Party Disclaimer

1. **JetBrains is not a party to this EULA.** You acquire licenses for the Software through the JetBrains Marketplace operated by **JetBrains s.r.o.** JetBrains s.r.o. acts solely as a Marketplace reseller / Merchant of Record for the Software and is **not a party** to this EULA.
2. **No JetBrains liability.** JetBrains s.r.o. has no responsibility or liability for the Software, its functionality, maintenance, support, security, or Customer's compliance with this EULA or use of the Software.
3. **Marketplace terms supremacy for billing.** Your purchases, subscriptions, renewals, taxes, invoicing, refunds, and 30-day evaluation trials via JetBrains Marketplace are also subject to the JetBrains Marketplace Terms of Use. Where JetBrains Marketplace Terms of Use govern Marketplace billing, refunds, or account administration, those terms control as between You and JetBrains s.r.o.

## 2. License Grant and Tiers

Subject to Your compliance with this EULA and payment of applicable fees (if any), Grey Annex grants You a limited, non-exclusive, non-transferable, non-sublicensable, revocable license to install and use the Software in supported JetBrains IDEs solely for Your internal development or business purposes:

1. **Free Tier:** When used without an active paid license or evaluation trial, EnvMatrix provides the full read-only N-file configuration and code-reference drift matrix across all supported formats, inline editor diagnostics, and Secret Guard display masking.
2. **30-Day Evaluation Trial:** During an active evaluation trial issued via JetBrains Marketplace, You may evaluate all Pro and Organization features strictly for internal evaluation for up to 30 days.
3. **Paid Pro / Organization Subscription:** While You hold an active paid Individual (`$2.90/month` or `$29/year`) or Organization (`$5.90/month` or `$59/year`) subscription via JetBrains Marketplace (at the price shown on the Marketplace listing at purchase), You may use all Pro and Organization features (pre-commit secret and undeclared-variable Commit Guard, idempotent `.env.example` synchronization, editor quick-fixes, AI Exposure analysis, shared `.envmatrix.yml` team policy configuration, and masked JSON / SARIF v2.1.0 report export) in accordance with JetBrains seat/user licensing rules.

## 3. Restrictions

You may NOT, and may not permit any third party to:

1. Rent, lease, lend, sell, resell, sublicense, distribute, or host the Software as a service for third parties.
2. Copy, modify, adapt, translate, or create derivative works of the Software, except as expressly permitted by applicable mandatory law.
3. Reverse engineer, decompile, or disassemble the Software, except to the narrow extent expressly permitted by applicable law notwithstanding this limitation.
4. Circumvent, disable, tamper with, or bypass JetBrains `LicensingFacade`, `CheckLicenseVerifier`, `FeatureGate`, product-code verification, or any license/trial enforcement mechanism.

## 4. Customer Data, Ownership, and Developer-Aid Disclaimers

1. **You own your data.** You retain all right, title, and interest in and to your source code, configuration files, and `.env` assets. EnvMatrix executes 100% locally in your IDE and claims no rights to your code or data. Our [Privacy Policy](../privacy/) forms part of this EULA.
2. **Lawful use.** You are responsible for ensuring you have the right to scan and edit the repositories and configuration files opened in your IDE.
3. **Developer-Aid Disclaimer (Not Legal or Regulatory Advice).** EnvMatrix's Secret Guard, Commit Guard, AI Exposure column, type inference, drift diagnostics, `.envmatrix.yml` checks, `.env.example` synchronization, and JSON/SARIF exports are automated **developer aids** only. They do **not** guarantee security, secret-free repositories, AI tool isolation, or regulatory/audit compliance. Deterministic prefix, glob, and entropy heuristics may not detect every credential format or AI assistant behavior, and You remain solely responsible for credential rotation, vaulting, repository access controls, and reviewing every diff or exported report before committing or sharing files.

## 5. Support and Updates

1. **Support:** Support is provided by Grey Annex via `support@greyannex.com` (hours: Monday–Friday, US Eastern Time, excluding US public holidays). Response targets are 2 business days (Critical), 3 business days (Major), and 5 business days (General); these are targets and not a guaranteed SLA.
2. **Updates:** Grey Annex may provide updates, bug fixes, or compatibility patches for newer JetBrains IDE builds. Updates are governed by this EULA unless accompanied by a separate license agreement.

## 6. Warranty Disclaimer ("AS IS")

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"**, WITH ALL FAULTS AND WITHOUT WARRANTY OF ANY KIND. GREY ANNEX DISCLAIMS ALL WARRANTIES, EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT, AND DOES NOT WARRANT THAT THE SOFTWARE WILL BE UNINTERRUPTED, ERROR-FREE, OR DETECT ALL SECRETS, AI EXPOSURES, OR CONFIGURATION DRIFT.

## 7. Limitation of Liability and Indemnification

1. **Exclusion of consequential damages.** TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL GREY ANNEX (OR JETBRAINS S.R.O. AS MARKETPLACE RESELLER) BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS INTERRUPTION ARISING OUT OF OR RELATED TO THIS EULA OR THE SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
2. **Liability cap.** TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, GREY ANNEX'S AGGREGATE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THIS EULA OR THE SOFTWARE SHALL NOT EXCEED THE TOTAL FEES ACTUALLY PAID BY YOU FOR ENVMATRIX IN THE **TWELVE (12) MONTHS** IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM (OR USD $10.00 IF YOU USE ONLY THE FREE TIER OR EVALUATION TRIAL).
3. **Indemnification.** You agree to indemnify, defend, and hold harmless Grey Annex and JetBrains s.r.o. (solely in its capacity as Marketplace reseller) from and against any third-party claims, damages, liabilities, and expenses arising out of your unlawful use of the Software, the code or data you process with the Software, or your breach of this EULA.

## 8. Termination, Changes, and Governing Law

1. **Termination.** This EULA remains effective until terminated. You may terminate it at any time by uninstalling the Software. Your license rights terminate automatically upon expiration or cancellation of your subscription/trial (reverting to Free Tier only if permitted, or terminating upon material breach of Section 3). Upon termination, you must stop using and uninstall the Software.
2. **Changes to this EULA.** Grey Annex may update this EULA by posting a revised version with an updated effective date at least **30 days** before the changes take effect for existing paid Customers. Continued use of the Software after the effective date constitutes acceptance of the updated EULA.
3. **Governing law and venue.** This EULA is governed by the laws of the **State of South Carolina, United States**, without regard to conflict-of-laws principles, and any dispute shall be resolved in the state or federal courts located in South Carolina, unless mandatory consumer or local law in your jurisdiction requires otherwise.
4. **General.** If any provision of this EULA is held unenforceable, the remaining provisions remain in full force. Failure to enforce any right is not a waiver. You may not assign this EULA without Grey Annex's prior written consent; Grey Annex may assign this EULA in connection with a merger, acquisition, or sale of the Software.

## Contact

Grey Annex  
North Charleston, SC 29405, United States  
Website: `https://greyannex.com`  
Support: `support@greyannex.com`  
Legal inquiries: `legal@greyannex.com`
