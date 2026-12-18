# Page Accessibility Checker (WCAG) — User Guide

**Works in:** Confluence Cloud
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. There is no remote server and no outside file of any kind: no fonts, scripts or images are loaded from the internet.

Page Accessibility Checker (WCAG) is a space page that checks the current Confluence pages in a space against nine automated checks from WCAG 2.1 Level AA: every page the space admin running the scan can open, up to 5,000, except pages you exclude. It lists what fails, says how to fix each one in the Confluence editor, and keeps a dated report that space admins can download as evidence, with the findings you accepted and why. Anyone who can view the space can check a single published page at any time.

**What it never does:** it never changes your pages. It has no permission to edit Confluence content, and every call it makes to Confluence only reads. It also does not claim that a page or a space conforms to WCAG: automated checks find only some accessibility problems (see [What automated checks cannot find](#what-automated-checks-cannot-find)).

![Page Accessibility Checker (WCAG) in Confluence Cloud](./assets/page_accessibility_checker_prod_clean.png)

---

## Who can use it

- **Space admins** (people with the admin permission on the space) can scan the space, read the space report, accept findings, change settings and download the report.
- **Everyone else who can view the space** can check one page at a time. They see `Ask a space admin to scan this space.` in place of the report.
- People who can't view the space see `You don't have access to this space.` and nothing else.

Access is checked with Confluence each time you use the page; the app keeps no list of who is an admin.

## Quick start

1. Open the space, and choose **Page Accessibility Checker (WCAG)** in the space's navigation.
2. As a space admin, choose **Scan this space**. The page shows how many pages it has checked as it goes.
3. When the scan is done, read **Findings and how to fix them**. Pages with the most failures come first.
4. Fix the pages in the Confluence editor, then scan again. The summary shows how many findings were fixed and how many are new since the last scan.
5. Choose **Download evidence report** to keep a dated copy.

To check one page, paste its link or its id into **Page link or id** and choose **Check page**. Nothing is stored. Only the published version of a page is checked: changes in an unpublished draft are not seen until they are published.

## What each check finds and how to fix it

| Check | WCAG 2.1 criterion | Fails when | How to fix |
| --- | --- | --- | --- |
| **C1 Image alt text** | 1.1.1 Non-text Content (A) | an image has no alt text, or its alt text is a file name (ending in `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg` or `.webp`) or just `image`, `picture`, `screenshot` or `photo` | Select the image, choose **Alt text**, and describe what it shows. |
| **C2 Heading levels** | 1.3.1 Info and Relationships (A) | a heading is more than one level deeper than the heading before it, or the first heading on the page is level 3 or deeper | Change this heading to the level shown, or add the missing level above it. |
| **C3 Empty heading** | 1.3.1 (A), 2.4.6 Headings and Labels (AA) | a heading has no text | Delete the empty heading or give it text. |
| **C4 Table headers** | 1.3.1 (A) | a table with at least 2 rows and 2 columns has no header cell in its first row or first column | Select the first row, choose **Header row**. |
| **C5 Lists typed by hand** | 1.3.1 (A) | 2 or more paragraphs in a row start with `- `, `* `, `• `, `· ` or a number followed by `.` or `)` | Turn these lines into a bulleted or numbered list. |
| **C6 Link text** | 2.4.4 Link Purpose (In Context) (A) | the link text is a web address, or is `click here`, `here`, `read more`, `more`, `learn more`, `link`, `this link`, `this`, `details`, `go`, or a phrase your space admin added | Replace the link text with words that say where it goes. |
| **C7 Text contrast** | 1.4.3 Contrast (Minimum) (AA) | coloured text has a contrast ratio below 3:1 in Heading 1 (shown at 27px, meeting WCAG's large-text size) or below 4.5:1 in Headings 2 to 6 and body text | Use a darker text colour or a lighter background. |
| **C8 Page title** | 2.4.2 Page Titled (A) | the title is shorter than 3 characters, starts with `Copy of `, or is `Untitled`, `New page`, `Page` or `Draft` | Give the page a title that says what it is about. |
| **C9 Video captions** (review) | 1.2.2 Captions (Prerecorded) (A) | the page has an embedded video | Check this video has captions. |

C1 to C8 are **Fail** findings. C9 is a **Review** finding: the app can see that a video is there, but not whether it has captions, so a person has to look.

A few details:

- **Link text** is compared ignoring case, extra spaces and punctuation at the end, so `Click here.` matches `click here`. Smart links that show the target page's title are not checked.
- **Contrast** uses the WCAG formula and rounds the ratio down to one decimal place, so 4.49:1 counts as 4.4:1 and fails. The background is the text's highlight colour, else the table cell's colour, else white. Text with only a highlight colour is checked against the default text colour. Only the light theme is checked. Text in a colour the app can't read is not flagged; the summary says how many such text runs were not checked.
- **Where** tells you where to look: the nearest heading above the problem and which element it is, for example `Heading "Setup" › table 2`, or `Top of page`.
- A page with more than 50 findings shows the first 50 and says how many more there are.
- A very large page (more than 50,000 elements, or nested more than 100 deep), or one Confluence returns in a form the app can't read, is listed as **Not checked**, with no findings.

## What automated checks cannot find

Automated checks find only some accessibility problems. A page with no findings may still need a person to check reading order, the meaning of alt text, captions and more. For example, the app can't tell whether:

- alt text actually describes the image, or whether an image is decorative;
- the page reads in a sensible order, or headings describe the text under them;
- colour is the only way some meaning is shown;
- a video has captions or an audio track has a transcript;
- attachments such as PDF or Office files are accessible.

Use the report as a list of things to fix, not as proof that a page is accessible.

## Running a scan

**Scan this space** reads the space's current pages from Confluence, 50 at a time, and checks each one.

- Only space admins can start, continue or cancel a scan.
- The scan runs while the page is open. If you close the page part-way, the next time a space admin opens it the page shows **Continue scan**, which carries on from where it stopped.
- **Cancel scan** stops the scan and throws away what it had found. The previous report is unchanged.
- The previous report stays on screen until the new one is complete.
- Only one scan runs at a time in a space. A scan nobody has moved on for 10 minutes is replaced when someone chooses **Scan this space** again.
- If Confluence asks the app to slow down, the page shows `Confluence is rate limiting this site. The scan continues in N seconds.` and carries on by itself. Nothing is lost.
- A scan checks up to 5,000 pages. In a larger space the report says `Stopped after 5,000 pages; the space has more.`
- **The scan sees what the admin who runs it can see.** Pages that admin can't open are not checked. The report says `Checked as the space admin who ran the scan; pages they cannot open are not included.`
- Pages are not scanned on a schedule; scan again when you want new figures.

## The report

The summary shows when the scan ran and how long it took, how many pages were checked, how many have failures, findings by check (with how many were fixed and how many are new since the last scan), and how many pages were skipped or not checked.

- **Pages with findings** lists 25 pages at a time, most failures first. Filter by check and by severity (**Fail** or **Review**).
- Each finding shows the check, its WCAG criterion, the failing text (cut to 120 characters), where it is and how to fix it. Choose the page title to open the page in a new tab.
- **Pages you can't open are hidden.** If another admin's scan included pages you can't open, those rows are left out for you and the summary says `N pages are hidden because you can't open them.`
- **History** shows the last 12 scans: when each finished, pages checked, failures and accepted findings.

## Accepting a finding ("Not an issue")

Some findings are not problems. For example, an image that is only decoration doesn't need alt text that describes it, so `Decorative` is a fair reason to accept a C1 finding. A link phrase can be clear in its context.

1. Choose **Not an issue** on the finding.
2. Type a reason (required, up to 200 characters). Optionally set an end date, up to 365 days ahead.
3. Choose **Save**.

- An accepted finding is listed under **Accepted** with its reason, and is not counted as a failure. This holds in later scans for as long as the same element is still on the page.
- When the end date passes, the finding counts as a failure again, and the exception shows `Ended` with its date.
- An exception whose page or element is gone shows `Page not found` or `No longer found`.
- **Remove** deletes an exception; the finding counts as a failure again straight away.
- A space can hold 2,000 exceptions. At the limit, a new one is refused until you remove some.
- The reason is kept as you typed it. The app records when an exception was made, but not who made it.
- An unsaved reason is kept in your browser, so it's still there if the dialog closes by mistake.

## Excluding pages and adding link phrases

- **Exclude page** on a report row skips that page in later scans. Excluded pages are listed in **Settings** with **Include again**. A space can exclude up to 500 pages.
- **Extra link phrases:** add up to 30 phrases (each up to 40 characters, one per line) that say nothing about where a link goes, then choose **Save link phrases**. They apply to the next scan and to **Check page**.
- If another admin changed the settings while you had them open, **Save** says `Someone else changed these settings. Reload and try again.` and nothing is saved.

## Downloading the report

Both downloads hold the latest finished report.

- **Download CSV** saves `accessibility-SPACEKEY-YYYY-MM-DD.csv` with one line per finding and per accepted finding. Columns: Page id, Title, Page version, Link, Check, WCAG criterion, Severity, Status (`fail`, `review`, `accepted` or `accepted until` a date), Detail, Where, How to fix. Cells that start with `=`, `+`, `-` or `@` are neutralised, so a spreadsheet won't run them as formulas.
- **Download evidence report** saves `accessibility-SPACEKEY-YYYY-MM-DD.html`: one self-contained page with no scripts. It states the standard (`WCAG 2.1 Level AA, automated checks only`), when the scan ran and how long it took, what was in scope (pages checked, skipped, excluded and not checked), counts by check, findings by page with links, accepted findings with their reasons and end dates, the history table, and the sentence about what automated checks can't find. Open it in any browser, print it, or save it as a PDF.

Pages hidden from you are left out of both downloads.

## Knowledge bases behind a help center

A knowledge base linked to a Jira Service Management help center is a Confluence space. Open that space and scan it like any other. The scan checks the pages as the space admin who runs it sees them.

## Limits

| Limit | Value |
| --- | --- |
| Pages checked per scan | 5,000 |
| Findings listed per page | 50 |
| Failing text shown per finding | 120 characters |
| Report rows per screen | 25 |
| Excluded pages per space | 500 |
| Extra link phrases per space | 30, each up to 40 characters |
| Accepted exceptions per space | 2,000 |
| Exception reason | 200 characters |
| Exception end date | up to 365 days ahead |
| Scans kept in the history | 12 |

## What is not supported

- Fixing pages. The app only reads; you fix each page in the Confluence editor.
- Scheduled scans. Scans run while a space admin has the page open.
- Attachments (PDF, Office files), page templates, blog posts, whiteboards, databases, comments and archived pages.
- Unpublished drafts. Only the published version of a page is checked.
- Contrast in the dark theme.

## Licence

With an inactive licence you can still check single pages, read the last report and download it, but scanning, **Not an issue**, **Remove**, **Exclude page**, **Include again** and **Save link phrases** are unavailable, and the page shows `Your Page Accessibility Checker (WCAG) license is inactive. You can still check pages, read the last report and download it, but not scan or change anything.`

## Data stored and how to remove it

The app stores, in your site's Forge app storage, for each space: the latest report (page ids, titles, version numbers and short excerpts of failing elements), the progress of a running scan (deleted when the scan ends or is cancelled), the accepted exceptions and the reasons typed for them, the excluded pages and extra link phrases, and counts from the last 12 scans. It stores no Atlassian account ids, names or email addresses. **Check page** stores nothing.

Everything is kept until the app is uninstalled. Your browser keeps an unsaved exception reason; clear your browser's site data to remove it.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep each space's latest report, the progress of a running scan, accepted exceptions, settings and the history of the last 12 scans. |
| `read:space:confluence` | Check what you can do in the space (view it, or administer it) before anything is shown or changed. |
| `read:page:confluence` | Read the space's current pages and their content to run the checks, read one page for **Check page**, and check which report rows you can open. The app only reads; it never changes Confluence. |

## FAQ

**Is my data sent anywhere?** No. The app makes no outbound calls. Everything it stores stays in your site's Forge app storage.

**Does a clean report mean my space is accessible?** No. It means the nine automated checks found nothing. A person still needs to check what automated checks can't, such as whether alt text is meaningful and whether videos have captions.

**Can the app fix the problems for me?** No, on purpose. It never edits your pages; each finding says how to fix it in the editor.

**Why are some pages missing from the report?** The scan checks only pages the admin who ran it can open, and the report hides rows for pages you can't open. Excluded pages are skipped.

**Does this help with the ADA Title II web rule?** The U.S. Department of Justice's web accessibility rule for state and local governments uses WCAG 2.1 Level AA as its standard, with deadlines that depend on the size of the entity; see [ADA.gov](https://www.ada.gov/) for the rule and its dates. The app can help you find and track some problems on your Confluence pages. It does not make anyone compliant, and it is not legal advice.
