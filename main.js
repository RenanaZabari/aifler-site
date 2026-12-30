// floating contact button: WhatsApp, Instagram, Facebook, LinkedIn
(function () {
  try { if (sessionStorage.getItem("contactHidden")) return; } catch (e) {}
  var en = document.documentElement.lang === "en";
  var t = en
    ? { open: "Contact us", hide: "Hide the contact button", wa: "WhatsApp", ig: "Instagram", fb: "Facebook", li: "LinkedIn" }
    : { open: "צרו קשר", hide: "להסתיר את כפתור יצירת הקשר", wa: "וואטסאפ", ig: "אינסטגרם", fb: "פייסבוק", li: "לינקדאין" };
  var svg = function (body) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + body + "</svg>"; };
  var links = [
    ["https://wa.me/972559666138", t.wa, svg('<path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1-1 1c-1.2-.5-2.2-1.5-2.7-2.7l1-1-1-2.200z"/>')],
    ["https://www.instagram.com/aifler.co.il/", t.ig, svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>')],
    ["https://www.facebook.com/profile.php?id=61595782714286", t.fb, svg('<path d="M14.500 8H17V4h-2.500A4.500 4.500 0 0 0 10 8.500V11H7v4h3v6h4v-6h2.500l.5-4h-3V8.700c0-.4.3-.7.500-.7z"/>')],
    ["https://www.linkedin.com/company/aifler/", t.li, svg('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.500V17M12 17v-6.500M12 13c0-1.500 1-2.500 2.500-2.500S17 11.500 17 13v4"/><circle cx="8" cy="7.500" r=".6" fill="currentColor"/>')]
  ];
  var side = en ? "right" : "left";
  var style = document.createElement("style");
  style.textContent =
    ".cf{position:fixed;bottom:16px;" + side + ":16px;z-index:90;display:flex;flex-direction:column;gap:8px;align-items:" + (en ? "flex-end" : "flex-end") + "}" +
    ".cf button,.cf a{font:inherit;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}" +
    ".cf-main{display:flex;align-items:center;gap:8px;border:2px solid #fff;border-radius:999px;background:#0a7461;color:#fff;padding:12px 18px;font-weight:700}" +
    ".cf-x{position:absolute;bottom:38px;" + side + ":-8px;width:28px;height:28px;border-radius:50%;border:1px solid #6b6d7c;background:#fff;color:#1b1d2e;line-height:1;padding:0;font-size:18px}" +
    ".cf-menu{display:flex;flex-direction:column;gap:8px}.cf-menu[hidden]{display:none}" +
    ".cf-menu a{display:flex;align-items:center;gap:8px;background:#fff;color:#1b1d2e;border:1px solid #d9dae4;border-radius:999px;padding:10px 16px;text-decoration:none;font-weight:700}" +
    "@media print{.cf{display:none}}";
  var box = document.createElement("div");
  box.className = "cf";
  var menu = document.createElement("div");
  menu.className = "cf-menu";
  menu.id = "cf-menu";
  menu.hidden = true;
  links.forEach(function (l) {
    var a = document.createElement("a");
    a.href = l[0];
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = l[2] + "<span>" + l[1] + "</span>";
    menu.appendChild(a);
  });
  var main = document.createElement("button");
  main.type = "button";
  main.className = "cf-main";
  main.setAttribute("aria-expanded", "false");
  main.setAttribute("aria-controls", "cf-menu");
  main.innerHTML = svg('<path d="M4 5h16v11H9l-5 4z"/>') + "<span>" + t.open + "</span>";
  var x = document.createElement("button");
  x.type = "button";
  x.className = "cf-x";
  x.setAttribute("aria-label", t.hide);
  x.textContent = "×";
  function toggle(open) {
    menu.hidden = !open;
    main.setAttribute("aria-expanded", open ? "true" : "false");
    x.style.display = open ? "none" : "";
  }
  main.addEventListener("click", function () { toggle(menu.hidden); });
  x.addEventListener("click", function () {
    box.remove();
    try { sessionStorage.setItem("contactHidden", "1"); } catch (e) {}
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { toggle(false); main.focus(); }
  });
  box.appendChild(menu);
  box.appendChild(main);
  box.appendChild(x);
  document.head.appendChild(style);
  document.body.appendChild(box);
})();

// pages that only need the contact button stop here
(function () {
  var tag = document.querySelector("script[src^='/main.js']");
  if (tag && tag.hasAttribute("data-contact-only")) return;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rtl = document.documentElement.dir !== "ltr";
  var en = document.documentElement.lang === "en";
  var ui = en
    ? { pause: "Pause the changing words", play: "Resume the changing words", close: "Close and back to the cards" }
    : { pause: "לעצור את החלפת המילים", play: "להפעיל שוב את החלפת המילים", close: "סגירה וחזרה לכרטיסים" };

  // Tabs: shared by the hero demo and the Sammy summary mockup (WAI-ARIA tabs pattern, arrow keys move focus)
  function setupTabs(tablist, onChange) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      if (onChange) onChange(document.getElementById(tab.getAttribute("aria-controls")));
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        // RTL: the left arrow moves to the next tab; LTR: the right arrow
        var keys = rtl ? { ArrowLeft: i + 1, ArrowRight: i - 1 } : { ArrowRight: i + 1, ArrowLeft: i - 1 };
        keys.Home = 0;
        keys.End = tabs.length - 1;
        var next = keys[e.key];
        if (next === undefined) return;
        e.preventDefault();
        select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
  }

  // Chat demo: messages appear one by one, with a typing indicator before each agent reply. Plays once per run (no endless loop).
  var demo = document.querySelector("[data-demo]");
  var runId = 0;
  function playChat(panel) {
    var id = ++runId;
    var msgs = Array.prototype.slice.call(panel.querySelectorAll(".msg"));
    var old = panel.querySelector(".typing");
    if (old) old.remove();
    if (reduceMotion) {
      msgs.forEach(function (m) { m.classList.add("is-shown"); });
      return;
    }
    msgs.forEach(function (m) { m.classList.remove("is-shown"); });
    var t = 300;
    msgs.forEach(function (m) {
      if (m.classList.contains("msg-agent")) {
        var typing;
        setTimeout(function () {
          if (id !== runId) return;
          typing = document.createElement("p");
          typing.className = "msg msg-agent typing is-shown";
          typing.setAttribute("aria-hidden", "true");
          typing.innerHTML = "<span></span><span></span><span></span>";
          panel.insertBefore(typing, m);
        }, t);
        t += 1100;
        setTimeout(function () {
          if (id !== runId) return;
          if (typing) typing.remove();
          m.classList.add("is-shown");
        }, t);
      } else {
        setTimeout(function () { if (id === runId) m.classList.add("is-shown"); }, t);
      }
      t += 700;
    });
  }

  if (demo) {
    var visiblePanel = function () { return demo.querySelector('[role="tabpanel"]:not([hidden])'); };
    setupTabs(demo.querySelector('[role="tablist"]'), playChat);
    demo.querySelector(".demo-replay").addEventListener("click", function () { playChat(visiblePanel()); });
    if ("IntersectionObserver" in window) {
      var started = false;
      new IntersectionObserver(function (entries, obs) {
        if (entries[0].isIntersecting && !started) { started = true; playChat(visiblePanel()); obs.disconnect(); }
      }, { threshold: 0.35 }).observe(demo);
    } else {
      playChat(visiblePanel());
    }
  }

  // Rotating word in the hero: loops through the words and a closing line. Endless motion needs a pause control (WCAG 2.2.2), so there is a pause button and hover also pauses.
  var pill = document.querySelector(".rot-pill");
  if (pill) {
    var wordEl = pill.querySelector(".rot-word");
    var leadEl = pill.parentNode.querySelector(".rot-lead");
    var lead = leadEl.textContent;
    var states = pill.getAttribute("data-words").split("|").map(function (w) { return [lead, w]; });
    states.push([pill.getAttribute("data-final-lead"), pill.getAttribute("data-final")]);
    var show = function (st) { leadEl.textContent = st[0]; wordEl.textContent = st[1]; };
    // Reserve the height of the tallest state so the content below never moves when the text changes
    var rotBox = pill.parentNode;
    var current = states[0];
    var reserve = function () {
      rotBox.style.minHeight = "";
      var tallest = 0;
      states.forEach(function (st) {
        show(st);
        tallest = Math.max(tallest, Math.ceil(rotBox.getBoundingClientRect().height));
      });
      show(current);
      rotBox.style.minHeight = tallest + "px";
    };
    var reserveTimer;
    var reserveSoon = function () { clearTimeout(reserveTimer); reserveTimer = setTimeout(reserve, 120); };
    if (reduceMotion) {
      show(states[states.length - 1]);
    } else {
      var idx = 0, hover = false, stopped = false;
      var toggle = pill.parentNode.querySelector(".rot-toggle");
      toggle.hidden = false;
      toggle.addEventListener("click", function () {
        stopped = !stopped;
        toggle.textContent = stopped ? "▶" : "⏸";
        toggle.setAttribute("aria-label", stopped ? ui.play : ui.pause);
      });
      pill.addEventListener("mouseenter", function () { hover = true; });
      pill.addEventListener("mouseleave", function () { hover = false; });
      setInterval(function () {
        if (hover || stopped) return;
        idx = (idx + 1) % states.length;
        wordEl.classList.add("is-out");
        setTimeout(function () { current = states[idx]; show(current); wordEl.classList.remove("is-out"); }, 280);
      }, 2200);
      reserve();
      window.addEventListener("resize", reserveSoon);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);
    }
  }

  // Section titles: words rise one by one, then the last word types itself with a caret.
  // The visible pieces are aria-hidden; the h2 keeps its full text for screen readers via aria-label.
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.querySelectorAll("h2.big-title").forEach(function (h) {
      var text = h.textContent.trim();
      var words = text.split(/\s+/);
      h.setAttribute("aria-label", text);
      var last = words.pop();
      h.textContent = "";
      words.forEach(function (w, i) {
        var outer = document.createElement("span");
        outer.className = "rw";
        outer.setAttribute("aria-hidden", "true");
        var inner = document.createElement("span");
        inner.className = "rw-in";
        inner.style.transitionDelay = (i * 0.08) + "s";
        inner.textContent = w;
        outer.appendChild(inner);
        h.appendChild(outer);
        h.appendChild(document.createTextNode(" "));
      });
      var typed = document.createElement("span");
      typed.className = "tw";
      typed.setAttribute("aria-hidden", "true");
      var sizer = document.createElement("span");
      sizer.className = "tw-sizer";
      sizer.textContent = last;
      var live = document.createElement("span");
      live.className = "tw-live";
      typed.appendChild(sizer);
      typed.appendChild(live);
      h.appendChild(typed);
      var typedDelay = words.length * 80 + 350;
      new IntersectionObserver(function (entries, obs) {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        h.classList.add("is-in");
        var n = 0;
        setTimeout(function step() {
          live.textContent = last.slice(0, ++n);
          if (n < last.length) setTimeout(step, 90);
          else setTimeout(function () { typed.classList.add("tw-done"); }, 1600);
        }, typedDelay);
      }, { threshold: 0.6 }).observe(h);
    });
  }

  // Photo cards in the hero: hover fans them out on desktop; on touch screens a tap does the same
  var stack = document.querySelector(".stack");
  if (stack) stack.addEventListener("click", function () { stack.classList.toggle("is-open"); });

  var docTabs = document.querySelector(".doc-tabs");
  if (docTabs) setupTabs(docTabs);

  var dmTabs = document.querySelector(".dm-tabs");
  if (dmTabs) setupTabs(dmTabs);

  // Scroll reveal: sections fade up the first time they enter the viewport
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Header nav: underline the link of the section in view
  var navLinks = document.querySelectorAll(".site-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    navLinks.forEach(function (a) {
      var href = a.getAttribute("href");
      var s = href.charAt(0) === "#" ? document.querySelector(href) : null;
      if (s) spy.observe(s);
    });
  }

  // Agent flip cards: tap to turn; "to the page" is a normal link to the agent's own page
  function setFlipped(card, on) {
    card.classList.toggle("is-flipped", on);
    card.querySelector(".flip-front").inert = on;
    card.querySelector(".flip-back").inert = !on;
  }
  document.querySelectorAll(".flip").forEach(function (card) {
    card.querySelector(".flip-back").inert = true;
    card.querySelector(".flip-front").addEventListener("click", function () { setFlipped(card, true); });
    card.querySelector(".flip-return").addEventListener("click", function () { setFlipped(card, false); card.querySelector(".flip-turn").focus(); });
  });

  // Header nav: agents dropdown (tap the arrow on touch screens)
  document.querySelectorAll(".nav-drop").forEach(function (d) {
    var b = d.querySelector(".nav-drop-btn");
    b.addEventListener("click", function () {
      var on = !d.classList.contains("is-open");
      d.classList.toggle("is-open", on);
      b.setAttribute("aria-expanded", on ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!d.contains(e.target)) { d.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { d.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); b.focus(); }
    });
  });
})();
