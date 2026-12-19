/*
============================================================
  SERVICE WEBPAGE - UNYX (assistant)
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX

  Local assistant for the dashboard.

  - Loaded by index.html with a single <script> tag; it loads its own
    style (chatbot.css) and answers (knowledge.js) from this folder.
  - Everything runs in the browser: no network request, no model,
    no data leaves the device.
  - It reads the cards already drawn in the two pages (names only)
    and never touches the saved data, the pages' code or their state
    classes. It cannot change, add, delete, hide or show cards.
  - Search results are shown inside the chat itself; while they are
    shown the dashboard behind is dimmed, blurred and NOT usable (the
    cards are never touched). They are dropped with "Restore view",
    "End chat", when the page is changed or when edit mode starts.
  - The only action on the page is a page change, ONLY after the user
    confirms on a card that says what will happen and its effect.
  - On opening, it closes the settings menu of the dashboard (the same
    thing a click next to the gear does).
  - In edit mode its button can be dragged elsewhere; the new place is kept
    (only that, in the browser) when the end of the editing is confirmed
    and dropped when it is cancelled. Each page has its own place.
  - Text from the user or from the cards is always inserted as text,
    never as HTML.
============================================================
*/

(function () {
  "use strict";

  if (window.__unyxLoaded) {
    return;
  }

  window.__unyxLoaded = true;

  var current = document.currentScript;

  var BASE = current && current.src
    ? current.src.replace(/[^\/]*$/, "")
    : "chatbot/";

  /* =========================================================
     TEXTS (interface of the assistant)
  ========================================================= */

  var TEXT = {
    it: {
      open: "Apri UNYX",
      close: "Chiudi UNYX",
      endChat: "Termina chat",
      topics: "Argomenti",
      placeholder: "Scrivi qui o scegli un argomento",
      send: "Invia",
      greeting: "Ciao, sono UNYX, il tuo assistente personale: ti aiuto a usare la dashboard e a trovare i tuoi servizi. Come posso aiutarti?",
      pickTopic: "Scegli un argomento oppure scrivi il nome di un servizio.",
      domainIntro: {
        find: "Trovare un servizio: scrivi il nome oppure scegli una domanda.",
        use: "Usare la dashboard: scegli una domanda. Ti spiego i passaggi, li esegui tu.",
        data: "Dati e informazioni: scegli una domanda."
      },
      restore: "Ripristina vista",
      restoreHint: " Puoi ripristinare la vista tramite l’apposito pulsante o premendo «Termina chat».",
      pageTag: function (p) { return "Pagina " + p; },
      foundCount: function (n) {
        return n === 1
          ? ["Ho trovato 1 corrispondenza.", "Ecco cosa ho trovato: 1 corrispondenza.", "C’è un servizio che corrisponde."]
          : ["Ho trovato " + n + " corrispondenze.", "Ecco cosa ho trovato: " + n + " corrispondenze.", "Ci sono " + n + " servizi che corrispondono."];
      },
      pendWhat: function (p) { return "passare alla Pagina " + p + "."; },
      pendEffectPlain: "cambia solo la pagina mostrata. I tuoi dati non vengono modificati.",
      confirmTag: "CONFERMA COMANDO",
      lblDo: "Azione richiesta:",
      lblEffect: "Effetto:",
      cancel: "Annulla",
      confirm: "Conferma",
      cancelled: function (p) { return "Nessuna modifica: resti nella Pagina " + p + "."; },
      switched: function (p) { return "Ora sei nella Pagina " + p + "."; },
      switchFail: "Non sono riuscito a cambiare pagina: usa le frecce ◀ ▶ in basso.",
      samePage: function (p) { return "Sei già nella Pagina " + p + "."; },
      editBlock: "Sei in modalità modifica: concludi prima con FISSA, poi cerco i servizi.",
      cannotRead: "Non riesco a leggere le schede da qui. Apri la dashboard da http://127.0.0.1:8765/ per attivare la ricerca. Le risposte sul funzionamento restano disponibili.",
      repeatNone: "Non ho ancora detto nulla da ripetere: chiedimi pure.",
      noneFound: ["Non ho trovato nessuna corrispondenza.", "Nessun servizio corrisponde a quello che hai scritto.", "Tra i tuoi servizi non c’è nulla che corrisponda."],
      notFound: function (s) {
        return [
          "Su «" + s + "» non ho una risposta precisa. Posso cercarlo tra i tuoi servizi, oppure scegli un argomento qui sotto.",
          "Non so rispondere a «" + s + "». Se è il nome di un servizio posso cercarlo; altrimenti scegli un argomento.",
          "Questa non rientra tra le cose che so fare. Posso cercare un servizio per nome o spiegarti la dashboard e i dati: scegli un argomento."
        ];
      },
      searchChip: function (s) { return "Cerca «" + s + "» tra i servizi"; }
    },
    en: {
      open: "Open UNYX",
      close: "Close UNYX",
      endChat: "End chat",
      topics: "Topics",
      placeholder: "Type here or pick a topic",
      send: "Send",
      greeting: "Hi, I’m UNYX, your personal assistant: I help you use the dashboard and find your services. How can I help you?",
      pickTopic: "Pick a topic or type the name of a service.",
      domainIntro: {
        find: "Find a service: type the name or pick a question.",
        use: "Use the dashboard: pick a question. I explain the steps, you carry them out.",
        data: "Data and information: pick a question."
      },
      restore: "Restore view",
      restoreHint: " You can restore the view with the dedicated button or by pressing “End chat”.",
      pageTag: function (p) { return "Page " + p; },
      foundCount: function (n) {
        return n === 1
          ? ["I found 1 match.", "Here is what I found: 1 match.", "One service matches."]
          : ["I found " + n + " matches.", "Here is what I found: " + n + " matches.", n + " services match."];
      },
      pendWhat: function (p) { return "switch to Page " + p + "."; },
      pendEffectPlain: "only the page shown changes. Your data is not modified.",
      confirmTag: "CONFIRM COMMAND",
      lblDo: "Requested action:",
      lblEffect: "Effect:",
      cancel: "Cancel",
      confirm: "Confirm",
      cancelled: function (p) { return "No change: you stay on Page " + p + "."; },
      switched: function (p) { return "You are now on Page " + p + "."; },
      switchFail: "I could not change page: use the ◀ ▶ arrows at the bottom.",
      samePage: function (p) { return "You are already on Page " + p + "."; },
      editBlock: "You are in edit mode: finish with LOCK first, then I will search the services.",
      cannotRead: "I cannot read the cards from here. Open the dashboard from http://127.0.0.1:8765/ to enable search. Answers about how things work are still available.",
      repeatNone: "I have not said anything to repeat yet: just ask me.",
      noneFound: ["I did not find any match.", "No service matches what you wrote.", "None of your services matches that."],
      notFound: function (s) {
        return [
          "I have no precise answer about “" + s + "”. I can look it up among your services, or pick a topic below.",
          "I can’t answer “" + s + "”. If it is the name of a service I can search for it; otherwise pick a topic.",
          "That is outside what I can do. I can search a service by name or explain the dashboard and your data: pick a topic."
        ];
      },
      searchChip: function (s) { return "Search “" + s + "” among services"; }
    }
  };

  var STOP = [
    "cerca", "trova", "servizio", "voglio", "apri", "dove", "the", "find",
    "search", "service", "open", "where", "show", "mostra", "vai", "per",
    "una", "uno", "con", "page", "pagina", "servizi", "miei", "mie", "tutti",
    "tutto", "quali", "quanti", "elenca", "elencami", "lista", "services",
    "all", "list", "which", "many"
  ];

  /* =========================================================
     STATE
  ========================================================= */

  var state = {
    open: false,
    typing: false,
    menu: "root",
    msgs: [],
    chips: null,
    pending: null,
    last: {},
    lastAnswer: null,
    saved: {},
    draft: null,
    editing: false,
    choice: null,
    suppressClick: false
  };

  var els = {};
  var timer = null;

  /* =========================================================
     HELPERS
  ========================================================= */

  function lang() {
    var code = "it";

    try {
      if (window.I18N && typeof window.I18N.getLanguage === "function") {
        code = window.I18N.getLanguage();
      }
    } catch (error) {
      code = "it";
    }

    return code === "it" ? "it" : "en";
  }

  function tx() {
    return TEXT[lang()];
  }

  function norm(value) {
    return String(value)
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .trim();
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (text !== undefined) {
      node.textContent = text;
    }

    return node;
  }

  function svgIcon(paths, size, stroke) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");

    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", String(stroke));
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths.forEach(function (d) {
      var path = document.createElementNS(ns, "path");

      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    return svg;
  }

  /* =========================================================
     READING THE DASHBOARD (read only)
  ========================================================= */

  function frameOf(page) {
    return document.getElementById("page-" + page);
  }

  function docOf(page) {
    var frame = frameOf(page);

    if (!frame) {
      return null;
    }

    try {
      var doc = frame.contentDocument;

      if (doc && doc.body && doc.querySelector) {
        return doc;
      }
    } catch (error) {
      return null;
    }

    return null;
  }

  function activePage() {
    var second = frameOf(2);

    return second && second.classList.contains("active") ? 2 : 1;
  }

  function isEditMode(page) {
    var doc = docOf(page);

    return !!(doc && doc.body.classList.contains("edit-mode"));
  }

  /* Visible cards of a page: [{ name, section, page, wrapper }] */
  function readServices(page) {
    var doc = docOf(page);
    var list = [];

    if (!doc) {
      return null;
    }

    var wrappers = doc.querySelectorAll(".service-wrapper");

    for (var i = 0; i < wrappers.length; i++) {
      var wrapper = wrappers[i];

      if (wrapper.classList.contains("service-hidden")) {
        continue;
      }

      var label = wrapper.querySelector("a.service > span");
      var name = label ? label.textContent.trim() : "";

      if (!name) {
        continue;
      }

      var heading = wrapper.closest("section.category");
      var title = heading ? heading.querySelector("h2") : null;

      var anchor = wrapper.querySelector("a.service");
      var icon = anchor ? anchor.querySelector("img") : null;

      list.push({
        name: name,
        section: title ? title.textContent.trim() : "",
        page: page,
        href: anchor ? anchor.href : "",
        icon: icon ? icon.src : ""
      });
    }

    return list;
  }

  function readAll() {
    var one = readServices(1);
    var two = readServices(2);

    if (one === null && two === null) {
      return null;
    }

    return (one || []).concat(two || []);
  }

  /* =========================================================
     RESULTS (drawn inside the chat; the cards are never touched)
  ========================================================= */

  function safeHref(value) {
    return /^https?:\/\//i.test(String(value || "")) ? String(value) : "";
  }

  function safeIcon(value) {
    return /^(https?:\/\/|data:image\/)/i.test(String(value || "")) ? String(value) : "";
  }

  /* picks one of several phrasings, never the same one twice in a row */
  function pickVariant(key, list) {
    if (typeof list === "string") {
      return list;
    }

    if (!list || !list.length) {
      return "";
    }

    var index = Math.floor(Math.random() * list.length);

    if (list.length > 1 && index === state.last[key]) {
      index = (index + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    }

    state.last[key] = index;

    return list[index];
  }

  function buildResultsCard(list) {
    var T = tx();
    var card = el("div", "unyx-results-card");

    list.forEach(function (service) {
      var href = safeHref(service.href);
      var row = el(href ? "a" : "div", "unyx-result");

      if (href) {
        row.href = href;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      }

      var icon = safeIcon(service.icon);

      if (icon) {
        var image = el("img", "unyx-result-icon");

        image.src = icon;
        image.alt = "";
        image.draggable = false;
        row.appendChild(image);
      } else {
        row.appendChild(el("span", "unyx-result-icon unyx-result-blank"));
      }

      var text = el("span", "unyx-result-text");

      text.appendChild(el("span", "unyx-result-name", service.name));

      if (service.section) {
        text.appendChild(el("span", "unyx-result-section", service.section));
      }

      row.appendChild(text);
      row.appendChild(el("span", "unyx-result-tag", T.pageTag(service.page)));
      card.appendChild(row);
    });

    return card;
  }

  function hasResults() {
    return state.msgs.some(function (message) {
      return !!message.results;
    });
  }

  /* removes the lists of results from the chat (the messages stay) */
  function clearResults() {
    if (!hasResults()) {
      return;
    }

    state.msgs.forEach(function (message) {
      message.results = null;
    });

    if (els.msgs) {
      render();
    }
  }

  /* while results are shown the dashboard behind is dimmed and cannot be used
     (inert: no mouse, touch or keyboard) */
  function syncView() {
    var on = hasResults();

    document.documentElement.classList.toggle("unyx-results-on", on);

    if (els.root) {
      els.root.classList.toggle("has-results", on);
    }

    [1, 2].forEach(function (page) {
      var frame = frameOf(page);

      if (frame) {
        frame.inert = on;
      }
    });
  }

  /* =========================================================
     UNDERSTANDING THE REQUEST
  ========================================================= */

  function kbEntries() {
    return (window.UNYX_KB && window.UNYX_KB.entries) || [];
  }

  function scoreEntries(t, code) {
    var best = null;
    var bestScore = 0;

    kbEntries().forEach(function (entry) {
      var keys = (entry.keys && entry.keys[code]) || [];
      var score = 0;

      keys.forEach(function (key) {
        /* "=ok": the whole message must be exactly this */
        if (key.charAt(0) === "=") {
          if (t.replace(/[.!?,;:\s]+$/g, "") === key.slice(1)) {
            score += key.length + 4;
          }

          return;
        }

        var at = t.indexOf(key);

        if (at < 0) {
          return;
        }

        /* short roots must start a word ("ok" is not "token") */
        if (key.length <= 4 && at > 0 && /[a-z0-9]/.test(t.charAt(at - 1))) {
          return;
        }

        score += key.length;
      });

      if (score > bestScore) {
        best = entry;
        bestScore = score;
      }
    });

    return { entry: best, score: bestScore };
  }

  /* the interface language first, then the other one */
  function bestEntry(text) {
    var t = norm(text);
    var code = lang();
    var first = scoreEntries(t, code);

    if (first.entry) {
      return first.entry;
    }

    return scoreEntries(t, code === "it" ? "en" : "it").entry;
  }

  /*
     Ranks the cards by how many words of the request they match
     (whole name = best); only the best-ranked cards are returned.
     "gaming 3" -> Gaming 3;  "gaming" -> every Gaming card.
  */
  function matchServices(text, services) {
    var t = norm(text);
    var tokens = t.split(/[^a-z0-9]+/).filter(function (word) {
      if (STOP.indexOf(word) >= 0) {
        return false;
      }

      return /^[0-9]+$/.test(word) ? true : word.length >= 3;
    });

    var best = 0;

    var scored = services.map(function (service) {
      var name = norm(service.name);
      var parts = name.split(/[^a-z0-9]+/).filter(Boolean);
      var score = t.indexOf(name) >= 0 ? 10 : 0;

      tokens.forEach(function (word) {
        var hit = parts.some(function (part) {
          /* short words must be a whole word ("com" is not "commerce") */
          return /^[0-9]+$/.test(word) || word.length < 4 ? part === word : part.indexOf(word) === 0;
        });

        if (hit) {
          score += 1;
        }
      });

      if (score > best) {
        best = score;
      }

      return { service: service, score: score };
    });

    if (best === 0) {
      return [];
    }

    return scored.filter(function (item) {
      return item.score === best;
    }).map(function (item) {
      return item.service;
    });
  }

  /* "cerca netflix", "apri amazon", "dov'è twitch": an explicit request to find a service */
  function searchIntent(text) {
    return /^(cerca|cercami|trova|trovami|apri|aprimi|mostra|mostrami|dov'e|dove trovo|dove si trova|voglio aprire|voglio andare su|portami su|vai su|search|find|open|show me|where is|take me to)\s+(.{2,})$/.test(norm(text));
  }

  /* "go to page 2" / "vai a pagina 2" */
  function pageIntent(text) {
    var t = norm(text);
    var verb = /(^|\s)(vai|apri|passa|passare|portami|andare|go|switch|open|take me)(\s|$)/.test(t);
    var match = /(pagina|page)\s*([12])/.exec(t);

    if (verb && match) {
      return parseInt(match[2], 10);
    }

    return 0;
  }

  function pendingForPage(page) {
    var T = tx();

    return {
      kind: "page",
      page: page,
      what: T.pendWhat(page),
      effect: T.pendEffectPlain
    };
  }

  function replyForFound(found) {
    var T = tx();

    /* edit mode on any page: no search and no page change from here */
    if (isEditMode(1) || isEditMode(2)) {
      return { text: T.editBlock };
    }

    var list = found.slice().sort(function (a, b) {
      return a.page - b.page;
    });

    return { text: pickVariant("found", T.foundCount(list.length)) + T.restoreHint, results: list };
  }

  function reply(text) {
    var T = tx();
    var code = lang();

    /* 1. explicit page change request */
    var target = pageIntent(text);

    if (target) {
      if (isEditMode(1) || isEditMode(2)) {
        return { text: T.editBlock };
      }

      if (target === activePage()) {
        return { text: T.samePage(target) };
      }

      return { text: T.pendWhat(target), pending: pendingForPage(target) };
    }

    var entry = bestEntry(text);
    var services = readAll();
    var found = services ? matchServices(text, services) : [];
    var wantsSearch = entry && entry.id === "search";

    /* 2. a service name: immediate search */
    if (found.length && (!entry || wantsSearch || entry.id === "hello")) {
      return replyForFound(found);
    }

    /* an explicit "find X" with nothing matching: say so, do not guess */
    if (!found.length && searchIntent(text) && (!entry || wantsSearch)) {
      return { text: services === null ? T.cannotRead : pickVariant("none", T.noneFound) };
    }

    /* "repeat", "explain better": the last answer again */
    if (entry && entry.id === "repeat") {
      if (!state.lastAnswer) {
        return { text: T.repeatNone };
      }

      return { text: pickVariant("repeat", entry.text[code]) + " " + state.lastAnswer, repeat: true };
    }

    /* 3. ready-made answer */
    if (entry && entry.id === "search") {
      var rest = norm(text).replace(/\b(cerc\w*|trova|ricerc\w*|search|find|look\w*|for|un|il|servizio|service|come|how|posso|si|fa|do|i|a)\b|\?/g, "").trim();

      if (rest.length > 2) {
        entry = null;
      }
    }

    if (entry) {
      return { text: pickVariant(entry.id, entry.text[code]) };
    }

    /* 4. nothing ready */
    var shown = text.trim().replace(/^(cerca|search)\s+/i, "");

    if (services === null) {
      return { text: T.cannotRead };
    }

    return {
      text: pickVariant("notfound", T.notFound(shown)),
      chips: [T.searchChip(shown.slice(0, 18)), T.topics]
    };
  }

  /* =========================================================
     CHAT FLOW
  ========================================================= */

  function domainOf(label) {
    var domains = (window.UNYX_KB && window.UNYX_KB.domains) || {};
    var found = "";

    Object.keys(domains).forEach(function (key) {
      if (domains[key].it === label || domains[key].en === label) {
        found = key;
      }
    });

    return found;
  }

  function push(from, text, results) {
    state.msgs.push({ from: from, text: text, results: results || null });
  }

  function ask(text) {
    var clean = String(text).trim();
    var T = tx();

    if (!clean || state.typing) {
      return;
    }

    var domain = domainOf(clean);

    if (domain) {
      push("user", clean);
      state.menu = domain;
      state.chips = null;
      state.pending = null;
      push("bot", T.domainIntro[domain]);
      render();
      return;
    }

    if (clean === TEXT.it.topics || clean === TEXT.en.topics) {
      push("user", clean);
      state.menu = "root";
      state.chips = null;
      state.pending = null;
      push("bot", T.pickTopic);
      render();
      return;
    }

    var chip = /^(?:Cerca|Search) [«“](.*)[»”] (?:tra i servizi|among services)$/.exec(clean);

    push("user", clean);
    state.pending = null;
    state.typing = true;
    els.input.value = "";
    render();

    clearTimeout(timer);

    timer = setTimeout(function () {
      var result;

      if (chip) {
        var services = readAll();
        var found = services ? matchServices(chip[1], services) : [];

        result = found.length
          ? replyForFound(found)
          : { text: services === null ? T.cannotRead : pickVariant("none", T.noneFound) };
      } else {
        result = reply(clean);
      }

      state.typing = false;

      /* only the newest list of results stays in the chat */
      if (result.results) {
        clearResults();
      }

      push("bot", result.text, result.results);

      if (!result.repeat && result.text !== T.cannotRead) {
        state.lastAnswer = result.text;
      }

      state.chips = result.chips || null;
      state.pending = result.pending || null;
      render();
    }, 450);
  }

  function cancelPending() {
    var T = tx();

    state.pending = null;
    push("bot", T.cancelled(activePage()));
    render();
  }

  function confirmPending() {
    var T = tx();
    var pending = state.pending;

    if (!pending) {
      return;
    }

    state.pending = null;

    var button = document.getElementById("page-button-" + pending.page);

    if (!button) {
      push("bot", T.switchFail);
      render();
      return;
    }

    /* the page change drops the results (and frees the dashboard) */
    clearResults();
    button.click();

    var tries = 0;

    var wait = setInterval(function () {
      tries++;

      if (activePage() === pending.page) {
        clearInterval(wait);
        push("bot", T.switched(pending.page));
        render();
        return;
      }

      if (tries > 50) {
        clearInterval(wait);
        push("bot", T.switchFail);
        render();
      }
    }, 120);
  }

  function resetChat() {
    clearTimeout(timer);
    clearResults();
    state.typing = false;
    state.menu = "root";
    state.chips = null;
    state.pending = null;
    state.msgs = [{ from: "bot", text: tx().greeting }];
    render();
  }

  /* "End chat": clears the conversation and the results and closes the panel;
     the next opening is a new chat */
  function endChat() {
    resetChat();
    setOpen(false);
  }

  /* closes the settings menu of the dashboard, like a click next to the gear */
  function closeSettings() {
    [1, 2].forEach(function (page) {
      var doc = docOf(page);
      var frame = frameOf(page);

      if (!doc || !frame || isEditMode(page)) {
        return;
      }

      var gear = doc.querySelector(".settings-button.menu-open");
      var win = frame.contentWindow;

      if (gear && win && typeof win.closeSettingsMenu === "function") {
        try {
          win.closeSettingsMenu();
        } catch (error) {
          /* nothing to do: the menu simply stays as it is */
        }
      }
    });
  }

  /* =========================================================
     BUTTON POSITION
     Page 1 keeps the original corner; page 2 is raised (see the CSS),
     where the section subtitles run along the bottom edge. In edit mode
     the button can be dragged: the new place is kept only when the end of
     the editing is confirmed. Only these two numbers per page are stored,
     in the browser, under one key.
  ========================================================= */

  var POS_KEY = "unyx.buttonPosition";

  function validPos(value) {
    return value && typeof value.right === "number" && typeof value.bottom === "number" &&
      isFinite(value.right) && isFinite(value.bottom) &&
      value.right >= 0 && value.bottom >= 0 && value.right < 20000 && value.bottom < 20000;
  }

  function loadPositions() {
    var result = {};

    try {
      var raw = JSON.parse(window.localStorage.getItem(POS_KEY) || "{}");

      [1, 2].forEach(function (page) {
        if (validPos(raw[page])) {
          result[page] = { right: raw[page].right, bottom: raw[page].bottom };
        }
      });
    } catch (error) {
      /* unreadable or unavailable storage: the default places are used */
    }

    return result;
  }

  function savePositions() {
    try {
      window.localStorage.setItem(POS_KEY, JSON.stringify(state.saved));
    } catch (error) {
      /* the place simply is not kept */
    }
  }

  function copyPositions(source) {
    var result = {};

    [1, 2].forEach(function (page) {
      if (source[page]) {
        result[page] = { right: source[page].right, bottom: source[page].bottom };
      }
    });

    return result;
  }

  function clampPos(position) {
    var size = (els.button && els.button.offsetWidth) || 50;

    return {
      right: Math.max(8, Math.min(window.innerWidth - size - 8, position.right)),
      bottom: Math.max(8, Math.min(window.innerHeight - size - 8, position.bottom))
    };
  }

  /* the panel opens above or below the button, inside the window */
  function layoutPanel() {
    if (!els.panel || !els.button) {
      return;
    }

    var box = els.button.getBoundingClientRect();
    var width = Math.min(340, window.innerWidth - 24);
    var above = box.top - 12 - 12;
    var below = window.innerHeight - box.bottom - 12 - 12;
    var up = above >= 320 || above >= below;
    var height = Math.max(180, Math.min(420, up ? above : below));
    var left = Math.max(12, Math.min(window.innerWidth - width - 12, box.right - width));

    els.panel.style.width = width + "px";
    els.panel.style.height = height + "px";
    els.panel.style.left = left + "px";
    els.panel.style.top = (up ? box.top - 12 - height : box.bottom + 12) + "px";
    els.panel.style.transformOrigin = (up ? "bottom" : "top") + " right";

    /* the restore button goes to the free side of the icon */
    els.root.classList.toggle("restore-right", box.left < 170);
  }

  function syncPosition() {
    if (!els.root) {
      return;
    }

    var page = activePage();
    var source = state.editing && state.draft ? state.draft : state.saved;
    var position = source[page] ? clampPos(source[page]) : null;

    els.root.classList.toggle("on-page-2", page === 2);
    els.root.style.right = position ? position.right + "px" : "";
    els.root.style.bottom = position ? position.bottom + "px" : "";
    layoutPanel();
  }

  /* edit mode starts / ends on either page */
  function onEditChange() {
    var editing = isEditMode(1) || isEditMode(2);

    if (editing === state.editing) {
      return;
    }

    state.editing = editing;
    els.button.classList.toggle("unyx-movable", editing);

    if (editing) {
      state.draft = copyPositions(state.saved);
      clearResults();
    } else {
      /* only the CONFIRM of the dashboard's own end-of-editing dialog keeps the place */
      var kept = state.choice && state.choice.kind === "accept" && Date.now() - state.choice.t < 4000;

      if (kept && state.draft) {
        state.saved = state.draft;
        savePositions();
      }

      state.draft = null;
      state.choice = null;
    }

    syncPosition();
  }

  function startDrag(event) {
    if (!state.editing || event.button !== 0) {
      return;
    }

    var box = els.button.getBoundingClientRect();

    state.drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      right: window.innerWidth - box.right,
      bottom: window.innerHeight - box.bottom,
      moved: false
    };

    try {
      els.button.setPointerCapture(event.pointerId);
    } catch (error) {
      /* the move events still reach the button */
    }
  }

  function moveDrag(event) {
    var drag = state.drag;

    if (!drag || event.pointerId !== drag.id) {
      return;
    }

    var dx = event.clientX - drag.x;
    var dy = event.clientY - drag.y;

    if (!drag.moved) {
      if (Math.sqrt(dx * dx + dy * dy) < 5) {
        return;
      }

      drag.moved = true;
      els.root.classList.add("dragging");

      if (state.open) {
        setOpen(false);
      }
    }

    if (!state.draft) {
      state.draft = copyPositions(state.saved);
    }

    state.draft[activePage()] = clampPos({ right: drag.right - dx, bottom: drag.bottom - dy });
    syncPosition();
  }

  function endDrag(event) {
    var drag = state.drag;

    if (!drag || event.pointerId !== drag.id) {
      return;
    }

    state.drag = null;
    els.root.classList.remove("dragging");

    try {
      els.button.releasePointerCapture(event.pointerId);
    } catch (error) {
      /* already released */
    }

    /* the click that follows a drag must not open the panel */
    if (drag.moved) {
      state.suppressClick = true;
      window.setTimeout(function () { state.suppressClick = false; }, 0);
    }
  }

  function setOpen(open) {
    state.open = open;
    els.root.classList.toggle("open", open);
    els.button.setAttribute("aria-expanded", String(open));
    els.button.setAttribute("aria-label", open ? tx().close : tx().open);

    if (open) {
      closeSettings();
      syncPosition();

      if (!state.msgs.length) {
        state.msgs = [{ from: "bot", text: tx().greeting }];
      }

      render();
      els.input.focus();
    } else {
      /* closing only hides the panel: the conversation and the results stay */
      state.pending = null;
      render();
    }
  }

  /* =========================================================
     RENDERING
  ========================================================= */

  function chipLabels() {
    var T = tx();
    var code = lang();

    if (state.chips && state.chips.length) {
      return state.chips;
    }

    var domains = (window.UNYX_KB && window.UNYX_KB.domains) || {};

    if (state.menu === "root") {
      return ["find", "use", "data"].map(function (key) {
        return domains[key][code];
      });
    }

    var labels = kbEntries().filter(function (entry) {
      return entry.domain === state.menu && entry.label && entry.label[code];
    }).map(function (entry) {
      return entry.label[code];
    });

    labels.push(T.topics);

    return labels;
  }

  /* keeps the newest message whole in view: at the bottom, or at its top
     when message, suggestions and card together are taller than the area */
  function scrollLatest() {
    var box = els.msgs;
    var bottom = box.scrollHeight - box.clientHeight;
    var anchor = box.querySelector(".unyx-anchor");
    var top = anchor ? anchor.offsetTop - 10 : bottom;

    box.scrollTop = Math.max(0, Math.min(bottom, top));
  }

  function render() {
    var T = tx();

    els.title.textContent = "UNYX";
    els.end.textContent = T.endChat;
    els.restore.textContent = T.restore;
    els.restore.setAttribute("aria-label", T.restore);
    els.input.placeholder = T.placeholder;
    els.input.setAttribute("aria-label", T.placeholder);
    els.send.setAttribute("aria-label", T.send);
    els.button.setAttribute("aria-label", state.open ? T.close : T.open);

    while (els.msgs.firstChild) {
      els.msgs.removeChild(els.msgs.firstChild);
    }

    state.msgs.forEach(function (message, index) {
      var node = el("div", "unyx-msg " + message.from, message.text);

      if (index === state.msgs.length - 1) {
        node.classList.add("unyx-anchor");
      }

      els.msgs.appendChild(node);

      if (message.results) {
        els.msgs.appendChild(buildResultsCard(message.results));
      }
    });

    if (state.typing) {
      var typing = el("div", "unyx-typing");

      typing.setAttribute("aria-hidden", "true");
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      els.msgs.appendChild(typing);
    }

    /* confirmation card or suggestions: part of the conversation */
    if (state.pending) {
      var card = el("div", "unyx-confirm");

      card.setAttribute("role", "group");
      card.appendChild(el("div", "unyx-confirm-tag", T.confirmTag));

      [[T.lblDo, state.pending.what], [T.lblEffect, state.pending.effect]].forEach(function (row) {
        var line = el("div");

        line.appendChild(el("b", "", row[0] + " "));
        line.appendChild(document.createTextNode(row[1]));
        card.appendChild(line);
      });

      var actions = el("div", "unyx-confirm-actions");
      var cancel = el("button", "unyx-btn-cancel", T.cancel);
      var ok = el("button", "unyx-btn-ok", T.confirm);

      cancel.type = "button";
      ok.type = "button";
      cancel.addEventListener("click", cancelPending);
      ok.addEventListener("click", confirmPending);
      actions.appendChild(cancel);
      actions.appendChild(ok);
      card.appendChild(actions);
      els.msgs.appendChild(card);
    } else if (!state.typing) {
      var chips = el("div", "unyx-chips");

      chipLabels().forEach(function (label) {
        var chip = el("button", "unyx-chip", label);

        chip.type = "button";
        chip.addEventListener("click", function () { ask(label); });
        chips.appendChild(chip);
      });

      els.msgs.appendChild(chips);
    }

    syncView();
    syncPosition();
    scrollLatest();

    /* once more after the layout (fonts, icons) has settled */
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(function () {
        if (els.msgs) {
          scrollLatest();
        }
      });
    }
  }

  /* =========================================================
     BUILD
  ========================================================= */

  function build() {
    var root = el("div");

    root.id = "unyx-root";

    var panel = el("div");

    panel.id = "unyx-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "UNYX");

    var head = el("div", "unyx-head");

    head.appendChild(el("div", "unyx-led"));

    var title = el("div", "unyx-title", "UNYX");

    head.appendChild(title);

    /* red button floating above the input row (only the button, no band):
       ends the chat and closes the panel */
    var endRow = el("div", "unyx-end-row");
    var end = el("button", "unyx-end");

    end.type = "button";
    endRow.appendChild(end);

    var msgs = el("div", "unyx-msgs");

    msgs.setAttribute("aria-live", "polite");

    var form = el("form", "unyx-form");
    var input = el("input", "unyx-input");

    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.maxLength = 200;

    var send = el("button", "unyx-send");

    send.type = "submit";
    send.appendChild(svgIcon(["M5 12h14", "M13 6l6 6-6 6"], 18, 2.2));
    form.appendChild(input);
    form.appendChild(send);

    panel.appendChild(head);
    panel.appendChild(msgs);
    panel.appendChild(endRow);
    panel.appendChild(form);

    var button = el("button");

    button.id = "unyx-button";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");

    var image = el("img");

    image.src = BASE + "unyx.png";
    image.alt = "";
    image.draggable = false;

    button.appendChild(image);

    var restore = el("button", "unyx-restore");

    restore.id = "unyx-restore";
    restore.type = "button";

    var backdrop = el("div");

    backdrop.id = "unyx-backdrop";

    root.appendChild(panel);
    root.appendChild(restore);
    root.appendChild(button);
    document.body.appendChild(backdrop);
    document.body.appendChild(root);

    els = {
      root: root, panel: panel, title: title, end: end, msgs: msgs,
      form: form, input: input, send: send, button: button,
      restore: restore, backdrop: backdrop
    };

    button.addEventListener("click", function () {
      if (state.suppressClick) {
        return;
      }

      setOpen(!state.open);
    });
    button.addEventListener("pointerdown", startDrag);
    button.addEventListener("pointermove", moveDrag);
    button.addEventListener("pointerup", endDrag);
    button.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", syncPosition);
    end.addEventListener("click", endChat);
    restore.addEventListener("click", clearResults);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      ask(input.value);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.open) {
        setOpen(false);
        button.focus();
      }
    });

    state.msgs = [{ from: "bot", text: tx().greeting }];
    render();

    if (window.I18N && typeof window.I18N.onChange === "function") {
      window.I18N.onChange(function () {
        /* greeting follows the language only while nothing else was said */
        if (state.msgs.length === 1 && state.msgs[0].from === "bot") {
          state.msgs = [{ from: "bot", text: tx().greeting }];
        }

        state.chips = null;
        render();
      });
    }
  }

  /* =========================================================
     CLICK OUTSIDE (same behaviour as the settings panel)
  ========================================================= */

  /* distance around the panel and the button that counts as "nearby" */
  var OUTSIDE_MARGIN = 150;

  var IGNORED = ".service, .custom-scrollbar, .visibility-toggle, .confirm-overlay, .confirm-dialog";

  function outsideClick(event, frame) {
    if (event.isTrusted === false) {
      return;
    }

    var target = event.target;

    /* clicks on the assistant itself are handled by its own controls */
    if (target && target.closest && target.closest("#unyx-root")) {
      return;
    }

    var editing = isEditMode(1) || isEditMode(2);
    var ignored = !!(target && target.closest && target.closest(IGNORED));

    if (state.open && !editing && !ignored) {
      var offsetX = 0;
      var offsetY = 0;

      if (frame) {
        var box = frame.getBoundingClientRect();

        offsetX = box.left;
        offsetY = box.top;
      }

      var x = event.clientX + offsetX;
      var y = event.clientY + offsetY;

      var a = els.panel.getBoundingClientRect();
      var b = els.button.getBoundingClientRect();

      var left = Math.min(a.left, b.left) - OUTSIDE_MARGIN;
      var right = Math.max(a.right, b.right) + OUTSIDE_MARGIN;
      var top = Math.min(a.top, b.top) - OUTSIDE_MARGIN;
      var bottom = Math.max(a.bottom, b.bottom) + OUTSIDE_MARGIN;

      if (x >= left && x <= right && y >= top && y <= bottom) {
        setOpen(false);
        return;
      }
    }
  }

  function bindFrame(page) {
    var frame = frameOf(page);
    var doc = docOf(page);

    if (!frame || !doc || doc.__unyxBound) {
      return;
    }

    doc.__unyxBound = true;
    doc.addEventListener("click", function (event) { outsideClick(event, frame); }, true);

    /* edit mode: results are dropped, the button becomes movable */
    new MutationObserver(onEditChange).observe(doc.body, { attributes: true, attributeFilter: ["class"] });

    /* how the end of the editing was answered (the dashboard's own dialog) */
    doc.addEventListener("click", function (event) {
      var target = event.target;

      if (!target || !target.closest) {
        return;
      }

      if (target.closest("#confirm-accept")) {
        state.choice = { kind: "accept", t: Date.now() };
      } else if (target.closest("#confirm-cancel")) {
        state.choice = { kind: "cancel", t: Date.now() };
      }
    }, true);
  }

  function watch() {
    document.addEventListener("click", function (event) { outsideClick(event, null); }, true);

    /* a page change (by the assistant or by anything else) drops the results */
    var shown = activePage();
    var pages = document.getElementById("page-2");

    if (pages) {
      new MutationObserver(function () {
        var now = activePage();

        if (now !== shown) {
          shown = now;
          syncPosition();
          clearResults();
        }
      }).observe(pages, { attributes: true, attributeFilter: ["class"] });
    }

    [1, 2].forEach(function (page) {
      var frame = frameOf(page);

      if (!frame) {
        return;
      }

      frame.addEventListener("load", function () { bindFrame(page); });
      bindFrame(page);
    });
  }

  /* =========================================================
     START
  ========================================================= */

  function start() {
    state.saved = loadPositions();
    build();
    watch();
    syncPosition();
    onEditChange();
  }

  function loadAssets() {
    var link = document.createElement("link");

    link.rel = "stylesheet";
    link.href = BASE + "chatbot.css";
    document.head.appendChild(link);

    var script = document.createElement("script");

    script.src = BASE + "knowledge.js";
    script.onload = start;
    script.onerror = function () { window.__unyxLoaded = false; };
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAssets);
  } else {
    loadAssets();
  }
})();
