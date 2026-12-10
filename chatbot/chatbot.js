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
  - Only two actions on the page:
      1. filter the cards of the current page (temporary, immediate;
         undone by closing the chat or "New chat");
      2. change page, ONLY after the user confirms on a card that says
         what will happen, its effect and how to undo it.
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
      newChat: "Nuova chat",
      topics: "Argomenti",
      placeholder: "Scrivi qui o scegli un argomento",
      send: "Invia",
      greeting: "Ciao, sono UNYX. Scrivi il nome di un servizio e lo trovo subito, oppure scegli un argomento.",
      pickTopic: "Scegli un argomento oppure scrivi il nome di un servizio.",
      domainIntro: {
        find: "Trovare un servizio: scrivi il nome oppure scegli una domanda.",
        use: "Usare la dashboard: scegli una domanda. Ti spiego i passaggi, li esegui tu.",
        data: "Dati e informazioni: scegli una domanda."
      },
      found1: function (n) { return "Trovato: «" + n + "». Ho filtrato le schede."; },
      foundN: function (c, names) { return "Ho trovato " + c + " servizi: " + names + ". Ho filtrato le schede."; },
      otherPage: function (names) { return " Nell’altra pagina: " + names + "."; },
      undoHint: " Per tornare alla vista completa chiudi la chat o premi «Nuova chat».",
      inOtherPage: function (n, p) { return "«" + n + "» è nella Pagina " + p + "."; },
      pendWhat: function (p, n) { return "passare alla Pagina " + p + (n ? " e filtrare le schede per «" + n + "»." : "."); },
      pendEffectFilter: "cambia solo la pagina mostrata e la ricerca. I tuoi dati non cambiano.",
      pendEffectPlain: "cambia solo la pagina mostrata. I tuoi dati non cambiano.",
      pendUndo: function (p) { return "usa le frecce ◀ ▶ in basso per tornare alla Pagina " + p + ", e «Nuova chat» per togliere il filtro."; },
      pendUndoPlain: function (p) { return "usa le frecce ◀ ▶ in basso per tornare alla Pagina " + p + "."; },
      confirmTag: "CONFERMA AZIONE",
      lblDo: "Sto per:",
      lblEffect: "Effetto:",
      lblUndo: "Per annullare:",
      cancel: "Annulla",
      confirm: "Conferma",
      cancelled: function (p) { return "Nessuna modifica: resti nella Pagina " + p + "."; },
      switched: function (p) { return "Ora sei nella Pagina " + p + "."; },
      switchedFiltered: function (p) { return "Ora sei nella Pagina " + p + " e ho filtrato le schede."; },
      switchFail: "Non sono riuscito a cambiare pagina: usa le frecce ◀ ▶ in basso.",
      samePage: function (p) { return "Sei già nella Pagina " + p + "."; },
      editBlock: "Sei in modalità modifica: concludi prima con FISSA, poi cerco i servizi.",
      cannotRead: "Non riesco a leggere le schede da qui. Apri la dashboard da http://127.0.0.1:8765/ per attivare la ricerca. Le risposte sul funzionamento restano disponibili.",
      noneFound: "Non trovo schede visibili con questo nome.",
      notFound: function (s) { return "Non è previsto: non ho una risposta pronta per «" + s + "». Posso cercarlo tra i servizi, oppure scegli un argomento."; },
      searchChip: function (s) { return "Cerca «" + s + "» tra i servizi"; },
      filteredFor: function (s) { return "Filtro le schede per «" + s + "»."; }
    },
    en: {
      open: "Open UNYX",
      close: "Close UNYX",
      newChat: "New chat",
      topics: "Topics",
      placeholder: "Type here or pick a topic",
      send: "Send",
      greeting: "Hi, I’m UNYX. Type the name of a service and I’ll find it right away, or pick a topic.",
      pickTopic: "Pick a topic or type the name of a service.",
      domainIntro: {
        find: "Find a service: type the name or pick a question.",
        use: "Use the dashboard: pick a question. I explain the steps, you carry them out.",
        data: "Data and information: pick a question."
      },
      found1: function (n) { return "Found: “" + n + "”. I filtered the cards."; },
      foundN: function (c, names) { return "I found " + c + " services: " + names + ". I filtered the cards."; },
      otherPage: function (names) { return " On the other page: " + names + "."; },
      undoHint: " To go back to the full view, close the chat or press “New chat”.",
      inOtherPage: function (n, p) { return "“" + n + "” is on Page " + p + "."; },
      pendWhat: function (p, n) { return "switch to Page " + p + (n ? " and filter the cards for “" + n + "”." : "."); },
      pendEffectFilter: "only the page shown and the search change. Your data does not change.",
      pendEffectPlain: "only the page shown changes. Your data does not change.",
      pendUndo: function (p) { return "use the ◀ ▶ arrows at the bottom to go back to Page " + p + ", and “New chat” to remove the filter."; },
      pendUndoPlain: function (p) { return "use the ◀ ▶ arrows at the bottom to go back to Page " + p + "."; },
      confirmTag: "CONFIRM ACTION",
      lblDo: "I am about to:",
      lblEffect: "Effect:",
      lblUndo: "To undo:",
      cancel: "Cancel",
      confirm: "Confirm",
      cancelled: function (p) { return "No change: you stay on Page " + p + "."; },
      switched: function (p) { return "You are now on Page " + p + "."; },
      switchedFiltered: function (p) { return "You are now on Page " + p + " and I filtered the cards."; },
      switchFail: "I could not change page: use the ◀ ▶ arrows at the bottom.",
      samePage: function (p) { return "You are already on Page " + p + "."; },
      editBlock: "You are in edit mode: finish with LOCK first, then I will search the services.",
      cannotRead: "I cannot read the cards from here. Open the dashboard from http://127.0.0.1:8765/ to enable search. Answers about how things work are still available.",
      noneFound: "I cannot find visible cards with that name.",
      notFound: function (s) { return "Not covered: I have no ready answer for “" + s + "”. I can look it up among the services, or pick a topic."; },
      searchChip: function (s) { return "Search “" + s + "” among services"; },
      filteredFor: function (s) { return "Filtering the cards for “" + s + "”."; }
    }
  };

  var STOP = [
    "cerca", "trova", "servizio", "voglio", "apri", "dove", "the", "find",
    "search", "service", "open", "where", "show", "mostra", "vai", "per",
    "una", "uno", "con", "page", "pagina"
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
    after: null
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

      list.push({
        name: name,
        section: title ? title.textContent.trim() : "",
        page: page,
        wrapper: wrapper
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
     FILTER (temporary attribute only, never the saved state)
  ========================================================= */

  function ensureFilterStyle(doc) {
    if (doc.getElementById("unyx-filter-style")) {
      return;
    }

    var style = doc.createElement("style");

    style.id = "unyx-filter-style";
    style.textContent = ".service-wrapper[data-unyx-hide]{display:none !important;}";
    doc.head.appendChild(style);
  }

  function applyFilter(page, keep) {
    var doc = docOf(page);

    if (!doc) {
      return;
    }

    ensureFilterStyle(doc);

    var wrappers = doc.querySelectorAll(".service-wrapper");

    for (var i = 0; i < wrappers.length; i++) {
      if (keep.indexOf(wrappers[i]) >= 0) {
        wrappers[i].removeAttribute("data-unyx-hide");
      } else {
        wrappers[i].setAttribute("data-unyx-hide", "1");
      }
    }
  }

  function clearFilter() {
    [1, 2].forEach(function (page) {
      var doc = docOf(page);

      if (!doc) {
        return;
      }

      var marked = doc.querySelectorAll("[data-unyx-hide]");

      for (var i = 0; i < marked.length; i++) {
        marked[i].removeAttribute("data-unyx-hide");
      }

      var style = doc.getElementById("unyx-filter-style");

      if (style) {
        style.remove();
      }
    });
  }

  /* =========================================================
     UNDERSTANDING THE REQUEST
  ========================================================= */

  function kbEntries() {
    return (window.UNYX_KB && window.UNYX_KB.entries) || [];
  }

  function bestEntry(text) {
    var t = norm(text);
    var code = lang();
    var best = null;
    var bestScore = 0;

    kbEntries().forEach(function (entry) {
      var keys = (entry.keys && entry.keys[code]) || [];
      var score = 0;

      keys.forEach(function (key) {
        if (t.indexOf(key) >= 0) {
          score += key.length;
        }
      });

      if (score > bestScore) {
        best = entry;
        bestScore = score;
      }
    });

    return best;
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
          return /^[0-9]+$/.test(word) ? part === word : part.indexOf(word) === 0;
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

  function pendingForPage(page, names) {
    var T = tx();
    var from = activePage();

    return {
      kind: "page",
      page: page,
      names: names || [],
      what: T.pendWhat(page, names && names.length ? names[0] : ""),
      effect: names && names.length ? T.pendEffectFilter : T.pendEffectPlain,
      undo: names && names.length ? T.pendUndo(from) : T.pendUndoPlain(from)
    };
  }

  function replyForFound(found, shown) {
    var T = tx();
    var page = activePage();
    var here = found.filter(function (f) { return f.page === page; });
    var other = found.filter(function (f) { return f.page !== page; });

    if (here.length) {
      if (isEditMode(page)) {
        return { text: T.editBlock };
      }

      var names = here.map(function (f) { return f.name; }).join(", ");
      var message = here.length === 1 ? T.found1(here[0].name) : T.foundN(here.length, names);

      if (other.length) {
        message += T.otherPage(other.map(function (f) { return f.name; }).join(", "));
      }

      return {
        text: message + T.undoHint,
        keep: here.map(function (f) { return f.wrapper; }),
        keepPage: page
      };
    }

    return {
      text: T.inOtherPage(other[0].name, other[0].page),
      pending: pendingForPage(other[0].page, other.filter(function (f) {
        return f.page === other[0].page;
      }).map(function (f) { return f.name; }))
    };
  }

  function reply(text) {
    var T = tx();
    var code = lang();

    /* 1. explicit page change request */
    var target = pageIntent(text);

    if (target) {
      if (target === activePage()) {
        return { text: T.samePage(target) };
      }

      return { text: T.pendWhat(target, ""), pending: pendingForPage(target, []) };
    }

    var entry = bestEntry(text);
    var services = readAll();
    var found = services ? matchServices(text, services) : [];
    var wantsSearch = entry && entry.id === "search";

    /* 2. a service name: immediate search */
    if (found.length && (!entry || wantsSearch || entry.id === "hello")) {
      return replyForFound(found, text);
    }

    /* 3. ready-made answer */
    if (entry && entry.id === "search") {
      var rest = norm(text).replace(/\b(cerc\w*|trova|ricerc\w*|search|find|look\w*|for|un|il|servizio|service|come|how|posso|si|fa|do|i|a)\b|\?/g, "").trim();

      if (rest.length > 2) {
        entry = null;
      }
    }

    if (entry) {
      return { text: entry.text[code] };
    }

    /* 4. nothing ready */
    var shown = text.trim().replace(/^(cerca|search)\s+/i, "");

    if (services === null) {
      return { text: T.cannotRead };
    }

    return {
      text: T.notFound(shown),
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

  function push(from, text) {
    state.msgs.push({ from: from, text: text });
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
          ? replyForFound(found, chip[1])
          : { text: services === null ? T.cannotRead : T.noneFound };
      } else {
        result = reply(clean);
      }

      state.typing = false;
      push("bot", result.text);
      state.chips = result.chips || null;
      state.pending = result.pending || null;

      if (result.keep) {
        clearFilter();
        applyFilter(result.keepPage, result.keep);
      }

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

    clearFilter();
    state.after = { page: pending.page, names: pending.names };
    button.click();

    var tries = 0;

    var wait = setInterval(function () {
      tries++;

      if (activePage() === pending.page) {
        clearInterval(wait);

        setTimeout(function () {
          var after = state.after;

          state.after = null;

          var filtered = false;

          if (after && after.names.length) {
            var list = readServices(after.page) || [];
            var keep = list.filter(function (service) {
              return after.names.indexOf(service.name) >= 0;
            }).map(function (service) { return service.wrapper; });

            if (keep.length && !isEditMode(after.page)) {
              applyFilter(after.page, keep);
              filtered = true;
            }
          }

          push("bot", filtered ? T.switchedFiltered(pending.page) : T.switched(pending.page));
          render();
        }, 250);

        return;
      }

      if (tries > 50) {
        clearInterval(wait);
        state.after = null;
        push("bot", T.switchFail);
        render();
      }
    }, 120);
  }

  function resetChat() {
    clearTimeout(timer);
    clearFilter();
    state.typing = false;
    state.menu = "root";
    state.chips = null;
    state.pending = null;
    state.after = null;
    state.msgs = [{ from: "bot", text: tx().greeting }];
    render();
  }

  function setOpen(open) {
    state.open = open;
    els.root.classList.toggle("open", open);
    els.button.setAttribute("aria-expanded", String(open));
    els.button.setAttribute("aria-label", open ? tx().close : tx().open);

    if (open) {
      if (!state.msgs.length) {
        state.msgs = [{ from: "bot", text: tx().greeting }];
      }

      render();
      els.input.focus();
    } else {
      clearFilter();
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

  function render() {
    var T = tx();

    els.title.textContent = "UNYX";
    els.reset.textContent = T.newChat;
    els.input.placeholder = T.placeholder;
    els.input.setAttribute("aria-label", T.placeholder);
    els.send.setAttribute("aria-label", T.send);
    els.button.setAttribute("aria-label", state.open ? T.close : T.open);

    /* messages */
    while (els.msgs.firstChild) {
      els.msgs.removeChild(els.msgs.firstChild);
    }

    state.msgs.forEach(function (message) {
      els.msgs.appendChild(el("div", "unyx-msg " + message.from, message.text));
    });

    if (state.typing) {
      var typing = el("div", "unyx-typing");

      typing.setAttribute("aria-hidden", "true");
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      els.msgs.appendChild(typing);
    }

    els.msgs.scrollTop = els.msgs.scrollHeight;

    /* confirmation card or suggestions */
    while (els.dock.firstChild) {
      els.dock.removeChild(els.dock.firstChild);
    }

    if (state.pending) {
      var card = el("div", "unyx-confirm");

      card.setAttribute("role", "group");
      card.appendChild(el("div", "unyx-confirm-tag", T.confirmTag));

      [[T.lblDo, state.pending.what], [T.lblEffect, state.pending.effect], [T.lblUndo, state.pending.undo]].forEach(function (row) {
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
      els.dock.appendChild(card);
    } else if (!state.typing) {
      var chips = el("div", "unyx-chips");

      chipLabels().forEach(function (label) {
        var chip = el("button", "unyx-chip", label);

        chip.type = "button";
        chip.addEventListener("click", function () { ask(label); });
        chips.appendChild(chip);
      });

      els.dock.appendChild(chips);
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
    var reset = el("button", "unyx-reset");

    reset.type = "button";
    head.appendChild(title);
    head.appendChild(reset);

    var msgs = el("div", "unyx-msgs");

    msgs.setAttribute("aria-live", "polite");

    var dock = el("div", "unyx-dock");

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
    panel.appendChild(dock);
    panel.appendChild(form);

    var button = el("button");

    button.id = "unyx-button";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");

    var image = el("img");

    image.src = BASE + "unyx.png";
    image.alt = "";
    image.draggable = false;

    var close = el("span", "unyx-x");

    close.appendChild(svgIcon(["M6 6l12 12", "M18 6L6 18"], 22, 2));
    button.appendChild(image);
    button.appendChild(close);

    root.appendChild(panel);
    root.appendChild(button);
    document.body.appendChild(root);

    els = {
      root: root, panel: panel, title: title, reset: reset, msgs: msgs,
      dock: dock, form: form, input: input, send: send, button: button
    };

    button.addEventListener("click", function () { setOpen(!state.open); });
    reset.addEventListener("click", resetChat);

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
     KEEP THE FILTER HONEST
  ========================================================= */

  function watch() {
    /* the filter never survives a page change or the start of edit mode */
    [1, 2].forEach(function (page) {
      var frame = frameOf(page);

      if (!frame) {
        return;
      }

      new MutationObserver(function () {
        if (!state.after) {
          clearFilter();
        }
      }).observe(frame, { attributes: true, attributeFilter: ["class"] });

      function watchBody() {
        var doc = docOf(page);

        if (!doc) {
          return;
        }

        new MutationObserver(function () {
          if (doc.body.classList.contains("edit-mode")) {
            clearFilter();
          }
        }).observe(doc.body, { attributes: true, attributeFilter: ["class"] });
      }

      frame.addEventListener("load", watchBody);
      watchBody();
    });
  }

  /* =========================================================
     START
  ========================================================= */

  function start() {
    build();
    watch();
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
