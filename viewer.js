/*
 * In-browser PDF viewer built on pdf.js (assets/vendor/pdfjs, Apache-2.0).
 * Continuous scroll, page thumbnails, zoom, open-in-new-tab and download.
 */
(function () {
  "use strict";

  var pdfjsLib = window.pdfjsLib;
  if (pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "assets/vendor/pdfjs/pdf.worker.min.js";
  }

  var SVG = function (paths, size) {
    return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">' + paths + "</svg>";
  };
  var ICON = {
    prev: SVG('<path d="M15 6l-6 6 6 6"/>'),
    next: SVG('<path d="M9 6l6 6-6 6"/>'),
    minus: SVG('<path d="M5 12h14"/>', 16),
    plus: SVG('<path d="M12 5v14M5 12h14"/>', 16),
    close: SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
    download: SVG('<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>', 15)
  };

  var TEMPLATE =
    '<div class="viewer-bar">' +
      '<div class="vb-left">' +
        '<span class="vb-code"></span>' +
        '<span class="vb-name"></span>' +
        '<div class="vb-tabs" role="group" aria-label="Document">' +
          '<button type="button" class="vb-tab" data-kind="report" aria-pressed="true">Report</button>' +
          '<button type="button" class="vb-tab" data-kind="deck" aria-pressed="false">Deck</button>' +
        "</div>" +
      "</div>" +
      '<div class="vb-mid">' +
        '<button type="button" class="vb-btn" data-act="prev" aria-label="Previous page">' + ICON.prev + "</button>" +
        '<span class="vb-count">– / –</span>' +
        '<button type="button" class="vb-btn" data-act="next" aria-label="Next page">' + ICON.next + "</button>" +
        '<span class="vb-sep" aria-hidden="true"></span>' +
        '<button type="button" class="vb-btn" data-act="zoom-out" aria-label="Zoom out">' + ICON.minus + "</button>" +
        '<button type="button" class="vb-zoom" data-act="zoom-reset" aria-label="Reset zoom to fit width" title="Fit to width">100%</button>' +
        '<button type="button" class="vb-btn" data-act="zoom-in" aria-label="Zoom in">' + ICON.plus + "</button>" +
      "</div>" +
      '<div class="vb-right">' +
        '<a class="vb-link" data-el="open" href="#" target="_blank" rel="noopener" title="Open in new tab">New tab</a>' +
        '<a class="vb-download" data-el="download" href="#" download>' + ICON.download + "Download PDF</a>" +
        '<button type="button" class="vb-btn vb-close" data-act="close" aria-label="Close viewer">' + ICON.close + "</button>" +
      "</div>" +
    "</div>" +
    '<div class="viewer-body">' +
      '<nav class="vb-thumbs" aria-label="Pages"></nav>' +
      '<div class="vb-stage" tabindex="0" aria-label="Document pages">' +
        '<div class="vb-pages"></div>' +
        '<div class="vb-status" role="status" hidden></div>' +
      "</div>" +
    "</div>";

  var ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
  var THUMB_WIDTH = 112;

  function PdfViewer(container, options) {
    options = options || {};
    this.mode = options.mode || "inline";
    this.onClose = options.onClose || null;
    this.onKind = options.onKind || null;

    var root = document.createElement("div");
    root.className = "viewer";
    root.setAttribute("data-mode", this.mode);
    root.innerHTML = TEMPLATE;
    container.appendChild(root);
    this.root = root;

    var q = function (sel) { return root.querySelector(sel); };
    this.el = {
      code: q(".vb-code"),
      name: q(".vb-name"),
      tabs: Array.prototype.slice.call(root.querySelectorAll(".vb-tab")),
      prev: q('[data-act="prev"]'),
      next: q('[data-act="next"]'),
      count: q(".vb-count"),
      zoomOut: q('[data-act="zoom-out"]'),
      zoomReset: q('[data-act="zoom-reset"]'),
      zoomIn: q('[data-act="zoom-in"]'),
      open: q('[data-el="open"]'),
      download: q('[data-el="download"]'),
      close: q('[data-act="close"]'),
      thumbs: q(".vb-thumbs"),
      stage: q(".vb-stage"),
      pages: q(".vb-pages"),
      status: q(".vb-status")
    };

    this.doc = null;
    this.task = null;
    this.sizes = [];
    this.pages = [];
    this.thumbs = [];
    this.zoomIndex = 2;
    this.scale = 1;
    this.layoutId = 0;
    this.loadId = 0;
    this.current = 1;
    this.lastWidth = 0;

    this._bind();
  }

  PdfViewer.prototype._bind = function () {
    var self = this;
    var el = this.el;

    el.prev.addEventListener("click", function () { self.goTo(self.current - 1); });
    el.next.addEventListener("click", function () { self.goTo(self.current + 1); });
    el.zoomOut.addEventListener("click", function () { self.setZoom(self.zoomIndex - 1); });
    el.zoomIn.addEventListener("click", function () { self.setZoom(self.zoomIndex + 1); });
    el.zoomReset.addEventListener("click", function () { self.setZoom(2); });
    el.close.addEventListener("click", function () { if (self.onClose) self.onClose(); });
    el.tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        if (self.onKind && tab.getAttribute("aria-pressed") !== "true") self.onKind(tab.getAttribute("data-kind"));
      });
    });

    var ticking = false;
    el.stage.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; self._trackCurrent(); });
    });

    this.root.addEventListener("keydown", function (e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); self.goTo(self.current + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); self.goTo(self.current - 1); }
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); self.setZoom(self.zoomIndex + 1); }
      else if (e.key === "-") { e.preventDefault(); self.setZoom(self.zoomIndex - 1); }
    });

    if ("IntersectionObserver" in window) {
      this.pageObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) self._renderPage(Number(entry.target.getAttribute("data-page")));
        });
      }, { root: el.stage, rootMargin: "600px 0px" });

      this.thumbObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) self._renderThumb(Number(entry.target.getAttribute("data-page")));
        });
      }, { root: el.thumbs, rootMargin: "300px 0px" });
    }

    if ("ResizeObserver" in window) {
      var timer = null;
      this.resizeObserver = new ResizeObserver(function () {
        var w = el.stage.clientWidth;
        if (!self.doc || Math.abs(w - self.lastWidth) < 2) return;
        clearTimeout(timer);
        timer = setTimeout(function () { self._layout(true); }, 120);
      });
      this.resizeObserver.observe(el.stage);
    }
  };

  /* Load a PDF. opts: { url, code, name, kind, downloadName } */
  PdfViewer.prototype.load = function (opts) {
    var self = this;
    var id = ++this.loadId;
    this.unload();
    this.loadId = id;

    this.el.code.textContent = opts.code || "";
    this.el.name.textContent = opts.name || "";
    this.el.tabs.forEach(function (tab) {
      tab.setAttribute("aria-pressed", tab.getAttribute("data-kind") === opts.kind ? "true" : "false");
    });
    this.el.open.href = opts.url;
    this.el.download.href = opts.url;
    this.el.download.setAttribute("download", opts.downloadName || "");
    this.zoomIndex = 2;
    this._status("Loading…");

    if (!pdfjsLib) {
      this._status("The viewer could not start in this browser.", opts.url);
      return Promise.resolve();
    }

    this.task = pdfjsLib.getDocument({ url: opts.url });
    return this.task.promise.then(function (doc) {
      if (id !== self.loadId) { doc.destroy(); return; }
      self.doc = doc;
      var jobs = [];
      for (var i = 1; i <= doc.numPages; i++) {
        jobs.push(doc.getPage(i).then(function (page) {
          var vp = page.getViewport({ scale: 1 });
          return { w: vp.width, h: vp.height };
        }));
      }
      return Promise.all(jobs).then(function (sizes) {
        if (id !== self.loadId) return;
        self.sizes = sizes;
        self._status(null);
        self._buildThumbs();
        self._layout(false);
      });
    }).catch(function (err) {
      if (id !== self.loadId) return;
      if (err && err.name === "MissingPDFException") {
        self._status("This document hasn’t been uploaded yet.");
      } else {
        self._status("This document couldn’t be displayed here.", opts.url);
      }
    });
  };

  PdfViewer.prototype.unload = function () {
    this.loadId++;
    if (this.task) { try { this.task.destroy(); } catch (e) { /* ignore */ } this.task = null; }
    this._cancelRenders();
    if (this.doc) { try { this.doc.destroy(); } catch (e) { /* ignore */ } this.doc = null; }
    if (this.pageObserver) this.pageObserver.disconnect();
    if (this.thumbObserver) this.thumbObserver.disconnect();
    this.el.pages.textContent = "";
    this.el.thumbs.textContent = "";
    this.pages = [];
    this.thumbs = [];
    this.sizes = [];
    this.current = 1;
    this._updateControls();
  };

  PdfViewer.prototype.focus = function () {
    var target = this.mode === "modal" ? this.el.close : this.el.stage;
    try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
  };

  PdfViewer.prototype._status = function (message, url) {
    var s = this.el.status;
    s.textContent = "";
    if (!message) { s.hidden = true; return; }
    var p = document.createElement("p");
    p.style.margin = "0";
    p.textContent = message;
    s.appendChild(p);
    if (url) {
      var a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Open the PDF instead";
      s.appendChild(a);
    }
    s.hidden = false;
  };

  PdfViewer.prototype._fitScale = function () {
    var stage = this.el.stage;
    var cs = window.getComputedStyle(stage);
    var avail = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var maxW = 1;
    var portrait = true;
    this.sizes.forEach(function (s) {
      if (s.w > maxW) maxW = s.w;
      if (s.w > s.h) portrait = false;
    });
    var cap = portrait ? 880 : 1400;
    return Math.max(0.2, Math.min(avail, cap) / maxW);
  };

  PdfViewer.prototype._layout = function (keepPosition) {
    if (!this.doc) return;
    var self = this;
    var keepPage = this.current;
    this._cancelRenders();
    this.layoutId++;
    this.lastWidth = this.el.stage.clientWidth;
    this.scale = this._fitScale() * ZOOMS[this.zoomIndex];

    if (this.pageObserver) this.pageObserver.disconnect();
    var frag = document.createDocumentFragment();
    this.pages = this.sizes.map(function (size, i) {
      var div = document.createElement("div");
      div.className = "vb-page";
      div.setAttribute("data-page", String(i + 1));
      div.setAttribute("role", "img");
      div.setAttribute("aria-label", "Page " + (i + 1));
      div.style.width = Math.floor(size.w * self.scale) + "px";
      div.style.height = Math.floor(size.h * self.scale) + "px";
      frag.appendChild(div);
      return { el: div, rendered: false, task: null };
    });
    this.el.pages.textContent = "";
    this.el.pages.appendChild(frag);

    if (this.pageObserver) {
      this.pages.forEach(function (p) { self.pageObserver.observe(p.el); });
    } else {
      this.pages.forEach(function (p, i) { self._renderPage(i + 1); });
    }

    this.el.zoomReset.textContent = Math.round(ZOOMS[this.zoomIndex] * 100) + "%";
    if (keepPosition) this._scrollToPage(keepPage, false);
    else this.el.stage.scrollTop = 0;
    this.current = keepPosition ? keepPage : 1;
    this._updateControls();
  };

  PdfViewer.prototype._renderPage = function (n) {
    var rec = this.pages[n - 1];
    if (!rec || rec.rendered || rec.task || !this.doc) return;
    var self = this;
    var layoutId = this.layoutId;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    rec.task = true;
    this.doc.getPage(n).then(function (page) {
      if (layoutId !== self.layoutId) { rec.task = null; return; }
      var vp = page.getViewport({ scale: self.scale * dpr });
      var canvas = document.createElement("canvas");
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      var ctx = canvas.getContext("2d", { alpha: false });
      var task = page.render({ canvasContext: ctx, viewport: vp });
      rec.task = task;
      return task.promise.then(function () {
        if (layoutId !== self.layoutId) return;
        rec.el.textContent = "";
        rec.el.appendChild(canvas);
        rec.rendered = true;
      });
    }).catch(function () { /* render cancelled */ }).then(function () {
      if (layoutId === self.layoutId) rec.task = null;
    });
  };

  PdfViewer.prototype._cancelRenders = function () {
    this.pages.forEach(function (rec) {
      if (rec.task && rec.task.cancel) { try { rec.task.cancel(); } catch (e) { /* ignore */ } }
      rec.task = null;
    });
  };

  PdfViewer.prototype._buildThumbs = function () {
    var self = this;
    this.el.thumbs.textContent = "";
    this.thumbs = this.sizes.map(function (size, i) {
      var n = i + 1;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vb-thumb";
      btn.setAttribute("data-page", String(n));
      btn.setAttribute("aria-label", "Go to page " + n);
      var img = document.createElement("span");
      img.className = "vb-thumb-img";
      img.style.aspectRatio = size.w + " / " + size.h;
      var label = document.createElement("span");
      label.textContent = String(n);
      btn.appendChild(img);
      btn.appendChild(label);
      btn.addEventListener("click", function () { self.goTo(n); });
      self.el.thumbs.appendChild(btn);
      if (self.thumbObserver) self.thumbObserver.observe(btn);
      return { btn: btn, img: img, rendered: false };
    });
    if (!this.thumbObserver) this.thumbs.forEach(function (t, i) { self._renderThumb(i + 1); });
  };

  PdfViewer.prototype._renderThumb = function (n) {
    var rec = this.thumbs[n - 1];
    if (!rec || rec.rendered || !this.doc) return;
    rec.rendered = true;
    var loadId = this.loadId;
    var size = this.sizes[n - 1];
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var self = this;
    this.doc.getPage(n).then(function (page) {
      if (loadId !== self.loadId) return;
      var vp = page.getViewport({ scale: (THUMB_WIDTH / size.w) * dpr });
      var canvas = document.createElement("canvas");
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      return page.render({ canvasContext: canvas.getContext("2d", { alpha: false }), viewport: vp }).promise.then(function () {
        if (loadId !== self.loadId) return;
        rec.img.appendChild(canvas);
      });
    }).catch(function () { rec.rendered = false; });
  };

  PdfViewer.prototype.setZoom = function (index) {
    var next = Math.max(0, Math.min(ZOOMS.length - 1, index));
    if (next === this.zoomIndex || !this.doc) return;
    this.zoomIndex = next;
    this._layout(true);
  };

  PdfViewer.prototype.goTo = function (n) {
    if (!this.doc) return;
    n = Math.max(1, Math.min(this.pages.length, n));
    this._scrollToPage(n, true);
    this.current = n;
    this._updateControls();
  };

  PdfViewer.prototype._scrollToPage = function (n, smooth) {
    var rec = this.pages[n - 1];
    if (!rec) return;
    var top = rec.el.offsetTop - 16;
    if (smooth && this.el.stage.scrollTo) this.el.stage.scrollTo({ top: top, behavior: "smooth" });
    else this.el.stage.scrollTop = top;
  };

  PdfViewer.prototype._trackCurrent = function () {
    if (!this.pages.length) return;
    var stage = this.el.stage;
    var line = stage.scrollTop + stage.clientHeight * 0.35;
    var current = 1;
    for (var i = 0; i < this.pages.length; i++) {
      if (this.pages[i].el.offsetTop <= line) current = i + 1;
      else break;
    }
    if (stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 2) current = this.pages.length;
    if (current !== this.current) {
      this.current = current;
      this._updateControls();
    }
  };

  PdfViewer.prototype._updateControls = function () {
    var total = this.pages.length;
    var has = total > 0;
    this.el.count.textContent = has ? this.current + " / " + total : "– / –";
    this.el.prev.disabled = !has || this.current <= 1;
    this.el.next.disabled = !has || this.current >= total;
    this.el.zoomOut.disabled = !has || this.zoomIndex <= 0;
    this.el.zoomIn.disabled = !has || this.zoomIndex >= ZOOMS.length - 1;
    var self = this;
    this.thumbs.forEach(function (t, i) {
      var on = i + 1 === self.current;
      if (on) t.btn.setAttribute("aria-current", "true");
      else t.btn.removeAttribute("aria-current");
    });
    var active = this.thumbs[this.current - 1];
    if (active && this.el.thumbs.offsetParent !== null) {
      var box = this.el.thumbs;
      var top = active.btn.offsetTop;
      var bottom = top + active.btn.offsetHeight;
      if (top < box.scrollTop) box.scrollTop = top - 16;
      else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight + 16;
    }
  };

  window.PdfViewer = PdfViewer;
})();
