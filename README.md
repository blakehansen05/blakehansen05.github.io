# Blake Hansen — Fixed Income & Equity Research

Personal research portfolio: two credit pitches and two equity pitches, each with a written report and a pitch deck. Every PDF opens in an in-page viewer and can be downloaded.

No coding is needed to update it. Everything below is done on github.com in your browser.

---

## 1. Put the site online (one time)

1. **Create a GitHub account** at github.com. Your username becomes part of the web address, so pick something professional (e.g. `blakehansen`).
2. Click the **+** in the top-right corner → **New repository**.
   - **Repository name:** `YOUR-USERNAME.github.io`, typed exactly with your own username. Example: `blakehansen.github.io`
   - Select **Public**.
   - Leave the other boxes unchecked → click **Create repository**.
3. **Unzip** `blake-hansen-research.zip` on your computer.
   - Windows: right-click → **Extract All**.
   - Mac: double-click it.
4. On the new repository page, click the link **uploading an existing file**. If you don't see it, use **Add file → Upload files**.
5. Open the unzipped `blake-hansen-research` folder. Select **everything inside it** (`index.html`, `pitch.html`, `README.md` and the `assets` folder) and drag it all onto the GitHub upload box. Do not drag the zip itself.
6. Wait for the files to finish uploading, then click the green **Commit changes** button.
7. Go to **Settings** (tab at the top of the repository) → **Pages** (left menu).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Under **Branch**, choose `main` and `/ (root)` → **Save**.
8. Wait 1–2 minutes and refresh the Pages screen. It shows **"Your site is live at https://YOUR-USERNAME.github.io"**.

---

## 2. Add your pitch PDFs

The site looks for these exact file names in the `assets/docs` folder:

| Pitch | Written report | Pitch deck |
|---|---|---|
| FI-01 (first bond pitch) | `fi-01-report.pdf` | `fi-01-deck.pdf` |
| FI-02 (second bond pitch) | `fi-02-report.pdf` | `fi-02-deck.pdf` |
| EQ-01 (first equity pitch) | `eq-01-report.pdf` | `eq-01-deck.pdf` |
| EQ-02 (second equity pitch) | `eq-02-report.pdf` | `eq-02-deck.pdf` |
| Resume (already added) | `resume.pdf` | |

1. **Rename your PDFs** on your computer to match the table. Use all lowercase and hyphens, no spaces.
   - Windows tip: in File Explorer, click **View → Show → File name extensions** first. That way you don't end up with `fi-01-report.pdf.pdf`.
2. On GitHub, open your repository → click **assets** → click **docs**.
3. Click **Add file → Upload files** and drag in your renamed PDFs.
4. Click **Commit changes**. Files with the same name replace the placeholders.
5. Wait 1–2 minutes and refresh your site.

Keep each PDF under 25 MB. That is the most GitHub accepts through the browser.

---

## 3. Edit the text and numbers

All the words and numbers live in one file: `assets/js/content.js`.

1. On GitHub, open **assets → js → content.js**.
2. Click the **pencil icon** (Edit this file) in the top-right of the file.
3. Change only the text **inside the quotation marks**. Delete the `[square brackets]` as you fill things in.

   Before:
   ```
   name: "[Issuer Name]",
   ```
   After:
   ```
   name: "Talen Energy",
   ```
4. Click **Commit changes…** → **Commit changes**.
5. Wait 1–2 minutes and refresh your site.

**Rules so nothing breaks:**
- Keep every `"` quotation mark, `,` comma, `[ ]` square bracket that is outside the quotes, and `{ }` curly brace.
- If your text contains a quotation mark, use a curly quote ( ” ) instead of a straight one ( " ).
- The pitches appear on the site in the same order as in the file. FI-01 and FI-02 show under Fixed Income; EQ-01 and EQ-02 show under Equity.

**What each field shows**

| Field | Where it appears |
|---|---|
| `intro` | One-line description under your name at the top |
| `name`, `security` | Pitch title and the line under it (e.g. coupon / maturity, or ticker) |
| `details`, `date`, `venue` | Small line on the pitch page header (e.g. "Student Investment Club") |
| `call` | Recommendation (Buy / Sell / Hold / Overweight…) |
| `thesis` | One-line thesis on the home page card |
| `cardMetrics` | The 3 numbers on the home page card |
| `headline` | The numbers in the box at the top of the pitch page |
| `thesisPoints`, `risks` | Left column on the pitch page |
| `terms`, `termsNote`, `source` | Key metrics table and its source line |
| `report.length`, `deck.length` | "PDF · 12 pages" labels |

---

## 4. If something goes wrong

| Problem | Fix |
|---|---|
| Site shows "404" | Wait a few minutes. Check that the repository name is exactly `YOUR-USERNAME.github.io` and that Settings → Pages is set to `main` / root. |
| A PDF says "This document hasn't been uploaded yet" | The file name doesn't match the table exactly. It must be lowercase and end in `.pdf`. |
| Page is blank after editing `content.js` | A quotation mark or comma was deleted. Open `content.js` → **History** (clock icon) → open the previous version, copy it back, and redo the edit carefully. |
| Change doesn't show up | Wait 1–2 minutes, then hard-refresh: **Ctrl + Shift + R** (Windows) or **Cmd + Shift + R** (Mac). |

---

## Folder layout

```
index.html              Home page
pitch.html              Pitch page (pitch.html?id=fi-01, etc.)
assets/
  js/content.js         ← all your text and numbers
  docs/                 ← your PDFs
  css/style.css         Styling (colors are at the top)
  js/site.js            Builds the pages (no need to edit)
  js/viewer.js          PDF viewer (no need to edit)
  vendor/pdfjs/         pdf.js 3.11.174 (Mozilla, Apache-2.0)
  favicon.svg
```

PDF rendering by [pdf.js](https://mozilla.github.io/pdf.js/) (Apache License 2.0; see `assets/vendor/pdfjs/LICENSE`). Typeface: Libre Franklin via Google Fonts.
