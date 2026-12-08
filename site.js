/*
 * Renders the home page cards, the pitch pages and the footer from
 * assets/js/content.js. You shouldn't need to edit this file.
 */
(function () {
  "use strict";

  var SITE = window.SITE || { pitches: [], contact: {} };
  var PITCHES = SITE.pitches || [];
  var CONTACT = SITE.contact || {};
  var OWNER = "Blake Hansen";

  /* ---------- tiny DOM helper ---------- */
  function h(tag, props) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      var val = props[key];
      if (val == null) return;
      if (key === "class") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key === "html") node.innerHTML = val; // only used for static icon markup
      else if (key === "on") Object.keys(val).forEach(function (ev) { node.addEventListener(ev, val[ev]); });
      else node.setAttribute(key, val);
    });
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child == null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  var DOWNLOAD_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
    'stroke-linecap="square" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>';

  function kindLabel(kind) { return kind === "deck" ? "Pitch deck" : "Written report"; }
  function fileName(p, kind) {
    return OWNER.replace(/\s+/g, "-") + "-" + p.code + "-" + (kind === "deck" ? "Deck" : "Report") + ".pdf";
  }
  function pitchUrl(p) { return "pitch.html?id=" + encodeURIComponent(p.id); }

  function kvList(rows, className) {
    var dl = h("dl", { class: "kv" + (className ? " " + className : "") });
    rows.forEach(function (row) {
      dl.appendChild(h("div", { class: "kv-row" + (row[2] ? " is-call" : "") }, h("dt", { text: row[0] }), h("dd", { text: row[1] })));
    });
    return dl;
  }

  /* ---------- shared: intro, resume links, footer ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-bind="intro"]'), function (n) {
    n.textContent = SITE.intro || "";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-resume]"), function (a) {
    if (CONTACT.resume) a.href = CONTACT.resume;
  });

  function renderFooter() {
    var footer = document.getElementById("contact");
    if (!footer) return;
    var resumeLink = h("a", { class: "contact-item", href: CONTACT.resume || "#", download: OWNER.replace(/\s+/g, "-") + "-Resume.pdf" },
      h("span", null, h("span", { class: "contact-label", text: "Resume" }), h("span", { class: "contact-value", text: "Download PDF" })),
      h("span", { class: "contact-arrow", "aria-hidden": "true", text: "↓" }));

    var inner = h("div", { class: "wrap footer-inner" },
      h("div", { class: "contact" },
        h("div", { class: "contact-head" }, h("h2", { text: "Contact" }), h("p", { text: CONTACT.blurb || "" })),
        h("ul", { class: "contact-list" },
          h("li", null, h("a", { class: "contact-item", href: "mailto:" + (CONTACT.email || "") },
            h("span", null, h("span", { class: "contact-label", text: "Email" }), h("span", { class: "contact-value", text: CONTACT.email || "" })),
            h("span", { class: "contact-arrow", "aria-hidden": "true", text: "→" }))),
          CONTACT.phone ? h("li", null, h("a", { class: "contact-item", href: "tel:+1" + CONTACT.phone.replace(/\D/g, "").replace(/^1/, "") },
            h("span", null, h("span", { class: "contact-label", text: "Phone" }), h("span", { class: "contact-value", text: CONTACT.phone })),
            h("span", { class: "contact-arrow", "aria-hidden": "true", text: "→" }))) : null,
          h("li", null, h("a", { class: "contact-item", href: CONTACT.linkedinUrl || "#", target: "_blank", rel: "noopener" },
            h("span", null, h("span", { class: "contact-label", text: "LinkedIn" }), h("span", { class: "contact-value", text: CONTACT.linkedinLabel || "" })),
            h("span", { class: "contact-arrow", "aria-hidden": "true", text: "→" }))),
          h("li", null, resumeLink)
        )
      ),
      h("div", { class: "footer-bottom" },
        h("span", { text: "© " + new Date().getFullYear() + " " + OWNER + (CONTACT.location ? " · " + CONTACT.location : "") }),
        h("span", { class: "disclaimer", text: "Student research for educational purposes only. Not investment advice." }),
        h("a", { href: "#top", text: "Back to top ↑" })
      )
    );
    footer.textContent = "";
    footer.appendChild(inner);
  }
  renderFooter();

  /* ---------- home page ---------- */
  var modal = null;
  var modalViewer = null;
  var modalPitch = null;
  var lastFocus = null;

  function docRow(p, kind) {
    var doc = p[kind] || {};
    return h("div", { class: "doc" },
      h("div", { class: "doc-meta" }, h("div", { class: "doc-title", text: kindLabel(kind) }), h("div", { class: "doc-info", text: "PDF · " + (doc.length || "") })),
      h("button", {
        type: "button", class: "btn", text: "View",
        "aria-label": "View " + p.code + " " + kindLabel(kind).toLowerCase(),
        on: { click: function () { openModal(p, kind); } }
      }),
      h("a", {
        class: "icon-btn", href: doc.file || "#", download: fileName(p, kind),
        "aria-label": "Download " + p.code + " " + kindLabel(kind).toLowerCase() + " (PDF)",
        html: DOWNLOAD_ICON
      })
    );
  }

  function card(p) {
    var rows = [["Recommendation", p.call, true]].concat(p.cardMetrics || []);
    return h("article", { class: "card", id: p.id },
      h("div", { class: "card-top" }, h("span", { class: "card-code", text: p.code }), h("span", { class: "card-date", text: [p.date, p.venue].filter(Boolean).join(" · ") })),
      h("div", null, h("h4", { text: p.name }), h("p", { class: "card-sub", text: p.security })),
      h("p", { class: "card-thesis", text: p.thesis }),
      kvList(rows),
      h("div", { class: "docs" }, docRow(p, "report"), docRow(p, "deck")),
      h("a", { class: "card-link", href: pitchUrl(p), text: "Full pitch page →" })
    );
  }

  function openModal(p, kind) {
    if (!modal) return;
    modalPitch = p;
    if (modal.hidden) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
    }
    modalViewer.load({ url: p[kind].file, code: p.code, name: p.name, kind: kind, downloadName: fileName(p, kind) });
    modalViewer.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modalViewer.unload();
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function setupModal() {
    modal = document.getElementById("viewer-modal");
    if (!modal || !window.PdfViewer) return;
    var panel = modal.querySelector(".modal-panel");
    modalViewer = new window.PdfViewer(panel, {
      mode: "modal",
      onClose: closeModal,
      onKind: function (kind) { if (modalPitch) openModal(modalPitch, kind); }
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
      if (e.key === "Tab") {
        var focusable = Array.prototype.filter.call(
          modal.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'),
          function (n) { return n.offsetParent !== null; }
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  var fiWrap = document.querySelector('[data-cards="fi"]');
  var eqWrap = document.querySelector('[data-cards="eq"]');
  if (fiWrap || eqWrap) {
    PITCHES.forEach(function (p) {
      var target = p.type === "eq" ? eqWrap : fiWrap;
      if (target) target.appendChild(card(p));
    });
    setupModal();
  }

  /* ---------- pitch page ---------- */
  function renderPitch() {
    var head = document.getElementById("pitch-head");
    var main = document.getElementById("pitch-main");
    if (!head || !main) return;

    var id = new URLSearchParams(window.location.search).get("id");
    var p = null;
    PITCHES.forEach(function (x) { if (x.id === id) p = x; });

    if (!p) {
      head.appendChild(h("div", { class: "pitch-title" }, h("h1", { text: "Pitch not found" })));
      main.appendChild(h("div", { class: "not-found" },
        h("p", null, "That pitch doesn't exist. ", h("a", { href: "index.html#research", text: "See all research" }))));
      return;
    }

    document.title = p.code + " · " + p.name + " — " + OWNER;
    var groupLabel = p.type === "eq" ? "Equity" : "Fixed Income";

    /* header */
    var rec = h("dl", { class: "rec" });
    [["Recommendation", p.call]].concat(p.headline || []).forEach(function (row) {
      rec.appendChild(h("div", null, h("dt", { text: row[0] }), h("dd", { text: row[1] })));
    });
    head.appendChild(h("div", { class: "pitch-title" },
      h("div", { class: "crumbs" },
        h("a", { href: "index.html#research", text: "Research" }),
        h("span", { "aria-hidden": "true", text: "/" }),
        h("span", { text: groupLabel }),
        h("span", { "aria-hidden": "true", text: "/" }),
        h("strong", { text: p.code })),
      h("h1", { text: p.name }),
      h("p", { class: "pitch-sub" }, h("strong", { text: p.security }), " · " + [p.details, p.date, p.venue].filter(Boolean).join(" · "))
    ));
    head.appendChild(rec);

    /* left column */
    var thesis = h("ol", { class: "thesis" });
    (p.thesisPoints || []).forEach(function (t) {
      thesis.appendChild(h("li", null, h("div", null, h("strong", { text: t.title }), h("p", { text: t.text }))));
    });
    var risks = h("ul", { class: "risks" });
    (p.risks || []).forEach(function (r) { risks.appendChild(h("li", { text: r })); });

    var aside = h("aside", { class: "pitch-aside" },
      h("section", null, h("h2", { class: "block-title", text: "Investment thesis" }), thesis),
      h("section", null, h("h2", { class: "block-title", text: "Key risks" }), risks),
      h("section", null,
        h("h2", { class: "block-title" }, p.termsTitle || "Key metrics", h("small", { text: p.termsNote || "" })),
        kvList(p.terms || [], "terms"),
        h("p", { class: "source", text: p.source || "" }))
    );

    /* documents + viewer */
    var tabs = h("div", { class: "doc-tabs", role: "tablist", "aria-label": "Documents" });
    var viewerHost = h("div", { class: "inline-viewer", id: "doc-panel", role: "tabpanel" });
    var tabEls = {};
    ["report", "deck"].forEach(function (kind) {
      var doc = p[kind] || {};
      var tab = h("button", {
        type: "button", class: "doc-tab", role: "tab", "aria-selected": "false", "aria-controls": "doc-panel",
        on: { click: function () { show(kind); } }
      }, h("span", { class: "doc-tab-title", text: kindLabel(kind) }), h("span", { class: "doc-tab-info", text: "PDF · " + (doc.length || "") }));
      tabEls[kind] = tab;
      tabs.appendChild(tab);
    });

    var docsSection = h("section", { class: "pitch-docs", "aria-label": "Documents" }, tabs, viewerHost);
    main.appendChild(h("div", { class: "pitch-grid" }, aside, docsSection));

    /* more research */
    var more = h("div", { class: "more-list" });
    PITCHES.forEach(function (x) {
      if (x.id === p.id) return;
      more.appendChild(h("a", { class: "more-card", href: pitchUrl(x) },
        h("span", { class: "more-top" },
          h("span", { class: "code" + (x.type === "fi" ? " fi" : ""), text: x.code + " · " + (x.type === "eq" ? "Equity" : "Credit") }),
          h("span", { class: "call", text: x.call })),
        h("span", { class: "more-name", text: x.name }),
        h("span", { class: "more-sub", text: x.security })));
    });
    main.appendChild(h("section", { class: "more" }, h("h2", { class: "block-title", text: "More research" }), more));

    var viewer = window.PdfViewer ? new window.PdfViewer(viewerHost, { mode: "inline" }) : null;
    function show(kind) {
      Object.keys(tabEls).forEach(function (k) { tabEls[k].setAttribute("aria-selected", k === kind ? "true" : "false"); });
      if (viewer) viewer.load({ url: p[kind].file, code: p.code, name: kindLabel(kind), kind: kind, downloadName: fileName(p, kind) });
    }
    show("report");
  }

  if (document.body.getAttribute("data-page") === "pitch") renderPitch();
})();
