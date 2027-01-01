// DSE Ben Sir — site interactions (no dependencies)
(function () {
  "use strict";

  // Enable JS-dependent styles (scroll reveal) only when JS is running
  document.documentElement.classList.add("js");

  // Sticky navbar shadow
  var nav = document.querySelector(".nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var burger = document.querySelector(".nav-burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      links.classList.toggle("open");
      burger.setAttribute(
        "aria-expanded",
        links.classList.contains("open") ? "true" : "false"
      );
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  // Live demos dropdown: close the native <details> on outside click or Escape.
  var demosDropdown = document.querySelector(".nav-dropdown details");
  if (demosDropdown) {
    document.addEventListener("click", function (e) {
      if (demosDropdown.open && !demosDropdown.contains(e.target)) {
        demosDropdown.open = false;
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && demosDropdown.open) {
        demosDropdown.open = false;
        demosDropdown.querySelector("summary").focus();
      }
    });
  }

  // Scroll-reveal
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document
      .querySelectorAll(".reveal")
      .forEach(function (el) {
        el.classList.add("visible");
      });
  }

  // ---------- Notes gallery lightbox ----------
  // The homepage hero notes card opens the full cross-subject gallery
  // (data from js/notes-gallery.js). Note previews on the course pages
  // open a gallery of that page's own previews. Navigate with the
  // left/right buttons, arrow keys or swipe; close with Esc, the X or
  // a click on the dark background.

  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Notes page preview");
  lb.innerHTML =
    '<div class="lb-bar">' +
      '<div class="lb-chips"></div>' +
      '<div class="lb-bar-right">' +
        '<span class="lb-count"></span>' +
        '<button type="button" class="lb-close" aria-label="Close preview">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<div class="lb-middle">' +
      '<button type="button" class="lb-nav lb-prev" aria-label="Previous page">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>' +
      '</button>' +
      '<div class="lb-frame">' +
        '<img alt="">' +
        '<div class="lb-caption">' +
          '<div class="lb-cap-main"></div>' +
          '<div class="lb-cap-sub"></div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="lb-nav lb-next" aria-label="Next page">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>' +
      '</button>' +
    '</div>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector("img");
  var lbCount = lb.querySelector(".lb-count");
  var lbChips = lb.querySelector(".lb-chips");
  var lbCapMain = lb.querySelector(".lb-cap-main");
  var lbCapSub = lb.querySelector(".lb-cap-sub");

  var gallery = [];
  var gIdx = 0;
  var lastFocus = null;

  lbImg.addEventListener("load", function () { lbImg.classList.add("loaded"); });

  function preload(i) {
    if (i < 0 || i >= gallery.length) return;
    var im = new Image();
    im.src = gallery[i].src;
  }

  function renderGallery() {
    var it = gallery[gIdx];
    lbImg.classList.remove("loaded");
    lbImg.src = it.src;
    // Cached re-open of the same page may not fire a load event
    if (lbImg.complete && lbImg.naturalWidth > 0) lbImg.classList.add("loaded");
    lbImg.alt = it.alt || ("Notes preview — " + (it.cap || it.ch || it.sub || "page"));

    lbCapMain.textContent = "";
    if (it.sub) {
      var chip = document.createElement("span");
      chip.className = "lb-sub";
      chip.textContent = it.sub;
      lbCapMain.appendChild(chip);
    }
    var capText = document.createElement("span");
    capText.textContent = it.cap || it.ch || "Notes page";
    lbCapMain.appendChild(capText);

    var subParts = [];
    if (it.ch) subParts.push(it.ch);
    if (it.meta) subParts.push(it.meta);
    lbCapSub.textContent = subParts.join("  ·  ");
    lbCapSub.style.display = subParts.length ? "" : "none";

    lbCount.textContent = gIdx + 1 + " / " + gallery.length;

    var chips = lbChips.children;
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle("active", chips[i].getAttribute("data-sub") === it.sub);
    }

    preload(gIdx + 1); preload(gIdx - 1); preload(gIdx + 2); preload(gIdx - 2);
  }

  function openGallery(items, start) {
    if (!items || !items.length) return;
    gallery = items;
    gIdx = Math.max(0, Math.min(start || 0, items.length - 1));
    lastFocus = document.activeElement;

    lbChips.textContent = "";
    var subs = [];
    items.forEach(function (it) {
      if (it.sub && subs.indexOf(it.sub) === -1) subs.push(it.sub);
    });
    if (subs.length > 1) {
      subs.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "lb-chip";
        b.textContent = s;
        b.setAttribute("data-sub", s);
        b.addEventListener("click", function () {
          for (var i = 0; i < gallery.length; i++) {
            if (gallery[i].sub === s) { gIdx = i; renderGallery(); break; }
          }
        });
        lbChips.appendChild(b);
      });
    }

    renderGallery();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }

  function closeGallery() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function stepGallery(d) {
    if (!gallery.length) return;
    gIdx = (gIdx + d + gallery.length) % gallery.length;
    renderGallery();
  }

  lb.querySelector(".lb-prev").addEventListener("click", function (e) {
    e.stopPropagation(); stepGallery(-1);
  });
  lb.querySelector(".lb-next").addEventListener("click", function (e) {
    e.stopPropagation(); stepGallery(1);
  });
  lb.querySelector(".lb-close").addEventListener("click", function (e) {
    e.stopPropagation(); closeGallery();
  });

  // Click on the dark background closes; image, caption and controls don't
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lb-middle") ||
        e.target.classList.contains("lb-bar") || e.target.classList.contains("lb-bar-right")) {
      closeGallery();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeGallery();
    } else if (e.key === "ArrowRight") {
      stepGallery(1);
    } else if (e.key === "ArrowLeft") {
      stepGallery(-1);
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog
      var btns = Array.prototype.filter.call(
        lb.querySelectorAll("button"),
        function (el) { return el.offsetParent !== null; }
      );
      if (!btns.length) return;
      var first = btns[0], last = btns[btns.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      } else if (!lb.contains(document.activeElement)) {
        e.preventDefault(); first.focus();
      }
    }
  });

  // Swipe left/right on touch screens
  var touchX = null;
  lb.addEventListener("touchstart", function (e) {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 48) stepGallery(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Homepage: hero notes card (and anything else marked) opens the full gallery
  document.querySelectorAll("[data-open-gallery]").forEach(function (el) {
    el.addEventListener("click", function () {
      openGallery(window.NOTES_GALLERY || [], 0);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        openGallery(window.NOTES_GALLERY || [], 0);
      }
    });
  });

  // Course pages: each note preview opens a gallery of that page's previews
  document.querySelectorAll(".note-preview img").forEach(function (img) {
    img.addEventListener("click", function () {
      var items = [];
      var start = 0;
      document.querySelectorAll(".note-preview figure").forEach(function (fig) {
        var im = fig.querySelector("img");
        if (!im) return;
        var section = fig.closest(".course-section");
        var h2 = section && section.querySelector(".cs-head h2");
        var meta = section && section.querySelector(".cs-meta");
        var cap = fig.querySelector("figcaption");
        var it = {
          src: im.getAttribute("src"),
          sub: "",
          ch: h2 ? h2.textContent.trim() : "",
          meta: meta ? meta.textContent.trim() : "",
          cap: cap ? cap.textContent.trim() : "",
          alt: im.getAttribute("alt") || ""
        };
        if (im === img) start = items.length;
        items.push(it);
      });
      openGallery(items, start);
    });
  });

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
