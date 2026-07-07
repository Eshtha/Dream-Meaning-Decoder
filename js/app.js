/* =============================================================================
   Dream Meaning Decoder — Application Logic
   -----------------------------------------------------------------------------
   Wires the input panel, decoding animation, output scroll, and the
   localStorage-backed dream journal together. Handles speech-to-text input,
   keyboard interaction, and the prefers-reduced-motion preference.

   Depends on: window.DMDB (knowledge base) and window.DMDecoder (engine),
   both loaded as plain scripts before this file.
   ============================================================================= */
(function (global) {
  "use strict";

  /* ------------------------------ constants ------------------------------- */
  const MIN_WORDS = 15;            // minimum dream length before soft prompt
  const JOURNAL_KEY = "dmd_journal_v1";
  const DECODE_MIN_MS = 2200;      // shortest anticipation pause (normal motion)
  const DECODE_MAX_MS = 3800;      // longest anticipation pause (normal motion)
  const DECODE_REDUCED_MS = 550;   // short pause when reduced motion is requested
  const STAR_COUNT = 90;           // background twinkling stars
  const PARTICLE_COUNT = 16;      // background drifting motes
  const FLOAT_SYMBOL_COUNT = 12;  // symbols rising during decoding

  /* -------------------------------- state -------------------------------- */
  const state = {
    decoding: false,
    journalOpen: false,
    journal: [],
    recognition: null,
    speaking: false,
    speechStartLen: 0
  };

  /* --------------------------------- DOM --------------------------------- */
  const el = {};

  function cacheDom() {
    el.root = document.documentElement;
    el.body = document.body;
    el.stars = document.getElementById("stars");
    el.particles = document.getElementById("particles");
    el.dreamText = document.getElementById("dream-text");
    el.inputHint = document.getElementById("input-hint");
    el.fEmotion = document.getElementById("f-emotion");
    el.fSymbol = document.getElementById("f-symbol");
    el.fColor = document.getElementById("f-color");
    el.fEnding = document.getElementById("f-ending");
    el.speakBtn = document.getElementById("speak-btn");
    el.decodeBtn = document.getElementById("decode-btn");
    el.outputArea = document.getElementById("output-area");
    el.decodeOverlay = document.getElementById("decode-overlay");
    el.floatSymbols = document.getElementById("float-symbols");
    el.decodeText = document.getElementById("decode-text");
    el.journalSection = document.getElementById("journal-section");
    el.journalToggle = document.getElementById("journal-toggle");
    el.journalList = document.getElementById("journal-list");
    el.journalCount = document.getElementById("journal-count");
    el.toast = document.getElementById("toast");
  }

  /* ------------------------------ helpers -------------------------------- */
  function prefersReducedMotion() {
    return global.matchMedia &&
      global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function wordCount(text) {
    return (text || "").trim().split(/\s+/).filter(Boolean).length;
  }

  function formatDate(ts) {
    const d = new Date(ts);
    const opts = { month: "short", day: "numeric", year: "numeric" };
    const date = d.toLocaleDateString(undefined, opts);
    const time = d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
    return date + " · " + time;
  }

  function snippet(text, max) {
    const t = (text || "").trim().replace(/\s+/g, " ");
    return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
  }

  let toastTimer = null;
  function toast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove("show"); }, 2600);
  }

  // Inline SVG builders (no external images) for decorative moons and stars.
  function starSVG(size, opacity) {
    const op = opacity == null ? 1 : opacity;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
      'fill="none" style="opacity:' + op + '" aria-hidden="true" focusable="false">' +
      '<path d="M12 1.5l2.6 6.9 7.4.5-5.7 4.7 1.9 7.2L12 17.6 5.8 20.8l1.9-7.2L2 8.9l7.4-.5z" ' +
      'fill="#f5f5ff"/></svg>';
  }

  function crescentMoonSVG(size) {
    const maskId = "cm-" + Math.round(Math.random() * 1e9);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" ' +
      'aria-hidden="true" focusable="false">' +
      '<defs><mask id="' + maskId + '">' +
      '<rect width="100" height="100" fill="#fff"/>' +
      '<circle cx="64" cy="46" r="38" fill="#000"/></mask></defs>' +
      '<circle cx="50" cy="50" r="44" fill="#e8e8f5" mask="url(#' + maskId + ')"/>' +
      '<circle cx="50" cy="50" r="44" fill="none" stroke="#b8a9d9" stroke-width="1" opacity="0.4"/></svg>';
  }

  // Simple cute full-moon with a face (used in background decoration + decode).
  function faceMoonSVG(size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100" ' +
      'aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="50" r="44" fill="#f0eedd"/>' +
      '<circle cx="50" cy="50" r="44" fill="none" stroke="#f0d878" stroke-width="1.5" opacity="0.5"/>' +
      '<circle cx="38" cy="44" r="4" fill="#3a3a6e"/>' +
      '<circle cx="62" cy="44" r="4" fill="#3a3a6e"/>' +
      '<path d="M38 62 Q50 72 62 62" stroke="#3a3a6e" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="30" cy="58" r="4" fill="#f0d878" opacity="0.5"/>' +
      '<circle cx="70" cy="58" r="4" fill="#f0d878" opacity="0.5"/></svg>';
  }

  /* --------------------------- background decor --------------------------- */
  function buildStarfield() {
    if (!el.stars) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < STAR_COUNT; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = rand(1, 3.2);
      s.style.left = rand(0, 100) + "%";
      s.style.top = rand(0, 100) + "%";
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.animationDelay = rand(0, 6) + "s";
      s.style.animationDuration = rand(2.6, 6) + "s";
      frag.appendChild(s);
    }
    el.stars.appendChild(frag);
  }

  function buildParticles() {
    if (!el.particles || prefersReducedMotion()) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const size = rand(18, 64);
      p.style.left = rand(0, 100) + "%";
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.animationDelay = rand(0, 12) + "s";
      p.style.animationDuration = rand(16, 34) + "s";
      p.style.opacity = rand(0.04, 0.12);
      frag.appendChild(p);
    }
    el.particles.appendChild(frag);
  }

  /* ------------------------------ validation ----------------------------- */
  function validateInput() {
    const text = el.dreamText.value.trim();
    const words = wordCount(text);
    if (text.length === 0) {
      el.inputHint.textContent = "Begin here — every dream is worth telling.";
      el.inputHint.className = "hint";
      return false;
    }
    if (words < MIN_WORDS) {
      const need = MIN_WORDS - words;
      el.inputHint.textContent =
        "A little more, if you can — about " + need + " more word" +
        (need === 1 ? "" : "s") + " helps the reading find its depth.";
      el.inputHint.className = "hint show";
      return false;
    }
    el.inputHint.textContent = "Ready when you are.";
    el.inputHint.className = "hint ok";
    return true;
  }

  // Read the optional structured fields into a clean object.
  function getFields() {
    return {
      dominantEmotion: (el.fEmotion.value || "").trim(),
      recurringSymbol: (el.fSymbol.value || "").trim(),
      color: (el.fColor.value || "").trim(),
      ending: (el.fEnding.value || "").trim()
    };
  }

  /* ----------------------------- decode flow ----------------------------- */
  function onDecode() {
    if (state.decoding) return;
    if (!validateInput()) {
      toast("Add a little more to your dream first.");
      return;
    }
    performDecode();
  }

  function performDecode() {
    state.decoding = true;
    setDecodingUI(true);
    const duration = prefersReducedMotion()
      ? DECODE_REDUCED_MS
      : rand(DECODE_MIN_MS, DECODE_MAX_MS);

    generateFloatSymbols();
    showDecodeOverlay();

    // Reveal a sequence of gentle status lines to build anticipation.
    const lines = [
      "Listening to the shapes…",
      "Tracing the symbols…",
      "Reading the moonlight…",
      "Weaving the meaning…"
    ];
    let li = 0;
    el.decodeText.textContent = lines[0];
    const lineTimer = setInterval(function () {
      li = (li + 1) % lines.length;
      el.decodeText.textContent = lines[li];
    }, prefersReducedMotion() ? 200 : 850);

    // Run the (instant) analysis up front so it is ready when the pause ends.
    const dreamText = el.dreamText.value.trim();
    const fields = getFields();
    const analysis = global.DMDecoder.analyzeDream(dreamText, fields);
    const reading = global.DMDecoder.generateInterpretation(analysis);

    setTimeout(function () {
      clearInterval(lineTimer);
      hideDecodeOverlay();
      renderOutput(reading, dreamText);
      saveEntry({
        id: "dream-" + Date.now() + "-" + Math.floor(Math.random() * 1e4),
        timestamp: Date.now(),
        text: dreamText,
        whisper: reading.whisper,
        unveiling: reading.unveiling,
        lantern: reading.lantern,
        essence: reading.essence,
        symbols: reading.detectedSymbolLabels
      });
      state.decoding = false;
      setDecodingUI(false);
    }, duration);
  }

  function setDecodingUI(on) {
    el.decodeBtn.disabled = on;
    el.decodeBtn.setAttribute("aria-busy", on ? "true" : "false");
    el.dreamText.setAttribute("aria-busy", on ? "true" : "false");
  }

  // Generate the floating symbols that rise during the decode animation.
  function generateFloatSymbols() {
    if (!el.floatSymbols) return;
    el.floatSymbols.innerHTML = "";
    if (prefersReducedMotion()) return;
    const glyphPool = [
      starSVG(18), starSVG(14), crescentMoonSVG(26), faceMoonSVG(28),
      starSVG(22), crescentMoonSVG(20)
    ];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < FLOAT_SYMBOL_COUNT; i++) {
      const wrap = document.createElement("span");
      wrap.className = "float-symbol";
      wrap.style.left = rand(5, 95) + "%";
      wrap.style.animationDelay = rand(0, 2.5) + "s";
      wrap.style.animationDuration = rand(2.8, 5.5) + "s";
      wrap.style.transform = "scale(" + rand(0.5, 1.1).toFixed(2) + ")";
      wrap.innerHTML = pick(glyphPool);
      frag.appendChild(wrap);
    }
    el.floatSymbols.appendChild(frag);
  }

  function showDecodeOverlay() {
    el.decodeOverlay.hidden = false;
    // Force reflow so the transition runs from the initial state.
    void el.decodeOverlay.offsetWidth;
    el.decodeOverlay.classList.add("visible");
  }

  function hideDecodeOverlay() {
    el.decodeOverlay.classList.remove("visible");
    // Wait for the fade-out transition before hiding from the a11y tree.
    setTimeout(function () {
      el.decodeOverlay.hidden = true;
      if (el.floatSymbols) el.floatSymbols.innerHTML = "";
    }, 350);
  }

  /* --------------------------- output rendering -------------------------- */
  function renderOutput(reading, dreamText) {
    el.outputArea.innerHTML = "";
    el.outputArea.classList.remove("unfurl");

    const card = document.createElement("article");
    card.className = "scroll-card";
    card.setAttribute("aria-live", "polite");

    // Header row with a moon ornament + title.
    const head = document.createElement("div");
    head.className = "scroll-head";
    head.innerHTML = crescentMoonSVG(34);
    const title = document.createElement("h2");
    title.className = "scroll-title";
    title.textContent = "Your Decoded Dream";
    head.appendChild(title);
    card.appendChild(head);

    // The dreamer's own words, shown small for context.
    const ref = document.createElement("p");
    ref.className = "scroll-ref";
    ref.textContent = "\u201C" + snippet(dreamText, 160) + "\u201D";
    card.appendChild(ref);

    card.appendChild(section("The Whisper", reading.whisper, "whisper"));
    card.appendChild(section("The Unveiling", reading.unveiling, "unveiling"));
    card.appendChild(section("The Lantern", reading.lantern, "lantern"));

    // Detected symbols as soft little tags.
    if (reading.detectedSymbolLabels && reading.detectedSymbolLabels.length) {
      const tags = document.createElement("div");
      tags.className = "scroll-tags";
      tags.setAttribute("aria-label", "Symbols noticed in your dream");
      const lab = document.createElement("span");
      lab.className = "tags-label";
      lab.textContent = "Symbols noticed:";
      tags.appendChild(lab);
      // De-duplicate while preserving order.
      const seen = {};
      reading.detectedSymbolLabels.forEach(function (s) {
        if (seen[s]) return;
        seen[s] = 1;
        const t = document.createElement("span");
        t.className = "tag";
        t.textContent = s;
        tags.appendChild(t);
      });
      card.appendChild(tags);
    }

    el.outputArea.appendChild(card);
    // Trigger the unfurl animation after the card is in the DOM.
    requestAnimationFrame(function () {
      el.outputArea.classList.add("unfurl");
    });

    // On small screens, bring the reading into view.
    if (global.innerWidth < 900) {
      setTimeout(function () {
        el.outputArea.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      }, 80);
    }
  }

  // Build one of the three woven sections. Body text is set via textContent so
  // embedded dreamer quotes can never inject markup. Multi-paragraph bodies
  // (the Unveiling) are split on blank lines.
  function section(heading, body, kind) {
    const sec = document.createElement("section");
    sec.className = "scroll-section scroll-" + kind;
    const h = document.createElement("h3");
    h.className = "section-heading";
    h.textContent = heading;
    sec.appendChild(h);
    const paragraphs = String(body || "").split(/\n{2,}/);
    paragraphs.forEach(function (p) {
      const para = document.createElement("p");
      para.textContent = p.trim();
      sec.appendChild(para);
    });
    return sec;
  }

  /* ------------------------- journal persistence ------------------------- */
  function loadJournal() {
    try {
      const raw = localStorage.getItem(JOURNAL_KEY);
      state.journal = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.journal)) state.journal = [];
    } catch (e) {
      state.journal = [];
    }
    renderJournal();
  }

  function persistJournal() {
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(state.journal));
    } catch (e) {
      toast("Could not save the journal — storage may be full.");
    }
  }

  function saveEntry(entry) {
    state.journal.unshift(entry);
    // Keep the journal from growing without bound.
    if (state.journal.length > 200) state.journal.length = 200;
    persistJournal();
    renderJournal();
  }

  function deleteEntry(id) {
    state.journal = state.journal.filter(function (e) { return e.id !== id; });
    persistJournal();
    renderJournal();
    toast("Dream released.");
  }

  function renderJournal() {
    if (!el.journalList) return;
    el.journalList.innerHTML = "";
    const n = state.journal.length;
    if (el.journalCount) el.journalCount.textContent = n;
    el.journalToggle.textContent = state.journalOpen ? "Hide journal" : "Show journal (" + n + ")";
    el.journalToggle.setAttribute("aria-expanded", state.journalOpen ? "true" : "false");

    if (n === 0) {
      const empty = document.createElement("p");
      empty.className = "journal-empty";
      empty.textContent = "No dreams kept yet. Decode one and it will rest here.";
      el.journalList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    state.journal.forEach(function (entry) {
      frag.appendChild(buildJournalCard(entry));
    });
    el.journalList.appendChild(frag);
  }

  function buildJournalCard(entry) {
    const card = document.createElement("article");
    card.className = "journal-card";

    const meta = document.createElement("div");
    meta.className = "journal-meta";
    const date = document.createElement("span");
    date.className = "journal-date";
    date.textContent = formatDate(entry.timestamp);
    meta.appendChild(date);
    card.appendChild(meta);

    const snip = document.createElement("p");
    snip.className = "journal-snippet";
    snip.textContent = "\u201C" + snippet(entry.text, 120) + "\u201D";
    card.appendChild(snip);

    const essence = document.createElement("p");
    essence.className = "journal-essence";
    essence.textContent = entry.essence || "";
    card.appendChild(essence);

    const actions = document.createElement("div");
    actions.className = "journal-actions";

    const reveal = document.createElement("button");
    reveal.type = "button";
    reveal.className = "journal-btn reveal-btn";
    reveal.textContent = "Reveal";
    reveal.setAttribute("aria-expanded", "false");
    reveal.addEventListener("click", function () {
      const open = card.classList.toggle("expanded");
      reveal.setAttribute("aria-expanded", open ? "true" : "false");
      reveal.textContent = open ? "Hide" : "Reveal";
    });
    actions.appendChild(reveal);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "journal-btn delete-btn";
    del.textContent = "Delete";
    del.setAttribute("aria-label", "Delete this dream from your journal");
    // Soft, two-step inline confirmation (no native dialog).
    del.addEventListener("click", function () {
      if (del.classList.contains("confirming")) {
        deleteEntry(entry.id);
      } else {
        del.classList.add("confirming");
        del.textContent = "Sure?";
        del.setAttribute("aria-label", "Confirm: permanently delete this dream");
        setTimeout(function () {
          if (del.classList.contains("confirming")) {
            del.classList.remove("confirming");
            del.textContent = "Delete";
            del.setAttribute("aria-label", "Delete this dream from your journal");
          }
        }, 3000);
      }
    });
    actions.appendChild(del);

    card.appendChild(actions);

    // Expandable full reading (revealed by the Reveal button).
    const body = document.createElement("div");
    body.className = "journal-body";
    body.appendChild(section("The Whisper", entry.whisper, "whisper"));
    body.appendChild(section("The Unveiling", entry.unveiling, "unveiling"));
    body.appendChild(section("The Lantern", entry.lantern, "lantern"));
    card.appendChild(body);

    return card;
  }

  function toggleJournal() {
    state.journalOpen = !state.journalOpen;
    el.journalSection.classList.toggle("open", state.journalOpen);
    el.journalList.classList.toggle("open", state.journalOpen);
    el.journalToggle.textContent = state.journalOpen
      ? "Hide journal"
      : "Show journal (" + state.journal.length + ")";
    el.journalToggle.setAttribute("aria-expanded", state.journalOpen ? "true" : "false");
    if (state.journalOpen && global.innerWidth < 900) {
      setTimeout(function () {
        el.journalSection.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      }, 60);
    }
  }

  /* --------------------------- speech-to-text --------------------------- */
  function initSpeech() {
    const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR || !el.speakBtn) {
      if (el.speakBtn) el.speakBtn.hidden = true;
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;
    state.recognition = recognition;

    recognition.onresult = function (event) {
      // Rebuild the transcript from the current result index onward and keep
      // any text the user had typed before dictation began as a prefix.
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      const base = el.dreamText.value.slice(0, state.speechStartLen).replace(/\s+$/, "");
      el.dreamText.value = (base ? base + " " : "") + transcript;
      validateInput();
    };
    recognition.onerror = function (event) {
      if (event.error === "no-speech" || event.error === "aborted") return;
      toast("Speech input isn't available right now.");
      stopSpeaking();
    };
    recognition.onend = function () {
      // Chrome stops periodically; auto-restart while still dictating.
      if (state.speaking) {
        try { recognition.start(); } catch (e) { stopSpeaking(); }
      }
    };

    el.speakBtn.addEventListener("click", toggleSpeak);
  }

  function toggleSpeak() {
    if (state.speaking) stopSpeaking();
    else startSpeaking();
  }

  function startSpeaking() {
    if (!state.recognition) return;
    // Remember how much the user already typed so dictated text appends to it.
    state.speechStartLen = el.dreamText.value.length;
    try {
      state.recognition.start();
      state.speaking = true;
      el.speakBtn.classList.add("listening");
      el.speakBtn.setAttribute("aria-pressed", "true");
      el.speakBtn.textContent = "Stop speaking";
      toast("Listening — speak your dream.");
    } catch (e) {
      stopSpeaking();
    }
  }

  function stopSpeaking() {
    state.speaking = false;
    if (state.recognition) { try { state.recognition.stop(); } catch (e) {} }
    if (el.speakBtn) {
      el.speakBtn.classList.remove("listening");
      el.speakBtn.setAttribute("aria-pressed", "false");
      el.speakBtn.textContent = "Speak";
    }
  }

  /* ------------------------------- events ------------------------------- */
  function bindEvents() {
    el.dreamText.addEventListener("input", function () {
      // Debounce the validation prompt slightly for a calmer feel.
      clearTimeout(bindEvents._t);
      bindEvents._t = setTimeout(validateInput, 180);
    });

    // Ctrl/Cmd+Enter decodes (Enter alone reserves newlines for narratives).
    el.dreamText.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        onDecode();
      }
    });

    el.decodeBtn.addEventListener("click", onDecode);
    el.journalToggle.addEventListener("click", toggleJournal);

    // Repaint a fresh batch of float symbols whenever a decode starts is handled
    // in performDecode; nothing else needed here.

    // Apply reduced-motion class immediately if the preference is set.
    if (prefersReducedMotion()) {
      el.root.classList.add("reduced-motion");
    }
    if (global.matchMedia) {
      const mq = global.matchMedia("(prefers-reduced-motion: reduce)");
      const apply = function (m) {
        el.root.classList.toggle("reduced-motion", m.matches);
      };
      if (mq.addEventListener) mq.addEventListener("change", apply);
      else if (mq.addListener) mq.addListener(apply);
    }
  }

  /* -------------------------------- init -------------------------------- */
  function init() {
    cacheDom();
    if (prefersReducedMotion()) el.root.classList.add("reduced-motion");
    buildStarfield();
    buildParticles();
    bindEvents();
    initSpeech();
    loadJournal();
    // Seed the input with a gentle invitation rather than emptiness.
    el.dreamText.setAttribute("placeholder",
      "Last night I dreamed…  Write what you remember — the people, places, " +
      "feelings, colors, and how it all began and ended.");
    validateInput();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Expose a tiny debug surface (non-essential, handy for inspection).
  global.DreamApp = { state: state, renderOutput: renderOutput };
})(typeof window !== "undefined" ? window : this);
