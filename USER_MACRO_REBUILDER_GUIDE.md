# User Macro Rebuilder — User Guide

![User Macro Rebuilder rendering on a Confluence Cloud page](assets/user_macro_rebuilder_prod_clean.png)

**Works in:** Confluence Cloud (a page in Confluence settings, and a macro you can put on any page)
**Hosting:** runs entirely on Atlassian Forge, with no outbound network access. Rebuilt macros are kept in your site's Forge app storage.
**Cloud:** commercial Confluence Cloud only. Not offered for Atlassian Government Cloud.

Atlassian's migration tools don't move Data Center user macros to Cloud, so pages that used them show "Unknown macro". User Macro Rebuilder lets a Confluence admin paste each user macro's template, as it is, into Cloud. The app reads its parameters, lists anything Cloud can't run, and shows a live preview. Page editors then insert **User Macro Rebuilder**, choose the macro and fill in its parameters. A usage scan finds the pages that still hold an old macro.

---

## Getting started

1. Go to **Confluence settings → Apps → User Macro Rebuilder**. A new site shows "No rebuilt macros yet. Paste a Data Center user macro to start."
2. Click **New macro**.
3. Type a **Name** (1 to 64 letters, digits, hyphens or underscores; it can't be changed later) and a **Title** (what editors pick from, up to 100 characters). A **Description** (up to 500 characters) is optional.
4. Choose the **Macro body** setting that matches the macro's body processing in Data Center (see below).
5. Paste the macro's template into **Template**, including its `## @param` lines. The **Parameters** table, the **Problems** list and the **Preview** update as you type.
6. Click **Save**. **Save** stays disabled while any problem marked as an error remains.

### Where to find the template in Data Center

In Data Center, go to **General configuration → User macros**, click **Edit** next to the macro and copy everything in **Template**. Note the **Macro body processing** setting on the same page.

| Data Center body processing | Choose | What happens |
| --- | --- | --- |
| No macro body | No body | The macro has no body. |
| Escaped | Plain text escaped | The body is shown as text. |
| Unrendered | Plain text | The body is inserted as written; the HTML safety rules below still apply. |
| Rendered | Rendered (kept as plain text) | Kept as plain text: formatting in the body is not applied, and the **Problems** list says so. |

### Parameters

Each `## @param` line becomes an input in the macro's settings, in the same order:

```
## @param colour:title=Colour|type=enum|enumValues=green,amber,red|required=true|default=green
## @param text:title=Text|type=string|required=true|default=Done
```

Supported: `title`, `type` (`string`, `int`, `boolean`, `enum`; other Data Center types become text inputs and the **Problems** list says so), `required`, `default`, `enumValues`, `multiple` (for `enum`), `desc` and `hidden`. A macro can have up to 30 parameters, and a value can be up to 2,000 characters.

## The template language

Rebuilt macros run in the app's own template interpreter, which supports the part of Velocity that user macros mostly use. Nothing in a template can reach Confluence's Java objects, call an API or run script.

| You write | It does |
| --- | --- |
| `$paramX`, `${paramX}`, `$body` | Inserts the value. An unset parameter stays as written (`$paramX`), as in Data Center; `$!paramX` gives nothing instead. |
| `\$paramX` | A literal `$paramX`. |
| `$generalUtil.htmlEncode($paramX)` | Inserts the value as text, with `& < > " '` escaped. |
| `#if(...)`, `#elseif(...)`, `#else`, `#end` | Branches. Conditions use `==`, `!=`, `!`, `&&`, `\|\|` and parentheses. A value on its own is true when it is set, not empty and not `false`. |
| `#foreach($item in $paramX.split(","))` ... `#end` | Repeats for each item of a list (up to 100 items). Inside the loop, `$velocityCount` and `$foreach.count` count from 1, `$foreach.index` from 0, and `$foreach.hasNext` is true until the last item. |
| `#set($name = "...")` | Sets a variable you can use from there on, including a default for a parameter: `#if(!$paramcolour)#set($paramcolour = "grey")#end`. Double-quoted strings fill in `$references`; single-quoted ones don't. Up to 50 variables per macro. |
| `$content.id` | The id of the page the macro is on. |
| `## comment`, `#* comment *#` | Removed. |

Templates can be up to 20,000 characters; `#if` and `#foreach` nest up to 8 deep.

### What the output can contain

Everything a macro renders passes through an HTML allowlist before anyone sees it. What isn't on the list is removed, and the preview lists what was removed.

- **Kept:** paragraphs and line breaks, headings, `div` and `span`, bold, italic, underline, strikethrough, sub- and superscript, `code` and `pre`, quotes, lists, tables (with `colspan` and `rowspan`), and links.
- **Links** keep `http://`, `https://`, `mailto:`, `/` (this site) and `#` addresses, and open in a new tab.
- **Attributes:** `class` and `title` only. `style` is removed: use the classes below instead.
- **Removed:** scripts, styles, frames, forms, images, SVG and every `on…` event attribute.

**Classes** for a consistent look, in light and dark themes:

| Class | Use |
| --- | --- |
| `umr-panel` with `umr-panel-info`, `umr-panel-note`, `umr-panel-warning`, `umr-panel-success` or `umr-panel-error` | A coloured box. |
| `umr-badge` with `umr-badge-green`, `umr-badge-amber`, `umr-badge-red`, `umr-badge-blue` or `umr-badge-grey` | A status lozenge. |
| `umr-table` | A bordered table. |
| `umr-muted`, `umr-center`, `umr-right` | Grey text; centred or right-aligned text. |

A macro's output can be up to 100,000 characters. Over that, the page shows "This macro's output is too large to show (over 100,000 characters)."

## What isn't supported, and what to do instead

The **Problems** list names each line Cloud can't run, and gives a hint for the common ones:

| Data Center template uses | Hint |
| --- | --- |
| `$action.dateFormatter…`, `$content.getCreationDate()`, other dates | Dates aren't available to a rebuilt macro. Add a date parameter, or put Confluence's own date element next to the macro. |
| `$content.getTitle()`, `$space.getName()`, `$space.getKey()` | Add a parameter for this text. The page id is available as `$content.id`. |
| `$helper.renderConfluenceMacro(…)`, `$action.helper…` | A rebuilt macro can't run another macro. Insert that macro on the page beside this one. |
| `$req.contextPath`, `$req.getParameter(…)` | Use a link that starts with /wiki for pages on this site. Request values aren't available. |
| `#macro`, `#parse`, `#include` | Paste the shared block into each macro that uses it. |
| arithmetic, and `<` or `>` comparisons | Only == and != comparisons are supported. Pass the computed value as a parameter. |

### Before and after

**Inline styles become classes.**

```
## Before
<div style="background:#fff7d6;border:1px solid #e2b203;padding:8px">$paramtext</div>
## After
<div class="umr-panel umr-panel-warning">$paramtext</div>
```

**Page and space details become parameters.**

```
## Before
<h2>$content.getTitle()</h2>
## After
## @param heading:title=Heading|type=string|required=true
<h2>$paramheading</h2>
```

**Links to this site start with /wiki.**

```
## Before
<a href="$req.contextPath/display/$paramspace">Space home</a>
## After
<a href="/wiki/spaces/$paramspace/overview">Space home</a>
```

**Counting uses the loop counters, not arithmetic.**

```
## Before
#set($n = 0)
#foreach($item in $paramitems.split(","))#set($n = $n + 1)<li>$n. $item</li>#end
## After
#foreach($item in $paramitems.split(","))<li>$velocityCount. $item</li>#end
```

**A shared `#macro` block is pasted where it is used.**

```
## Before
#macro(banner $text)<div class="umr-panel">$text</div>#end
#banner($paramheading)
## After
<div class="umr-panel">$paramheading</div>
```

## Inserting the macro on a page

1. Edit a page, type `/` and insert **User Macro Rebuilder**. Its settings open.
2. Choose a macro by its title. Its description and one input per parameter appear: text, number, a checkbox for yes/no, or a list. Defaults are filled in.
3. Fill in the required parameters (marked "required"; an empty one shows "Fill in …" and **Save** stays disabled) and, if the macro has a body, the **Body**. The preview shows what readers will see.
4. Click **Save** and publish the page.

The values are saved in the page itself, up to 8 KB per macro (with a body of up to 4,000 characters). Unsaved values are kept in your browser until you save or click **Reset**.

**What readers may see instead of the macro:**

- "Choose a macro in the macro settings." when the macro was inserted but never set up.
- "The macro NAME no longer exists. Ask a Confluence admin to restore it in User Macro Rebuilder." when its definition was deleted.
- "Missing required parameter: LABEL." when a required value is empty.

When an admin changes a macro, every page that uses it shows the change the next time it is opened. Parameters added later take their defaults on existing pages; values for parameters that were removed are ignored.

When a page is exported to PDF or shown where apps can't run, Confluence shows its own placeholder instead of the macro.

## Editing and deleting a macro

Open a macro from the list on the **Definitions** tab, change it and click **Save**. If another admin saved it after you opened it, the app says "Someone else changed NAME since you opened it. Reload to see their version." and keeps your text so you can copy it. Unsaved edits are kept in your browser if the page reloads.

**Delete** asks for confirmation. Pages that use the macro then show that it no longer exists; nothing on those pages is changed, so saving a macro with the same name brings them back.

A site can have up to 200 rebuilt macros. The app keeps a log of the last 50 changes (which macro, whether it was saved or deleted, and when).

## Finding pages that use a macro

Open the **Usage scan** tab:

1. Enter up to 20 macro names in **Macro names**, separated by commas. Names without a rebuilt macro can be scanned too, so you can find pages that still need an old macro before you rebuild it.
2. Leave **All spaces** ticked, or untick it and enter up to 50 space keys.
3. Click **Scan**. The page keeps the scan going and shows progress; **Stop** stops it.

The scan uses Confluence search as you, so it finds only pages you can see, and only once Confluence has indexed them. Each search request counts toward your site's Confluence API rate limits. If Confluence asks the app to slow down, the scan pauses ("Paused by Atlassian's rate limit"), waits as long as Confluence asks and carries on by itself. A scan stops at 5,000 results and says so; narrow it to fewer spaces to see the rest.

The results list each page's space, title (linking to the page), id, macro and how it was found. **Export CSV** downloads them; cells that start with `=`, `+`, `-` or `@` get a leading `'` so spreadsheets don't run them as formulas. The last 5 scans are kept; pick one from **Past scans** to see its results again.

## Uninstalling

Uninstalling the app deletes its stored macros, scans and change log with the installation. Pages that use a rebuilt macro no longer show it. Copy the templates you want to keep first.

## Permissions

| Scope | Why |
| --- | --- |
| `storage:app` | Keep the rebuilt macro definitions, the list of rebuilt macros, the last 5 usage scans and the change log. |
| `search:confluence` | Run the usage scan as you: a Confluence search for pages that hold a given macro. |
| `read:space:confluence` | Look up, as you, the spaces a usage scan covers when it reads pages space by space instead of searching. |
| `read:page:confluence` | Read pages as you, when a usage scan reads pages space by space, to count how often a macro appears on each. |

Every Confluence call is made with your own permissions. From those calls the app keeps only each found page's id, title and space key, in the scan results.

## FAQ

**Does our content pass through your servers?** No. The app has no outbound network access; everything stays in your site's Forge app storage.

**Can a rebuilt macro run script on our pages?** No. Templates run in the app's own interpreter, not as code, and the output passes through the HTML allowlist above before it is shown.

**Who can change rebuilt macros?** Rebuilt macros are managed on the app's page in Confluence settings, and the app refuses changes made from anywhere else. Anyone who can edit a page can insert a rebuilt macro and fill in its parameters.

**Does the app store who made a change?** No. It stores no Atlassian account IDs, names or email addresses; the change log records which macro changed and when.
