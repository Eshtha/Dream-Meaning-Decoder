/* =============================================================================
   Dream Meaning Decoder — Decoding Engine
   -----------------------------------------------------------------------------
   Two responsibilities:
     1. analyzeDream(text, fields) — scans the dream narrative for symbols,
        emotional tone, motion verbs, colors, and narrative structure, then
        returns a structured Analysis object.
     2. generateInterpretation(analysis) — weaves that analysis into a flowing,
        three-part reading (The Whisper, The Unveiling, The Lantern) using
        template variation, synonym rotation, and contextual phrasing so that
        every response reads as if handcrafted.

   Variation is driven by Math.random selection across large fragment pools so
   the same dream never decodes identically twice. The output always
   references the dreamer's own words where detected.
   ============================================================================= */
(function (global) {
  "use strict";

  /* ---------------------------- small utilities ---------------------------- */

  // Pick a random element from an array.
  function pick(arr) {
    if (!arr || arr.length === 0) return "";
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Capitalize the first character of a string.
  function cap(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  // Remove the leading article ("the", "a", "an") from a symbol label.
  function bare(s) {
    return s ? s.replace(/^(the|a|an)\s+/i, "") : s;
  }

  // Plurality heuristic for symbol labels so verb agreement stays correct
  // (e.g. "the stairs" -> plural, "the door" -> singular).
  function isPlural(label) {
    const b = bare(label).toLowerCase();
    const known = ["stairs", "eyes", "hands", "teeth", "feet", "keys", "shoes",
      "children", "clothes", "waves", "roots", "branches"];
    if (known.indexOf(b) !== -1) return true;
    if (/s$/.test(b) && !/ss$/.test(b)) return true;
    return false;
  }

  // "is"/"are" agreeing with a symbol label.
  function be(label) { return isPlural(label) ? "are" : "is"; }

  // Third-person verb form agreeing with a symbol label.
  // v3("the door", "appears", "appear") -> "appears"; v3("the stairs", ...) -> "appear"
  function v3(label, singular, plural) {
    return isPlural(label) ? (plural || singular) : singular;
  }

  /* --------------------------- narrative lexicons -------------------------- */
  // These word lists drive heuristic narrative-structure detection. They
  // overlap with the knowledge base by design; they serve a different purpose
  // (story arc, not meaning).

  const CONFLICT_SIGNALS = [
    "but", "couldn't", "could not", "can't", "cannot", "wouldn't", "tried to",
    "no way", "stuck", "trapped", "blocked", "refused", "wouldn't open",
    "chased", "chasing", "running from", "fleeing", "fight", "fought", "argued",
    "afraid", "scared", "terrified", "panic", "screamed", "screaming", "lost",
    "missing", "stole", "stolen", "attacked", "danger", "threat", "monster",
    "dark figure", "fell", "falling", "drowning", "couldn't find", "never"
  ];

  const RESOLUTION_SIGNALS = [
    "finally", "woke up", "awoke", "escaped", "safe", "found", "realized",
    "understood", "then i", "then he", "then she", "opened", "smiled",
    "relief", "calm", "peace", "made it", "reached", "arrived", "knew",
    "remembered", "it was okay", "everything was fine"
  ];

  const OPEN_ENDING_SIGNALS = [
    "woke up before", "then i woke", "and then", "i don't remember",
    "never found out", "still", "i never", "before i could", "it faded",
    "i can't remember the rest", "then nothing"
  ];

  const MOTION_VERBS = [
    "run", "ran", "running", "fly", "flying", "flew", "fall", "fell", "falling",
    "climb", "climbing", "walk", "walking", "swim", "swimming", "drive", "driving",
    "chase", "chased", "chasing", "float", "floating", "sink", "sinking", "dance",
    "dancing", "leap", "leapt", "soar", "soaring", "drift", "drifting", "crawl"
  ];

  // Map every motion form to a clean base form so prose reads as "to fall",
  // "to run" etc. regardless of which tense the dreamer used.
  const MOTION_BASE = {
    run: "run", ran: "run", running: "run",
    fly: "fly", flew: "fly", flying: "fly",
    fall: "fall", fell: "fall", falling: "fall",
    climb: "climb", climbing: "climb",
    walk: "walk", walking: "walk",
    swim: "swim", swimming: "swim",
    drive: "drive", driving: "drive",
    chase: "chase", chased: "chase", chasing: "chase",
    float: "float", floating: "float",
    sink: "sink", sinking: "sink",
    dance: "dance", dancing: "dance",
    leap: "leap", leapt: "leap",
    soar: "soar", soaring: "soar",
    drift: "drift", drifting: "drift",
    crawl: "crawl"
  };

  // Common filler words trimmed from the edges of quoted snippets so they read
  // as clean, natural phrases rather than dangling fragments.
  const SNIPPET_STOPWORDS = {
    a: 1, an: 1, the: 1, and: 1, or: 1, but: 1, of: 1, in: 1, on: 1, at: 1,
    to: 1, for: 1, with: 1, i: 1, he: 1, she: 1, it: 1, they: 1, we: 1, you: 1,
    my: 1, his: 1, her: 1, its: 1, was: 1, is: 1, were: 1, are: 1, had: 1,
    have: 1, has: 1, that: 1, this: 1, then: 1, so: 1, as: 1, by: 1, from: 1
  };

  // Adjective -> noun mapping so emotion descriptors can fill noun slots in
  // prose (e.g. "vigilant" -> "vigilance", "searching" -> "the search").
  const NOUN_FOR_ADJ = {
    fearful: "fear", afraid: "fear", terrified: "terror", vigilant: "vigilance",
    overwhelmed: "overwhelm", pressed: "pressure", deep: "depth", flowing: "flow",
    cleansing: "release", intense: "intensity", consuming: "urgency",
    passionate: "passion", dangerous: "danger", mysterious: "mystery",
    longing: "longing", luminous: "light", reflective: "reflection",
    hopeful: "hope", vital: "vitality", revealing: "clarity", warm: "warmth",
    lost: "loss", wondering: "wonder", hidden: "secrecy", alive: "aliveness",
    determined: "determination", awe: "awe", daunted: "dread", elevated: "elevation",
    charged: "tension", released: "release", open: "openness", free: "freedom",
    small: "smallness", restless: "restlessness", moved: "being moved",
    unsettled: "unease", numb: "numbness", still: "stillness", lonely: "loneliness",
    pure: "purity", grounded: "groundedness", growing: "growth", sheltered: "safety",
    patient: "patience", curious: "curiosity", elusive: "elusiveness",
    nourished: "nourishment", calm: "calm", transformed: "transformation",
    fragile: "fragility", light: "lightness", wise: "wisdom", watchful: "watchfulness",
    gentle: "gentleness", tender: "tenderness", alert: "alertness", loving: "love",
    vulnerable: "vulnerability", yearning: "yearning", searching: "the search",
    grieving: "grief", bereft: "bereavement", anticipating: "anticipation",
    frustrated: "frustration", ashamed: "shame", protected: "protection",
    isolated: "isolation", joyful: "joy", grateful: "gratitude", angry: "anger",
    defensive: "defensiveness", aching: "ache", peaceful: "peace", whole: "wholeness",
    rested: "rest", confused: "confusion", melancholy: "melancholy", vast: "vastness",
    healing: "healing", envious: "envy", fresh: "freshness", valued: "being valued",
    illuminated: "illumination", spiritual: "spirit", dignified: "dignity",
    comforted: "comfort", trusting: "trust", independent: "independence",
    fierce: "fierceness", wild: "wildness", hunted: "being hunted", loyal: "loyalty",
    powerful: "power", trapped: "feeling trapped", woven: "being woven",
    exposed: "exposure", changing: "change", unheard: "feeling unheard",
    urgent: "urgency", silenced: "silence", "self-aware": "self-awareness",
    revealed: "revelation", uncertain: "uncertainty", seen: "being seen",
    blocked: "feeling blocked", relieved: "relief", rushed: "rush",
    safe: "safety", uneasy: "unease", nostalgic: "nostalgia", exploring: "exploration",
    wistful: "wistfulness", transitional: "transition", precarious: "precariousness",
    moving: "movement", weary: "weariness", ambitious: "ambition",
    suffocated: "suffocation", desperate: "desperation", anxious: "anxiety",
    startled: "startle", interrupted: "interruption", guided: "being guided",
    reassured: "reassurance", haunted: "being haunted", confronted: "confrontation",
    adrift: "drift"
  };

  function nounForAdj(adj) {
    if (!adj) return "";
    const key = adj.toLowerCase().trim();
    if (NOUN_FOR_ADJ.hasOwnProperty(key)) return NOUN_FOR_ADJ[key];
    // Generic fallback: "ness" suffix for many English adjectives.
    return "this feeling";
  }

  /* ------------------------------ the analyzer ----------------------------- */

  // Build a regex source that matches a phrase at a word/punctuation boundary.
  function boundaryPattern(phrase) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return "(?:^|[^a-z0-9])" + escaped + "(?=$|[^a-z0-9])";
  }

  // Extract a short, readable snippet of the dreamer's own words around a
  // detected keyword (including the keyword itself), with tidied punctuation.
  function contextSnippet(text, phrase) {
    if (!text || !phrase) return "";
    const lower = text.toLowerCase();
    const idx = lower.indexOf(phrase.toLowerCase());
    if (idx === -1) return "";

    // Tokenize into runs of non-space, keeping each token's start offset.
    const tokens = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      tokens.push({ word: m[0], start: m.index });
    }

    // Find the token that contains the start of the match.
    let target = -1;
    for (let i = 0; i < tokens.length; i++) {
      if (idx >= tokens[i].start && idx < tokens[i].start + tokens[i].word.length) {
        target = i; break;
      }
    }
    if (target === -1) return "";

    const half = 4; // words on each side of the keyword (-> ~9 word window)
    const start = Math.max(0, target - half);
    const end = Math.min(tokens.length - 1, target + half);
    let words = tokens.slice(start, end + 1).map(function (t) { return t.word; });
    let snippet = words.join(" ");

    // Attach stranded punctuation and trim leading/trailing punctuation.
    snippet = snippet.replace(/\s+([.,;:!?])/g, "$1");
    snippet = snippet.replace(/^[.,;:!?\s]+/, "").replace(/[.,;:!?\s]+$/, "");

    // Trim dangling filler words from the edges (never the keyword itself,
    // which sits in the middle of the window). Guard against over-trimming.
    words = snippet.split(/\s+/);
    while (words.length > 2) {
      const first = words[0].toLowerCase().replace(/[^a-z']/g, "");
      const last = words[words.length - 1].toLowerCase().replace(/[^a-z']/g, "");
      const firstStop = SNIPPET_STOPWORDS.hasOwnProperty(first);
      const lastStop = SNIPPET_STOPWORDS.hasOwnProperty(last);
      if (!firstStop && !lastStop) break;
      if (lastStop) words.pop();
      else if (firstStop) words.shift();
    }
    return words.join(" ");
  }

  // Collect unique emotion adjectives carried by detected symbols.
  function uniqueEmotionAdjectives(symbols) {
    const seen = {};
    const out = [];
    symbols.forEach(function (s) {
      (s.emotions || []).forEach(function (e) {
        if (!seen[e]) { seen[e] = 1; out.push(e); }
      });
    });
    return out;
  }

  // Resolve the dream's dominant emotion as a NOUN for use in prose.
  function resolveEmotionNoun(a) {
    const emoSyms = a.symbols.filter(function (s) { return s.category === "emotions"; });
    if (emoSyms.length) {
      // Emotion symbol labels are already nouns (fear, joy, grief, ...).
      return emoSyms[0].symbol;
    }
    if (a.fields && a.fields.dominantEmotion) {
      const e = findEntryByLabel(a.fields.dominantEmotion, "emotions");
      if (e) return e.symbol;
      const noun = nounForAdj(a.fields.dominantEmotion);
      return noun && noun !== "this feeling" ? noun : a.fields.dominantEmotion.toLowerCase();
    }
    const adjs = uniqueEmotionAdjectives(a.symbols);
    if (adjs.length) {
      const noun = nounForAdj(pick(adjs));
      return noun && noun !== "this feeling" ? noun : "a quiet unease";
    }
    return "a quiet unease";
  }

  function analyzeDream(rawText, fields) {
    const text = (rawText || "").trim();
    const lower = text.toLowerCase();
    const fieldsObj = fields || {};

    const words = text.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const sentences = text.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(Boolean);

    // --- Symbol detection --------------------------------------------------
    const found = {};          // entryId -> { entry, hits, snippets }
    const index = global.DMDB.index;

    Object.keys(index).forEach(function (kw) {
      const id = index[kw];
      const pat = new RegExp(boundaryPattern(kw), "g");
      let m;
      let count = 0;
      while ((m = pat.exec(lower)) !== null) {
        count++;
        if (!found[id]) {
          found[id] = { entry: global.DMDB.entries[id], hits: [], snippets: [] };
        }
        if (found[id].hits.indexOf(kw) === -1) found[id].hits.push(kw);
      }
      if (count > 0) {
        const snip = contextSnippet(text, kw);
        if (snip && found[id].snippets.indexOf(snip) === -1) {
          found[id].snippets.push(snip);
        }
      }
    });

    // Rank symbols: most distinct keywords hit first, then most hits.
    const symbols = Object.keys(found).map(function (id) {
      const f = found[id];
      return {
        id: id,
        symbol: f.entry.symbol,
        category: f.entry.category,
        meanings: f.entry.meanings,
        emotions: f.entry.emotions,
        poetic: f.entry.poetic,
        keywords: f.hits,
        snippets: f.snippets,
        weight: f.hits.length + (f.bump || 0)
      };
    }).sort(function (a, b) {
      if (b.weight !== a.weight) return b.weight - a.weight;
      return b.keywords.length - a.keywords.length;
    });

    // Structured-field boosts so user hints shape the reading even when the
    // free text is sparse or symbols are tied. A hint that matches a detected
    // symbol nudges it up the ranking; one that matches nothing is promoted
    // in as a weaker signal so it can still contribute.
    const fieldSymbols = [];
    const boostOrPromote = function (entry) {
      if (!entry) return;
      if (found[entry.id]) {
        found[entry.id].bump = (found[entry.id].bump || 0) + 0.6;
        // Reflect the bump in the already-mapped symbol object.
        for (let i = 0; i < symbols.length; i++) {
          if (symbols[i].id === entry.id) { symbols[i].weight += 0.6; break; }
        }
        symbols.sort(function (a, b) {
          if (b.weight !== a.weight) return b.weight - a.weight;
          return b.keywords.length - a.keywords.length;
        });
      } else {
        fieldSymbols.push(promoteEntry(entry));
      }
    };
    if (fieldsObj.recurringSymbol) boostOrPromote(findEntryByLabel(fieldsObj.recurringSymbol));
    if (fieldsObj.dominantEmotion) boostOrPromote(findEntryByLabel(fieldsObj.dominantEmotion, "emotions"));
    if (fieldsObj.color) boostOrPromote(matchColor(fieldsObj.color));

    // --- Color detection ---------------------------------------------------
    const colorSymbols = symbols.filter(function (s) { return s.category === "colors"; });
    let dominantColor = "";
    if (colorSymbols.length) {
      dominantColor = colorSymbols[0].symbol;
    } else if (fieldsObj.color) {
      const cm = matchColor(fieldsObj.color);
      dominantColor = cm ? cm.symbol : fieldsObj.color;
    }

    // --- Motion verbs (normalized to base forms, de-duplicated) -----------
    const motionSeen = {};
    const motion = [];
    MOTION_VERBS.forEach(function (v) {
      const pat = new RegExp(boundaryPattern(v), "g");
      if (pat.test(lower)) {
        const base = MOTION_BASE[v] || v;
        if (!motionSeen[base]) { motionSeen[base] = 1; motion.push(base); }
      }
    });

    // --- Narrative structure ----------------------------------------------
    let conflictCount = 0, resolutionCount = 0, openCount = 0;
    CONFLICT_SIGNALS.forEach(function (s) {
      conflictCount += (lower.match(new RegExp(boundaryPattern(s), "g")) || []).length;
    });
    RESOLUTION_SIGNALS.forEach(function (s) {
      resolutionCount += (lower.match(new RegExp(boundaryPattern(s), "g")) || []).length;
    });
    OPEN_ENDING_SIGNALS.forEach(function (s) {
      openCount += (lower.match(new RegExp(boundaryPattern(s), "g")) || []).length;
    });

    let endingType = "open"; // open | resolved | unresolved
    if (resolutionCount >= 1 && resolutionCount >= conflictCount) endingType = "resolved";
    else if (conflictCount > resolutionCount) endingType = "unresolved";

    const hasConflict = conflictCount >= 1;
    const hasResolution = resolutionCount >= 1;

    let endingNote = fieldsObj.ending ? fieldsObj.ending.trim() : "";
    if (!endingNote && sentences.length) {
      endingNote = sentences[sentences.length - 1];
      if (endingNote.length > 120) endingNote = endingNote.slice(0, 120) + "…";
    }

    const mergedSymbols = symbols.concat(fieldSymbols);

    const analysis = {
      text: text,
      wordCount: wordCount,
      sentenceCount: sentences.length,
      symbols: mergedSymbols,
      detectedSymbols: symbols,
      fieldSymbols: fieldSymbols,
      dominantColor: dominantColor,
      motion: motion,
      endingType: endingType,
      hasConflict: hasConflict,
      hasResolution: hasResolution,
      endingNote: endingNote,
      fields: fieldsObj
    };
    analysis.dominantEmotion = resolveEmotionNoun(analysis);
    return analysis;
  }

  // Look up an entry by matching a free-text label against symbols/keywords.
  function findEntryByLabel(label, categoryFilter) {
    if (!label) return null;
    const l = label.toLowerCase().trim();
    const entries = global.DMDB.entries;
    const ids = Object.keys(entries);
    let i, e;
    for (i = 0; i < ids.length; i++) {
      e = entries[ids[i]];
      if (categoryFilter && e.category !== categoryFilter) continue;
      if (e.symbol.toLowerCase() === l) return e;
      if (e.keywords.indexOf(l) !== -1) return e;
    }
    for (i = 0; i < ids.length; i++) {
      e = entries[ids[i]];
      if (categoryFilter && e.category !== categoryFilter) continue;
      if (l.indexOf(e.symbol.toLowerCase().replace(/^the\s/, "")) !== -1) return e;
    }
    return null;
  }

  function matchColor(label) {
    if (!label) return null;
    const l = label.toLowerCase().trim();
    const entries = global.DMDB.entries;
    const ids = Object.keys(entries);
    for (let i = 0; i < ids.length; i++) {
      const e = entries[ids[i]];
      if (e.category !== "colors") continue;
      if (e.symbol.toLowerCase() === l || e.keywords.indexOf(l) !== -1) return e;
    }
    return null;
  }

  // Promote a knowledge-base entry into the analysis symbol shape.
  function promoteEntry(entry) {
    return {
      id: entry.id,
      symbol: entry.symbol,
      category: entry.category,
      meanings: entry.meanings,
      emotions: entry.emotions,
      poetic: entry.poetic,
      keywords: [],
      snippets: [],
      weight: 0.5,
      fromField: true
    };
  }

  /* ----------------------- interpretation generation ----------------------- */

  // Synonym pools for connective tissue so prose doesn't repeat.
  const SEEMS = ["seems", "feels", "reads", "appears", "lands"];
  const THE_DREAM = ["the dream", "this dream", "the vision", "this night-visit", "the dreaming"];
  const SUGGESTS = ["suggests", "whispers of", "points toward", "gestures at", "turns upon"];
  const PERHAPS = ["perhaps", "maybe", "it may be that", "could it be that", "is it that"];
  const WITHIN = ["within you", "in the quiet of you", "beneath your waking life", "in the deeper self", "under the surface"];

  // --- The Whisper: a one-to-two-sentence poetic distillation --------------
  function buildWhisper(a) {
    const primary = a.symbols[0] || null;
    const emotion = a.dominantEmotion || "something unnamed";
    const poetic = primary ? primary.poetic : "a feeling without a name yet";
    const symLabel = primary ? primary.symbol : "an unnamed center";

    const templates = [
      function () {
        return "A dream steeped in " + emotion + ", turning on " + symLabel + " — " + poetic + ", asking to be heard.";
      },
      function () {
        return "At its heart, " + poetic + ": " + emotion + " moving through " + (primary ? bare(symLabel) : "the dark") + ".";
      },
      function () {
        return cap(emotion) + " weaves through " + pick(THE_DREAM) + " like " + poetic + ", gathering at " + symLabel + ".";
      },
      function () {
        return "This is a dream of " + emotion + " — " + poetic + " — with " + symLabel + " at its center, less an answer than a question.";
      },
      function () {
        return "Steeped in " + emotion + " and circling " + symLabel + ": " + poetic + ".";
      },
      function () {
        return "If " + pick(THE_DREAM) + " had a single breath, here it would be " + emotion + ", carrying " + poetic + ".";
      }
    ];
    return pick(templates)();
  }

  // Pick a usable snippet for a symbol, or empty string.
  function snippetFor(sym) {
    if (sym && sym.snippets && sym.snippets.length) return pick(sym.snippets);
    return "";
  }

  // --- The Unveiling: 2-3 woven paragraphs ---------------------------------
  function buildUnveiling(a) {
    const paras = [];
    paras.push(openingParagraph(a));
    paras.push(middleParagraph(a));
    if (a.sentenceCount > 2 || a.symbols.length > 2) {
      paras.push(closingParagraph(a));
    }
    return paras.join("\n\n");
  }

  // Paragraph 1 — opens the landscape, introduces primary symbols.
  function openingParagraph(a) {
    const primary = a.symbols[0] || null;
    const secondary = a.symbols[1] || null;
    const emotion = a.dominantEmotion || "a quiet feeling";
    const color = a.dominantColor;

    const openers = [
      "Your dream opens in the country of " + emotion + ",",
      "There is a hush to " + pick(THE_DREAM) + " — it begins in " + emotion + ",",
      "From the first image, " + pick(THE_DREAM) + " " + pick(SEEMS) + " to live in " + emotion + ",",
      "Step into " + pick(THE_DREAM) + " and the air carries " + emotion + ";"
    ];

    let body;
    if (primary) {
      const meaning = pick(primary.meanings);
      const snip = snippetFor(primary);
      const lead = pick(openers);
      const clause = snip
        ? "and when you write of \"" + snip + "\", you are already touching " + primary.symbol + " — " + meaning + "."
        : "and at the center " + be(primary.symbol) + " " + primary.symbol + ": " + meaning + ".";
      const colorClause = color
        ? " The " + color + " you noticed is no accident here; it dyes the whole scene in " + pick(["its particular light", "the mood of the moment", "an emotional hue", "the dream's own temperature"]) + "."
        : "";
      const tail = secondary
        ? " Around it you find " + secondary.symbol + " — " + pick(secondary.meanings) + " — a counterpoint, not a distraction."
        : " Nothing else competes for the eye, which is itself a kind of message.";
      body = lead + " " + clause + colorClause + tail;
    } else {
      const lead = pick(openers);
      body = lead + " and though no single symbol steps forward to name itself, the feeling itself is the symbol here. " + cap(pick(PERHAPS)) + " " + pick(THE_DREAM) + " " + pick(SUGGESTS) + " something " + pick(WITHIN) + " that has not yet found its image.";
    }
    return body;
  }

  // Paragraph 2 — addresses conflict/tension, weaves secondary symbols.
  function middleParagraph(a) {
    const primary = a.symbols[0] || null;
    const secondary = a.symbols[1] || null;
    const tertiary = a.symbols[2] || null;
    const motion = a.motion.length ? pick(a.motion) : "";

    const tensionFrames = [
      "Then the dream tightens.",
      "And here the tension enters.",
      "But a dream rarely rests in its opening note.",
      "Then something shifts, as dreams do."
    ];

    const weave = [];
    if (a.hasConflict) {
      const conflictLine = a.endingType === "unresolved"
        ? "The conflict you describe is left hanging — " + pick(["an open circuit the unconscious refuses to close", "a question pressed into your hand without an answer", "a knot the dream hands you to untie awake"]) + "."
        : "The struggle in the middle is not random; it is where the dream does its real work.";
      weave.push(pick(tensionFrames) + " " + conflictLine);
    } else {
      weave.push(pick(["The dream drifts rather than struggles.", "There is little clash here, only movement.", "Rather than conflict, " + pick(THE_DREAM) + " offers a current."]) + " " + cap(pick(PERHAPS)) + " the tension lives " + pick(WITHIN) + ", disguised as calm.");
    }

    if (motion) {
      weave.push("Notice the motion — to " + motion + " in a dream is often the body's way of " + motionFrame(motion) + ".");
    }

    if (secondary) {
      const sMeaning = pick(secondary.meanings);
      const sSnip = snippetFor(secondary);
      weave.push(sSnip
        ? "When you wrote of \"" + sSnip + "\", you circled " + secondary.symbol + " — " + sMeaning + "."
        : "Then you notice " + secondary.symbol + ", " + sMeaning + ".");
    }
    if (tertiary) {
      weave.push("And " + tertiary.symbol + " " + be(tertiary.symbol) + " here too — " + pick(tertiary.meanings) + ".");
    }

    if (primary && !secondary) {
      weave.push(cap(primary.symbol) + " " + be(primary.symbol) + " doing double duty here: both the setting and the question.");
    }

    weave.push(pick([
      "Taken together, these are not scattered images but one woven concern.",
      "Read together, the symbols form a single, quiet argument.",
      "These threads are not separate; they are the same feeling wearing different clothes.",
      "Hold them side by side and a pattern steadies into view."
    ]));
    return weave.join(" ");
  }

  // Map a motion verb to an evocative interpretation of the act.
  function motionFrame(verb) {
    const v = verb.toLowerCase();
    if (/(run|chase|flee)/.test(v)) return "trying to outrun something it cannot name";
    if (/(fly|float|soar)/.test(v)) return "reaching past the weight it has been carrying";
    if (/(fall|sink)/.test(v)) return "rehearsing the surrender it is afraid of";
    if (/(climb)/.test(v)) return "measuring its aspiration against its breath";
    if (/(swim)/.test(v)) return "moving through feeling rather than around it";
    if (/(walk|drift)/.test(v)) return "searching without yet knowing for what";
    if (/(dance)/.test(v)) return "making peace with a rhythm it cannot control";
    return "moving the story forward from the inside";
  }

  // Paragraph 3 — addresses the resolution/ending and synthesizes.
  function closingParagraph(a) {
    const primary = a.symbols[0] || null;
    const emotion = a.dominantEmotion || "this feeling";
    const poetic = primary ? primary.poetic : "the dream's own logic";

    let endingLine;
    if (a.endingType === "resolved") {
      endingLine = pick([
        "The dream resolves — and resolution is itself a message: something in you is ready to settle what was unsettled.",
        "It ends not with an escape but with an arrival, which is what the deeper self wanted all along.",
        "By closing as it does, the dream suggests the inner work is further along than your waking worry admits."
      ]);
    } else if (a.endingType === "unresolved") {
      endingLine = pick([
        "It ends unresolved, and that openness is deliberate — the dream is not withholding an answer, it is handing you the question to keep.",
        "The unfinished ending is not a failure of the dream but its whole point: some things are meant to stay open until waking life catches up.",
        "Leaving you mid-breath, the dream refuses false closure — it would rather leave you hungry than fed a half-truth."
      ]);
    } else {
      endingLine = pick([
        "The ending drifts rather than concludes, the way real feeling does — neither won nor lost, only carried forward.",
        "It does not so much end as dissolve, leaving the question softer but intact.",
        "The close is ambiguous on purpose; certainty would shut the door the dream came to open."
      ]);
    }

    const synth = pick([
      "Read as a whole, " + pick(THE_DREAM) + " is " + poetic + " — " + emotion + " finding its shape.",
      "Step back, and the whole vision steadies into one gesture: " + poetic + ", colored by " + emotion + ".",
      "Seen whole, this is " + poetic + "; the " + emotion + " is the weather, the symbols are the land beneath it.",
      "Pull back far enough and " + pick(THE_DREAM) + " resolves into a single movement — " + poetic + ", in the key of " + emotion + "."
    ]);

    return endingLine + " " + synth;
  }

  // --- The Lantern: a gentle, actionable reflection -----------------------
  function buildLantern(a) {
    const primary = a.symbols[0] || null;
    const emotion = a.dominantEmotion || "this feeling";

    const invitations = [];
    if (primary) {
      invitations.push(
        "Carry this with you into the day: when " + bare(primary.symbol) + " next " + v3(primary.symbol, "appears", "appear") + " in your waking life — in a glance, a word, a half-remembered ache — pause and ask what it is asking of you.",
        "Let one question walk beside you: what is the role of " + primary.symbol + " in your life right now, and what would change if you stopped turning away from it?",
        "A small lantern for the waking hours — notice where " + emotion + " shows up today, and whether " + primary.symbol + " " + be(primary.symbol) + " near it.",
        "Tonight, before sleep, hold " + primary.symbol + " lightly in mind and ask, without demanding an answer: what are you trying to become, in me?"
      );
    } else {
      invitations.push(
        "Carry the feeling rather than an image: where does " + emotion + " live in your days, and what is it pointing toward?",
        "Let one question walk beside you: what in your waking life feels just like this — half-seen, asking to be named?",
        "A small lantern for the waking hours — notice the texture of " + emotion + " today, and let it speak before you answer it."
      );
    }

    if (a.endingType === "unresolved") {
      invitations.push(
        "And since the dream left its door open, you might leave one open too — a journal by the bed, a question kept warm for whatever returns.",
        "The dream refused to finish; perhaps you can let something in your life stay open a little longer, and see what walks in."
      );
    } else if (a.endingType === "resolved") {
      invitations.push(
        "Since the dream found its landing, look for the small, ordinary place where that same landing might be waiting in your waking hours.",
        "The dream settled something; let yourself trust that settling, and watch for the ease that follows."
      );
    }

    return pick(invitations);
  }

  // A compact, evocative one-liner for journal cards.
  function buildEssence(a) {
    const primary = a.symbols[0] || null;
    const emotion = a.dominantEmotion || "a quiet feeling";
    if (primary) {
      return pick([
        cap(emotion) + ", circling " + primary.symbol + ".",
        "On " + primary.symbol + " and " + emotion + ".",
        primary.poetic + ", " + emotion + ".",
        "A dream of " + primary.symbol + ", in the key of " + emotion + "."
      ]);
    }
    return pick([
      cap(emotion) + ", without a single image to name it.",
      "A dream of " + emotion + ", waiting to be seen.",
      "Feeling before form — " + emotion + "."
    ]);
  }

  // --- Public entry point --------------------------------------------------
  function generateInterpretation(analysis) {
    const a = analysis || {};
    if (!a.symbols) a.symbols = [];
    if (!a.motion) a.motion = [];
    if (!a.dominantEmotion) a.dominantEmotion = resolveEmotionNoun(a);

    return {
      whisper: buildWhisper(a),
      unveiling: buildUnveiling(a),
      lantern: buildLantern(a),
      essence: buildEssence(a),
      detectedSymbolIds: a.symbols.map(function (s) { return s.id; }),
      detectedSymbolLabels: a.symbols.map(function (s) { return s.symbol; })
    };
  }

  global.DMDecoder = {
    analyzeDream: analyzeDream,
    generateInterpretation: generateInterpretation
  };
})(typeof window !== "undefined" ? window : this);
