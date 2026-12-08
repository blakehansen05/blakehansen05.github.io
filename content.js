/*
 * SITE CONTENT — this is the only file you need to edit.
 *
 * - Replace anything in [square brackets] with your real numbers and text.
 * - Only change text INSIDE the "quotation marks". Keep every comma.
 * - PDFs live in assets/docs/. Keep the file names below.
 * - Order of the pitches below = order on the home page.
 */
window.SITE = {
  intro:
    "UW–Milwaukee finance student (IMCP, Class of 2027) and CFA Level III candidate, with credit experience at Northwestern Mutual.",

  contact: {
    blurb: "Open to fixed income and equity research opportunities.",
    email: "blakehansen05@gmail.com",
    phone: "(920) 381-5623",
    linkedinUrl: "https://www.linkedin.com/in/blake-hansen5687/",
    linkedinLabel: "in/blake-hansen5687",
    location: "Milwaukee, Wisconsin",
    resume: "assets/docs/resume.pdf"
  },

  pitches: [
    /* ---------------- FIXED INCOME ---------------- */
    {
      id: "fi-01",
      type: "fi",
      code: "FI-01",
      name: "[Issuer Name]",
      security: "[X.XXX]% Senior Notes due [20XX]",
      details: "CUSIP [XXXXXXXXX] · Credit · [IG / HY]",
      date: "[Mon YYYY]",
      venue: "[Venue]",
      call: "[Buy]",
      thesis: "[One-line credit thesis.]",
      cardMetrics: [
        ["Yield to worst", "[x.xx]%"],
        ["OAS", "[xxx] bps"],
        ["Net leverage", "[x.x]x"]
      ],
      headline: [
        ["Entry YTW", "[x.xx]%"],
        ["Target OAS", "[xxx] bps"],
        ["Horizon", "[12] mo"]
      ],
      thesisPoints: [
        { title: "[Thesis point one]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point two]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point three]", text: "[Supporting evidence and the metric that proves it.]" }
      ],
      risks: ["[Risk one and the mitigant]", "[Risk two and the mitigant]", "[Risk three and the mitigant]"],
      termsTitle: "Key terms & credit metrics",
      termsNote: "$ in thousands",
      terms: [
        ["Ranking", "[Senior unsecured]"],
        ["Ratings (M / S / F)", "[—] / [—] / [—]"],
        ["Amount outstanding", "$[XXX,XXX]"],
        ["Price", "[XX.XX]"],
        ["YTW / YTM", "[x.xx]% / [x.xx]%"],
        ["OAS", "[xxx] bps"],
        ["Net leverage", "[x.x]x"],
        ["EBITDA / interest", "[x.x]x"],
        ["Liquidity", "$[XXX,XXX]"],
        ["Next maturity", "[20XX] · $[XXX,XXX]"]
      ],
      source: "Source: [Bloomberg / FINRA TRACE / 10-K, Note X], as of [MM/DD/YYYY]. Leverage and coverage on LTM [Adj.] EBITDA.",
      report: { file: "assets/docs/fi-01-report.pdf", length: "[xx] pages" },
      deck: { file: "assets/docs/fi-01-deck.pdf", length: "[xx] slides" }
    },
    {
      id: "fi-02",
      type: "fi",
      code: "FI-02",
      name: "[Issuer Name]",
      security: "[X.XXX]% Senior Notes due [20XX]",
      details: "CUSIP [XXXXXXXXX] · Credit · [IG / HY]",
      date: "[Mon YYYY]",
      venue: "[Venue]",
      call: "[Buy]",
      thesis: "[One-line credit thesis.]",
      cardMetrics: [
        ["Yield to worst", "[x.xx]%"],
        ["OAS", "[xxx] bps"],
        ["Net leverage", "[x.x]x"]
      ],
      headline: [
        ["Entry YTW", "[x.xx]%"],
        ["Target OAS", "[xxx] bps"],
        ["Horizon", "[12] mo"]
      ],
      thesisPoints: [
        { title: "[Thesis point one]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point two]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point three]", text: "[Supporting evidence and the metric that proves it.]" }
      ],
      risks: ["[Risk one and the mitigant]", "[Risk two and the mitigant]", "[Risk three and the mitigant]"],
      termsTitle: "Key terms & credit metrics",
      termsNote: "$ in thousands",
      terms: [
        ["Ranking", "[Senior unsecured]"],
        ["Ratings (M / S / F)", "[—] / [—] / [—]"],
        ["Amount outstanding", "$[XXX,XXX]"],
        ["Price", "[XX.XX]"],
        ["YTW / YTM", "[x.xx]% / [x.xx]%"],
        ["OAS", "[xxx] bps"],
        ["Net leverage", "[x.x]x"],
        ["EBITDA / interest", "[x.x]x"],
        ["Liquidity", "$[XXX,XXX]"],
        ["Next maturity", "[20XX] · $[XXX,XXX]"]
      ],
      source: "Source: [Bloomberg / FINRA TRACE / 10-K, Note X], as of [MM/DD/YYYY]. Leverage and coverage on LTM [Adj.] EBITDA.",
      report: { file: "assets/docs/fi-02-report.pdf", length: "[xx] pages" },
      deck: { file: "assets/docs/fi-02-deck.pdf", length: "[xx] slides" }
    },

    /* ---------------- EQUITY ---------------- */
    {
      id: "eq-01",
      type: "eq",
      code: "EQ-01",
      name: "[Company Name]",
      security: "[TICKER] · [Exchange]",
      details: "Equity · [Sector] · [Long]",
      date: "[Mon YYYY]",
      venue: "[Venue]",
      call: "[Buy]",
      thesis: "[One-line equity thesis.]",
      cardMetrics: [
        ["Price target", "$[xx.xx]"],
        ["Upside", "[xx]%"],
        ["EV / EBITDA (NTM)", "[x.x]x"]
      ],
      headline: [
        ["Price target", "$[xx.xx]"],
        ["Upside", "[xx]%"],
        ["Horizon", "[12] mo"]
      ],
      thesisPoints: [
        { title: "[Thesis point one]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point two]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point three]", text: "[Supporting evidence and the metric that proves it.]" }
      ],
      risks: ["[Risk one and the mitigant]", "[Risk two and the mitigant]", "[Risk three and the mitigant]"],
      termsTitle: "Valuation & key metrics",
      termsNote: "$ in thousands, except per share",
      terms: [
        ["Share price", "$[xx.xx]"],
        ["Market cap", "$[X,XXX,XXX]"],
        ["Enterprise value", "$[X,XXX,XXX]"],
        ["EV / EBITDA (NTM)", "[x.x]x"],
        ["P / E (NTM)", "[x.x]x"],
        ["FCF yield", "[x.x]%"],
        ["ROIC", "[xx.x]%"],
        ["Net leverage", "[x.x]x"]
      ],
      source: "Source: [FactSet / Bloomberg / 10-K, Item 8], as of [MM/DD/YYYY].",
      report: { file: "assets/docs/eq-01-report.pdf", length: "[xx] pages" },
      deck: { file: "assets/docs/eq-01-deck.pdf", length: "[xx] slides" }
    },
    {
      id: "eq-02",
      type: "eq",
      code: "EQ-02",
      name: "[Company Name]",
      security: "[TICKER] · [Exchange]",
      details: "Equity · [Sector] · [Long]",
      date: "[Mon YYYY]",
      venue: "[Venue]",
      call: "[Buy]",
      thesis: "[One-line equity thesis.]",
      cardMetrics: [
        ["Price target", "$[xx.xx]"],
        ["Upside", "[xx]%"],
        ["EV / EBITDA (NTM)", "[x.x]x"]
      ],
      headline: [
        ["Price target", "$[xx.xx]"],
        ["Upside", "[xx]%"],
        ["Horizon", "[12] mo"]
      ],
      thesisPoints: [
        { title: "[Thesis point one]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point two]", text: "[Supporting evidence and the metric that proves it.]" },
        { title: "[Thesis point three]", text: "[Supporting evidence and the metric that proves it.]" }
      ],
      risks: ["[Risk one and the mitigant]", "[Risk two and the mitigant]", "[Risk three and the mitigant]"],
      termsTitle: "Valuation & key metrics",
      termsNote: "$ in thousands, except per share",
      terms: [
        ["Share price", "$[xx.xx]"],
        ["Market cap", "$[X,XXX,XXX]"],
        ["Enterprise value", "$[X,XXX,XXX]"],
        ["EV / EBITDA (NTM)", "[x.x]x"],
        ["P / E (NTM)", "[x.x]x"],
        ["FCF yield", "[x.x]%"],
        ["ROIC", "[xx.x]%"],
        ["Net leverage", "[x.x]x"]
      ],
      source: "Source: [FactSet / Bloomberg / 10-K, Item 8], as of [MM/DD/YYYY].",
      report: { file: "assets/docs/eq-02-report.pdf", length: "[xx] pages" },
      deck: { file: "assets/docs/eq-02-deck.pdf", length: "[xx] slides" }
    }
  ]
};
