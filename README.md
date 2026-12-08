# Blake Hansen — Fixed Income & Equity Research

Live at **https://blakehansen.net**

Personal research portfolio: two credit pitches and two equity pitches, each with a written report and a pitch deck. Every PDF opens in an in-page viewer and can be downloaded.

All files sit together on the repository's main page (no folders). Everything below is done on github.com in your browser.

---

## Add or replace a PDF

1. Rename your PDF to exactly one of these names (lowercase, hyphens, no spaces):

| Pitch | Written report | Pitch deck |
|---|---|---|
| FI-01 (first bond pitch) | `fi-01-report.pdf` | `fi-01-deck.pdf` |
| FI-02 (second bond pitch) | `fi-02-report.pdf` | `fi-02-deck.pdf` |
| EQ-01 (first equity pitch) | `eq-01-report.pdf` | `eq-01-deck.pdf` |
| EQ-02 (second equity pitch) | `eq-02-report.pdf` | `eq-02-deck.pdf` |
| Resume | `resume.pdf` | |

   Windows tip: in File Explorer turn on **View → Show → File name extensions** so you don't end up with `fi-01-report.pdf.pdf`.
2. On the repository's main page, click **Add file → Upload files**.
3. Drag in the renamed PDFs and click **Commit changes**. A file with the same name replaces the old one.
4. Wait 1–2 minutes, then refresh the site (Ctrl + Shift + R, or Cmd + Shift + R on a Mac).

Keep each PDF under 25 MB.

---

## Edit the text and numbers

All words and numbers live in **`content.js`**.

1. On the repository's main page, click **content.js**, then the **pencil icon** (top right).
2. Change only the text **inside the quotation marks**, and delete the `[square brackets]` as you go.
   - Before: `name: "[Issuer Name]",`
   - After: `name: "Talen Energy",`
3. Click **Commit changes…** → **Commit changes**. The site updates in 1–2 minutes.

Keep every `"` quotation mark, `,` comma, `{ }` brace and every `[ ]` bracket that sits outside the quotes. If your text needs a quotation mark, use a curly one ( ” ).

| Field | Where it appears |
|---|---|
| `intro` | One-line description under your name |
| `name`, `security` | Pitch title and the line under it |
| `details`, `date`, `venue` | Small line on the pitch page header |
| `call` | Recommendation (Buy / Sell / Hold…) |
| `thesis` | One-line thesis on the home page card |
| `cardMetrics` | The 3 numbers on the home page card |
| `headline` | The numbers in the box at the top of the pitch page |
| `thesisPoints`, `risks` | Left column of the pitch page |
| `terms`, `termsNote`, `source` | Key metrics table and its source line |
| `report.length`, `deck.length` | The "PDF · 12 pages" labels |

---

## If something goes wrong

| Problem | Fix |
|---|---|
| A PDF says "This document hasn't been uploaded yet" | The file name doesn't match the table exactly. |
| Page goes blank after editing `content.js` | A quote or comma was deleted. Open `content.js` → **History** (clock icon), copy the previous version back, and redo the edit. |
| A change doesn't show up | Wait 1–2 minutes, then hard-refresh (Ctrl + Shift + R). |

**Do not delete or rename:** `index.html`, `pitch.html`, `style.css`, `site.js`, `viewer.js`, `pdf.min.js`, `pdf.worker.min.js`, `favicon.svg`, `LICENSE`, `CNAME` (the CNAME file connects blakehansen.net).

---

PDF rendering by [pdf.js](https://mozilla.github.io/pdf.js/) (Apache License 2.0; see `LICENSE`). Typeface: Libre Franklin via Google Fonts.
