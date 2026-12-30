/*
============================================================
  SERVICE WEBPAGE - ASTREON (assistant)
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

  if (window.__astreonLoaded) {
    return;
  }

  window.__astreonLoaded = true;

  var current = document.currentScript;

  var BASE = current && current.src
    ? current.src.replace(/[^\/]*$/, "")
    : "chatbot/";

  /* =========================================================
     TEXTS (interface of the assistant)
  ========================================================= */

  var TEXT = {
    it: {
      open: "Apri ASTREON",
      close: "Chiudi ASTREON",
      endChat: "Termina chat",
      topics: "Argomenti",
      placeholder: "Scrivi qui o scegli un argomento",
      send: "Invia",
      greeting: "Ciao, sono ASTREON, il tuo assistente personale. Come posso aiutarti? 👋",
      pickTopic: "Scegli un argomento oppure scrivi il nome di un servizio.",
      domainIntro: {
        find: "Funzionamento: scegli cosa vuoi sapere su ciò che posso fare e su come usarmi.",
        use: "Usare la dashboard: scegli una domanda. Ti spiego i passaggi, li esegui tu.",
        data: "Dati e informazioni: scegli una domanda."
      },
      more: "Altro ›",
      switchedList: function (p) {
        return [
          "Ora sei nella Pagina " + p + ".",
          "Pagina cambiata: sei nella Pagina " + p + ".",
          "Eccoci nella Pagina " + p + ".",
          "Hai cambiato pagina: questa è la Pagina " + p + "."
        ];
      },
      pageAskNoNum: function (other) {
        return [
          "Quale pagina ti serve? Se vuoi posso portarti alla Pagina " + other + ".",
          "Dimmi cosa vuoi fare con le pagine: posso portarti alla Pagina " + other + " o spiegarti come si cambia.",
          "Le pagine sono due: vuoi andare alla Pagina " + other + " o sapere come funzionano?"
        ];
      },
      toggleName: { nerd: "«STATISTICHE PER NERD»", chatbot: "«CHATBOT»" },
      toggleChip: function (target, action) {
        var name = target === "nerd" ? "Nerd Stats" : "chatbot";

        return (action === "on" ? "Attiva " : "Disattiva ") + name;
      },
      toggleExplain: { nerd: "Cos’è Nerd Stats?", chatbot: "Cosa puoi fare?" },
      toggleAsk: function (target, on) {
        if (target === "nerd") {
          return on
            ? ["Le statistiche per nerd sono accese. Vuoi spegnerle?", "Nerd Stats è attivo in questo momento: posso disattivarlo, oppure ti spiego a cosa serve.", "Ora le statistiche sono visibili. Le spengo, se vuoi."]
            : ["Le statistiche per nerd sono spente. Vuoi accenderle?", "Nerd Stats non è attivo: posso accenderlo, oppure ti spiego a cosa serve.", "Al momento le statistiche non si vedono. Le accendo, se vuoi."];
        }

        return ["Sono attivo. Posso spegnermi, se vuoi: scegli qui sotto.", "Vuoi disattivare il chatbot? Per riaccendermi dovrai usare «IMPOSTAZIONI» > «OPZIONI» > «CHATBOT».", "Posso spegnere il chatbot per te. Dimmi se è quello che vuoi."];
      },
      toggleAlready: function (target, on) {
        var name = target === "nerd" ? "le statistiche per nerd" : "il chatbot";

        return on
          ? ["Veramente " + name + (target === "nerd" ? " sono" : " è") + " già " + (target === "nerd" ? "accese." : "attivo."), "Non serve: " + name + (target === "nerd" ? " sono" : " è") + " già " + (target === "nerd" ? "accese." : "attivo.")]
          : ["Veramente " + name + (target === "nerd" ? " sono" : " è") + " già " + (target === "nerd" ? "spente." : "spento."), "Non serve: " + name + (target === "nerd" ? " sono" : " è") + " già " + (target === "nerd" ? "spente." : "spento.")];
      },
      toggleWhat: function (target, action) {
        if (target === "chatbot") {
          return "spegnere il chatbot. Per riaccendermi: «IMPOSTAZIONI» > «OPZIONI» > «CHATBOT».";
        }

        return (action === "on" ? "accendere" : "spegnere") + " le «STATISTICHE PER NERD».";
      },
      toggleEffect: "cambia solo questa impostazione. Servizi e dati non vengono modificati.",
      toggleDone: function (target, action) {
        if (target === "chatbot") {
          return ["Fatto, mi spengo. Mi riaccendi da «IMPOSTAZIONI» > «OPZIONI» > «CHATBOT». A presto!", "Chatbot spento. Per riavermi usa «IMPOSTAZIONI» > «OPZIONI» > «CHATBOT».", "Va bene, esco di scena. Mi trovi di nuovo in «IMPOSTAZIONI» > «OPZIONI» > «CHATBOT»."];
        }

        return action === "on"
          ? ["Fatto: le statistiche per nerd sono accese.", "Statistiche accese. Le vedi sulla pagina.", "Ok, ora le statistiche per nerd sono attive."]
          : ["Fatto: le statistiche per nerd sono spente.", "Statistiche spente.", "Ok, ho disattivato le statistiche per nerd."];
      },
      toggleFail: "Non sono riuscito a cambiare questa impostazione: usala da «IMPOSTAZIONI» > «OPZIONI».",
      goPage: function (p) { return "Vai a Pagina " + p; },
      goPageChip: function (p) { return "Vai alla Pagina " + p; },
      howPageChip: "Come cambio pagina?",
      pageAsk: function (p) {
        return [
          "Cosa vuoi fare con la Pagina " + p + "?",
          "Vuoi andare alla Pagina " + p + " o capire come si cambia pagina?",
          "Dimmi cosa ti serve sulla Pagina " + p + ": posso portarti lì o spiegarti come funziona."
        ];
      },
      pageTag: function (p) { return "Pagina " + p; },
      foundCount: function (n) {
        return n === 1
          ? ["Ho trovato 1 corrispondenza.", "Ecco cosa ho trovato: 1 corrispondenza.", "C’è un servizio che corrisponde."]
          : ["Ho trovato " + n + " corrispondenze.", "Ecco cosa ho trovato: " + n + " corrispondenze.", "Ci sono " + n + " servizi che corrispondono."];
      },
      typoFound: function (typed, names) {
        var shown = names.slice(0, 3).map(function (n) { return "«" + n + "»"; }).join(", ") + (names.length > 3 ? "…" : "");

        return [
          "Hai scritto «" + typed + "»: forse intendevi " + shown + ". Ecco cosa ho trovato.",
          "«" + typed + "» non corrisponde a nulla così com’è, ma ci assomiglia: " + shown + ". Guarda qui sotto.",
          "C’è un piccolo errore di battitura in «" + typed + "»; ho cercato " + shown + " e questo è il risultato.",
          "Penso tu intenda " + shown + " (hai scritto «" + typed + "»). Ecco le corrispondenze."
        ];
      },
      pendWhat: function (p) { return "passare alla Pagina " + p + "."; },
      pendEffectPlain: "cambia solo la pagina mostrata. I tuoi dati non vengono modificati.",
      confirmTag: "CONFERMA COMANDO",
      lblDo: "Azione richiesta:",
      lblEffect: "Effetto:",
      cancel: "Annulla",
      confirm: "Conferma",
      cancelled: function (p) { return "Nessuna modifica: resti nella Pagina " + p + "."; },
      switchFail: "Non sono riuscito a cambiare pagina: usa le frecce ◀ ▶ in basso.",
      samePage: function (p) { return "Sei già nella Pagina " + p + "."; },
      editBlock: "Sei in modalità modifica: concludi prima con «FISSA», poi cerco i servizi.",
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
      searchChip: function (s) { return "Cerca «" + s + "» tra i servizi"; },
      sentenceTypo: function (pairs) {
        var a = pairs.slice(0, 2).map(function (p) { return "«" + p[0] + "» → «" + p[1] + "»"; }).join(", ");

        return [
          "Ho letto " + a + ".",
          "C’è un piccolo errore di battitura (" + a + "): ho capito lo stesso.",
          "Hai scritto " + a + "; credo intendessi questo.",
          "Correggo al volo: " + a + "."
        ];
      }
    },
    en: {
      open: "Open ASTREON",
      close: "Close ASTREON",
      endChat: "End chat",
      topics: "Topics",
      placeholder: "Type here or pick a topic",
      send: "Send",
      greeting: "Hi, I’m ASTREON, your personal assistant. How can I help you? 👋",
      pickTopic: "Pick a topic or type the name of a service.",
      domainIntro: {
        find: "How it works: pick what you want to know about what I can do and how to use me.",
        use: "Use the dashboard: pick a question. I explain the steps, you carry them out.",
        data: "Data and information: pick a question."
      },
      more: "More ›",
      switchedList: function (p) {
        return [
          "You are now on Page " + p + ".",
          "Page changed: you are on Page " + p + ".",
          "Here we are on Page " + p + ".",
          "You changed page: this is Page " + p + "."
        ];
      },
      pageAskNoNum: function (other) {
        return [
          "Which page do you need? I can take you to Page " + other + " if you like.",
          "Tell me what you want to do with the pages: I can take you to Page " + other + " or explain how to change.",
          "There are two pages: do you want to go to Page " + other + " or know how they work?"
        ];
      },
      toggleName: { nerd: "“NERD STATS”", chatbot: "“CHATBOT”" },
      toggleChip: function (target, action) {
        var name = target === "nerd" ? "Nerd Stats" : "chatbot";

        return (action === "on" ? "Turn on " : "Turn off ") + name;
      },
      toggleExplain: { nerd: "What is Nerd Stats?", chatbot: "What can you do?" },
      toggleAsk: function (target, on) {
        if (target === "nerd") {
          return on
            ? ["Nerd Stats is on. Do you want to turn it off?", "Nerd Stats is active right now: I can turn it off, or explain what it is for.", "The stats are visible at the moment. I can switch them off if you like."]
            : ["Nerd Stats is off. Do you want to turn it on?", "Nerd Stats is not active: I can turn it on, or explain what it is for.", "The stats are not shown at the moment. I can switch them on if you like."];
        }

        return ["I am on. I can switch myself off if you want: choose below.", "Do you want to turn the chatbot off? To bring me back you will use “SETTINGS” > “OPTIONS” > “CHATBOT”.", "I can switch the chatbot off for you. Tell me if that is what you want."];
      },
      toggleAlready: function (target, on) {
        var name = target === "nerd" ? "Nerd Stats" : "the chatbot";

        return on
          ? ["Actually " + name + " is already on.", "No need: " + name + " is already on."]
          : ["Actually " + name + " is already off.", "No need: " + name + " is already off."];
      },
      toggleWhat: function (target, action) {
        if (target === "chatbot") {
          return "switch the chatbot off. To bring me back: “SETTINGS” > “OPTIONS” > “CHATBOT”.";
        }

        return (action === "on" ? "turn on" : "turn off") + " “NERD STATS”.";
      },
      toggleEffect: "only this setting changes. Services and data are not modified.",
      toggleDone: function (target, action) {
        if (target === "chatbot") {
          return ["Done, I am switching off. You turn me back on from “SETTINGS” > “OPTIONS” > “CHATBOT”. See you!", "Chatbot off. To get me back use “SETTINGS” > “OPTIONS” > “CHATBOT”.", "All right, I am leaving the stage. You find me again in “SETTINGS” > “OPTIONS” > “CHATBOT”."];
        }

        return action === "on"
          ? ["Done: Nerd Stats is on.", "Stats on. You can see them on the page.", "Ok, Nerd Stats is active now."]
          : ["Done: Nerd Stats is off.", "Stats off.", "Ok, I turned Nerd Stats off."];
      },
      toggleFail: "I could not change this setting: use it from “SETTINGS” > “OPTIONS”.",
      goPage: function (p) { return "Go to Page " + p; },
      goPageChip: function (p) { return "Go to Page " + p; },
      howPageChip: "How do I change page?",
      pageAsk: function (p) {
        return [
          "What do you want to do with Page " + p + "?",
          "Do you want to go to Page " + p + " or understand how changing page works?",
          "Tell me what you need about Page " + p + ": I can take you there or explain how it works."
        ];
      },
      pageTag: function (p) { return "Page " + p; },
      foundCount: function (n) {
        return n === 1
          ? ["I found 1 match.", "Here is what I found: 1 match.", "One service matches."]
          : ["I found " + n + " matches.", "Here is what I found: " + n + " matches.", n + " services match."];
      },
      typoFound: function (typed, names) {
        var shown = names.slice(0, 3).map(function (n) { return "“" + n + "”"; }).join(", ") + (names.length > 3 ? "…" : "");

        return [
          "You wrote “" + typed + "”: maybe you meant " + shown + ". Here is what I found.",
          "“" + typed + "” matches nothing as it is, but it looks like " + shown + ". See below.",
          "There is a small typo in “" + typed + "”; I searched for " + shown + " and this is the result.",
          "I think you mean " + shown + " (you wrote “" + typed + "”). Here are the matches."
        ];
      },
      pendWhat: function (p) { return "switch to Page " + p + "."; },
      pendEffectPlain: "only the page shown changes. Your data is not modified.",
      confirmTag: "CONFIRM COMMAND",
      lblDo: "Requested action:",
      lblEffect: "Effect:",
      cancel: "Cancel",
      confirm: "Confirm",
      cancelled: function (p) { return "No change: you stay on Page " + p + "."; },
      switchFail: "I could not change page: use the ◀ ▶ arrows at the bottom.",
      samePage: function (p) { return "You are already on Page " + p + "."; },
      editBlock: "You are in edit mode: finish with “LOCK” first, then I will search the services.",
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
      searchChip: function (s) { return "Search “" + s + "” among services"; },
      sentenceTypo: function (pairs) {
        var a = pairs.slice(0, 2).map(function (p) { return "“" + p[0] + "” → “" + p[1] + "”"; }).join(", ");

        return [
          "I read " + a + ".",
          "There is a small typo (" + a + "): I understood anyway.",
          "You wrote " + a + "; I think you meant this.",
          "Fixing it on the fly: " + a + "."
        ];
      }
    }
  };

  var STOP = [
    "cerca", "trova", "servizio", "voglio", "apri", "dove", "the", "find",
    "search", "service", "open", "where", "show", "mostra", "vai", "per",
    "una", "uno", "con", "page", "pagina", "servizi", "miei", "mie", "tutti",
    "tutto", "quali", "quanti", "elenca", "elencami", "lista", "services",
    "all", "list", "which", "many", "dammi", "fammi", "vedere", "me",
    "del", "della", "dei", "delle", "il", "lo", "la", "le", "un", "su", "da"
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
    offer: null,
    view: null,
    last: {},
    lastAnswer: null,
    hl: false,
    chipMode: "root",
    chipPage: 0,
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
      var tone = "";

      /* page 2: the three columns have their own colour (blue, orange, purple) */
      if (page === 2 && heading) {
        tone = heading.classList.contains("services-category") ? "blue"
          : heading.classList.contains("ecommerce") ? "orange"
          : heading.classList.contains("streaming") ? "purple" : "";
      }

      list.push({
        name: name,
        section: title ? title.textContent.trim() : "",
        page: page,
        href: anchor ? anchor.href : "",
        icon: icon ? icon.src : "",
        tone: tone,
        anchor: anchor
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
    var card = el("div", "astreon-results-card");

    list.forEach(function (service) {
      var href = safeHref(service.href);
      var row = el(href ? "a" : "div", "astreon-result" + (service.tone ? " tone-" + service.tone : ""));

      if (href) {
        row.href = href;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      }

      var icon = safeIcon(service.icon);

      if (icon) {
        var image = el("img", "astreon-result-icon");

        image.src = icon;
        image.alt = "";
        image.draggable = false;
        row.appendChild(image);
      } else {
        row.appendChild(el("span", "astreon-result-icon astreon-result-blank"));
      }

      var text = el("span", "astreon-result-text");

      text.appendChild(el("span", "astreon-result-name", service.name));

      if (service.section) {
        text.appendChild(el("span", "astreon-result-section", service.section));
      }

      row.appendChild(text);
      row.appendChild(el("span", "astreon-result-tag", T.pageTag(service.page)));
      card.appendChild(row);
    });

    /* results on the other page: a button to go there (asks for confirmation) */
    var others = [];

    list.forEach(function (service) {
      if (service.page !== activePage() && others.indexOf(service.page) < 0) {
        others.push(service.page);
      }
    });

    others.forEach(function (page) {
      var go = el("button", "astreon-go", T.goPage(page));

      go.type = "button";
      go.addEventListener("click", function () { goToPage(page); });
      card.appendChild(go);
    });

    return card;
  }

  function hasResults() {
    return state.msgs.some(function (message) {
      return !!message.results;
    });
  }

  /* removes the lists of results from the chat (the messages stay) and the marks on the cards */
  function clearResults() {
    state.hl = false;

    if (hasResults()) {
      state.msgs.forEach(function (message) {
        message.results = null;
      });
    }

    if (els.msgs) {
      render();
    }
  }

  /* =========================================================
     HIGHLIGHT ON THE DASHBOARD
     The matching cards of the page being shown get a glowing outline,
     set as an inline style (nothing in the page files, nothing saved)
     and removed on any click on the dashboard, page change, new search,
     edit mode or "End chat".
  ========================================================= */

  var marked = [];
  var MARK = ["box-shadow"];

  function unmark() {
    marked.forEach(function (item) {
      MARK.forEach(function (prop) {
        try {
          if (item.old[prop]) {
            item.node.style.setProperty(prop, item.old[prop][0], item.old[prop][1]);
          } else {
            item.node.style.removeProperty(prop);
          }
        } catch (error) {
          /* the card is gone: nothing to restore */
        }
      });
    });

    marked = [];
  }

  function lastResults() {
    for (var i = state.msgs.length - 1; i >= 0; i--) {
      if (state.msgs[i].results) {
        return state.msgs[i].results;
      }
    }

    return null;
  }

  function dropHighlight() {
    if (!state.hl && !marked.length) {
      return;
    }

    state.hl = false;
    unmark();
  }

  function syncHighlight() {
    unmark();

    var list = lastResults();
    var page = activePage();

    if (!state.hl || !list || isEditMode(1) || isEditMode(2)) {
      return;
    }

    var current = readServices(page);

    if (!current) {
      return;
    }

    list.forEach(function (found) {
      if (found.page !== page) {
        return;
      }

      current.forEach(function (card) {
        if (card.name !== found.name || card.section !== found.section || card.href !== found.href || !card.anchor) {
          return;
        }

        var node = card.anchor;
        var old = {};

        MARK.forEach(function (prop) {
          if (node.style.getPropertyValue(prop)) {
            old[prop] = [node.style.getPropertyValue(prop), node.style.getPropertyPriority(prop)];
          }
        });

        /* follows the rounded corners of the card; ring and glow are inside it (an outer glow is cut square by the list container) */
        node.style.setProperty("box-shadow", "inset 0 0 0 2px rgba(255, 255, 255, .92), inset 0 0 16px 3px rgba(120, 220, 255, .55)", "important");

        marked.push({ node: node, old: old });
      });
    });
  }

  /* the assistant stays behind a modal window of the dashboard, like the page bar does */
  function syncView() {
    syncHighlight();
  }

  /* =========================================================
     UNDERSTANDING THE REQUEST
  ========================================================= */

  function kbEntries() {
    return (window.ASTREON_KB && window.ASTREON_KB.entries) || [];
  }

  function scoreEntries(t, code) {
    /* plural verbs are read like the singular ones the answers are keyed on */
    t = t.replace(/\bfunzionano\b/g, "funziona").replace(/\bfunzionavano\b/g, "funzionava");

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
     Ranks the cards by how well they match the request: whole name best,
     then any part of the name typed in full or in pieces; case, accents,
     spaces and punctuation do not matter ("you tube" finds YouTube,
     "tube" too). Only the best-ranked cards are returned.
  */
  function squash(value) {
    return norm(value).replace(/[^a-z0-9]+/g, "");
  }

  /* distance between two words: insertions, deletions, substitutions and swapped letters */
  function editDistance(a, b) {
    var rows = [];
    var i;
    var j;

    for (i = 0; i <= a.length; i++) {
      rows.push([i]);
    }

    for (j = 1; j <= b.length; j++) {
      rows[0][j] = j;
    }

    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;

        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);

        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
          rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
        }
      }
    }

    return rows[a.length][b.length];
  }

  /* longest run of letters that two words share in the same order */
  function commonLetters(a, b) {
    var prev = [];
    var j;

    for (j = 0; j <= b.length; j++) {
      prev.push(0);
    }

    for (var i = 1; i <= a.length; i++) {
      var row = [0];

      for (j = 1; j <= b.length; j++) {
        row[j] = a.charAt(i - 1) === b.charAt(j - 1) ? prev[j - 1] + 1 : Math.max(prev[j], row[j - 1]);
      }

      prev = row;
    }

    return prev[b.length];
  }

  /*
     How well a typed word fits a name or a word of it (0 to 1), from its letters:
     - the letters appear in the name in the same order (an incomplete or
       abbreviated word: "ntfl" -> Netflix);
     - the word is a few slips away (letters missing, extra, wrong or swapped);
     - most of its letters are in the name in order, even with wrong ones between.
     The first letter has to be right, so unrelated words do not match.
  */
  function letterScore(word, target) {
    if (word.length < 3 || target.length < 3 || word.charAt(0) !== target.charAt(0)) {
      return 0;
    }

    var best = 0;
    var at = 0;
    var hit = 0;
    var found;

    for (var i = 0; i < word.length; i++) {
      found = target.indexOf(word.charAt(i), at);

      if (found < 0) {
        break;
      }

      at = found + 1;
      hit++;
    }

    if (hit === word.length) {
      best = 0.55 + 0.4 * word.length / target.length;
    }

    var dist = editDistance(word, target);

    for (var size = word.length - 1; size <= word.length + 1; size++) {
      if (size >= 3 && size < target.length) {
        dist = Math.min(dist, editDistance(word, target.slice(0, size)));
      }
    }

    best = Math.max(best, 1 - dist / Math.max(word.length, 3));

    var common = commonLetters(word, target);

    if (common / word.length >= 0.8 && common / target.length >= 0.6) {
      best = Math.max(best, 0.66);
    }

    return best;
  }

  /*
     A word that is in no service name but looks like one ("ntflix", "yutube",
     "ntfl") is replaced by the best-fitting name before searching; the typed
     words are remembered so the answer can point the mistake out.
  */
  /* words that appear in the questions the assistant knows: never taken for a misspelt name */
  var kbWordSet = null;

  function kbWords() {
    if (kbWordSet) {
      return kbWordSet;
    }

    kbWordSet = {};

    kbEntries().forEach(function (entry) {
      ["it", "en"].forEach(function (code) {
        ((entry.keys && entry.keys[code]) || []).forEach(function (key) {
          norm(key).split(/[^a-z]+/).forEach(function (word) {
            if (word.length >= 3) {
              kbWordSet[word] = true;
            }
          });
        });
      });
    });

    return kbWordSet;
  }

  function fixTypos(text, services) {
    var words = norm(text).split(/[^a-z0-9]+/).filter(Boolean);
    var typed = [];

    var fixed = words.map(function (word) {
      if (STOP.indexOf(word) >= 0 || word.length < 3 || /[0-9]/.test(word) || kbWords()[word]) {
        return word;
      }

      var known = services.some(function (service) {
        return squash(service.name).indexOf(word) >= 0;
      });

      if (known) {
        return word;
      }

      var best = 0;
      var picks = [];

      services.forEach(function (service) {
        var targets = [squash(service.name)].concat(
          norm(service.name).split(/[^a-z0-9]+/).filter(function (part) { return part.length >= 3 && !/[0-9]/.test(part); })
        );

        var top = 0;
        var pick = "";

        targets.forEach(function (target) {
          var value = letterScore(word, target);

          if (value > top) {
            top = value;
            pick = target;
          }
        });

        if (top < 0.62) {
          return;
        }

        if (top > best + 0.03) {
          best = top;
          picks = [];
        }

        if (top >= best - 0.03 && picks.indexOf(pick) < 0) {
          picks.push(pick);
          best = Math.max(best, top);
        }
      });

      if (!picks.length) {
        return word;
      }

      typed.push(word);

      return picks.join(" ");
    });

    return typed.length ? { text: fixed.join(" "), typed: typed.join(" ") } : null;
  }

  function matchServices(text, services) {
    var fixed = fixTypos(text, services);
    var result = rankServices(fixed ? fixed.text : text, services);

    if (fixed && result.length) {
      result.typed = fixed.typed;
    }

    return result;
  }

  function rankServices(text, services) {
    var t = norm(text);
    var words = t.split(/[^a-z0-9]+/).filter(Boolean);

    var tokens = words.filter(function (word) {
      if (STOP.indexOf(word) >= 0) {
        return false;
      }

      return /^[0-9]+$/.test(word) ? true : word.length >= 3;
    });

    /* what is left of the request once the filler words are removed */
    var rest = squash(words.filter(function (word) {
      return STOP.indexOf(word) < 0;
    }).join(""));

    var best = 0;

    var scored = services.map(function (service) {
      var name = norm(service.name);
      var flat = squash(service.name);
      var parts = name.split(/[^a-z0-9]+/).filter(Boolean);
      var score = t.indexOf(name) >= 0 ? 10 : 0;

      if (!score && flat && rest.length >= 3) {
        if (flat === rest) {
          score = 10;
        } else if (flat.indexOf(rest) >= 0) {
          /* a part of the name typed in full: the more of the name, the better */
          score = 5 + Math.round(5 * rest.length / flat.length);
        } else if (rest.length > flat.length && rest.indexOf(flat) >= 0 && flat.length >= 3) {
          score = 9;
        }
      }

      if (score < 5) {
        tokens.forEach(function (word) {
          var hit = parts.some(function (part) {
            /* short words must be a whole word ("com" is not "commerce") */
            return /^[0-9]+$/.test(word) || word.length < 4 ? part === word : part.indexOf(word) >= 0;
          });

          if (hit) {
            score += 1;
          }
        });
      }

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

  /* "pagina 2" with no verb: it is not clear what is wanted (-1: "pagina" alone) */
  function vaguePage(text) {
    var t = norm(text);
    var match = /^(?:la |the |una |un )?(pagina|page|pagine|pages)\s*([12])?\s*[?.!]*$/.exec(t);

    if (!match) {
      return 0;
    }

    return match[2] ? parseInt(match[2], 10) : -1;
  }

  /*
     "disattiva nerd stats", "spegni il chatbot", "attiva le statistiche"...
     or just the name ("nerd stats", "chatbot"): which setting and what to do with it.
  */
  function toggleIntent(text) {
    var t = norm(text).replace(/[?!.,]+/g, " ").replace(/\s+/g, " ").trim();
    var bare = /^(?:(?:il|lo|la|le|i|gli|the|my|le mie|del|dei|delle)\s+)?(nerd stats|nerd|statistiche per nerd|statistiche|statistica|stats|statistics|chatbot|chat bot|astreon|assistente)$/.exec(t);
    var target = "";
    var action = "";

    if (bare) {
      target = /nerd|stat/.test(bare[1]) ? "nerd" : "chatbot";

      return { target: target, action: "" };
    }

    if (/^(come|dove|perche|cosa|che cos|cos e|what|how|where|why|posso|si puo|can i|is it possible)\b/.test(t)) {
      return null;
    }

    if (/\b(nerd|statistich\w*|stats?|statistics)\b/.test(t)) {
      target = "nerd";
    } else if (/\b(chatbot|chat bot|astreon|assistente|bot)\b/.test(t)) {
      target = "chatbot";
    }

    if (!target) {
      return null;
    }

    if (/\b(disattiv\w*|spegn\w*|togli\w*|tolg\w*|toglier\w*|disabilit\w*|nascond\w*|elimin\w*|rimuov\w*|turn off|switch off|disable|deactivate|hide|remove)\b/.test(t)) {
      action = "off";
    } else if (/\b(attiv\w*|accend\w*|abilit\w*|riattiv\w*|mostr\w*|fai vedere|turn on|switch on|enable|activate|show|start)\b/.test(t)) {
      action = "on";
    }

    return action ? { target: target, action: action } : null;
  }

  function nerdIsOn() {
    var doc = docOf(activePage());
    var box = doc ? doc.getElementById("settings-nerd-toggle") : null;

    return !!(box && box.checked);
  }

  function toggleReply(intent) {
    var T = tx();

    if (isEditMode(1) || isEditMode(2)) {
      return { text: T.editBlock };
    }

    var on = intent.target === "nerd" ? nerdIsOn() : isEnabled();

    /* only the name: offer the way round and an explanation */
    if (!intent.action) {
      var flip = on ? "off" : "on";

      return {
        text: pickVariant("tog" + intent.target + on, T.toggleAsk(intent.target, on)),
        chips: intent.target === "chatbot" && !on
          ? [T.toggleExplain.chatbot, T.topics]
          : [T.toggleChip(intent.target, intent.target === "chatbot" ? "off" : flip), T.toggleExplain[intent.target], T.topics]
      };
    }

    if ((intent.action === "on") === on) {
      return { text: pickVariant("togsame" + intent.target + on, T.toggleAlready(intent.target, on)) };
    }

    return {
      text: T.toggleWhat(intent.target, intent.action),
      pending: {
        kind: "toggle",
        target: intent.target,
        action: intent.action,
        what: T.toggleWhat(intent.target, intent.action),
        effect: T.toggleEffect
      }
    };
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

    if (found.typed) {
      var names = [];

      list.forEach(function (service) {
        if (names.indexOf(service.name) < 0) {
          names.push(service.name);
        }
      });

      return { text: pickVariant("typo", T.typoFound(found.typed, names)), results: list, highlight: true, typo: true, emoji: EMOJI.__found };
    }

    return { text: pickVariant("found", T.foundCount(list.length)), results: list, highlight: true, emoji: EMOJI.__found };
  }

  /* one emoji at the end of an answer, tied to its subject (none for errors and warnings) */
  var EMOJI = {"search": ["🔎", "🔍", "🧐"], "results": ["🔎", "📌", "✅"], "listall": ["📋", "📚", "🗒️"], "what": ["✨", "🚀", "💡"], "who": ["🙂", "👤", "😄"], "cantedit": ["🔒", "🙅", "🛑"], "actions": ["⚙️", "🎛️", "🧰"], "openservice": ["🔗", "🌐", "🖱️"], "sees": ["👀", "🕶️", "🔍"], "learns": ["🧠", "📖", "💭"], "langs": ["🌍", "🗣️", "🈯"], "needhttp": ["🖥️", "🔌", "🏠"], "movebutton": ["↔️", "🖱️", "📍"], "endchat": ["🧹", "🆕", "🔄"], "howworks": ["🧭", "🛠️", "📘"], "sectionsedit": ["🗂️", "✏️", "🧩"], "add": ["➕", "🆕", "📥"], "editdel": ["✏️", "🗑️", "🛠️"], "reorder": ["🔀", "↕️", "🧩"], "editmode": ["🛠️", "✏️", "🔧"], "lock": ["🔒", "🔐", "✅"], "hide": ["🙈", "👻", "🫥"], "lang": ["🌍", "🗣️", "🔤"], "page": ["📄", "🧭", "↔️"], "settings": ["⚙️", "🎚️", "🔧"], "sections": ["🗂️", "🧩", "📚"], "icons": ["🖼️", "🎨", "🔖"], "urls": ["🔗", "🌐", "📎"], "placeholder": ["💡", "📝", "🙂"], "credits": ["⭐", "🙏", "🏷️"], "shortcuts": ["⌨️", "⚡", "🖱️"], "transition": ["🎞️", "✨", "🌀"], "saved": ["💾", "📦", "🗃️"], "export": ["📤", "💼", "📁"], "merge": ["🔄", "🧬", "➕"], "restoreprev": ["♻️", "⏪", "🔙"], "deletedata": ["🗑️", "🧹", "⚠️"], "nodata": ["📭", "🫙", "🆕"], "files": ["📁", "🗂️", "📄"], "server": ["🖥️", "🔌", "🏠"], "serverdown": ["🔌", "🔧", "😕"], "logocheck": ["🖼️", "🔧", "🔍"], "nerd": ["🤓", "📊", "🖥️"], "project": ["🚀", "📌", "🧩"], "install": ["📦", "⬇️", "🧰"], "browser": ["🌐", "🧭", "💻"], "account": ["👤", "🔓", "🙂"], "privacy": ["🛡️", "🔒", "🙈"], "security": ["🔐", "🛡️", "✅"], "vuln": ["🐞", "🛡️", "📣"], "license": ["📜", "⚖️", "🔖"], "ai": ["🤖", "🧠", "💬"], "disclaimer": ["⚠️", "📝", "ℹ️"], "contribute": ["🤝", "💻", "🌟"], "layout": ["🧩", "📐", "🗂️"], "hello": ["👋", "🙂", "😊"], "howareyou": ["😊", "🙂", "👍"], "thanks": ["🙌", "😊", "👍"], "bye": ["👋", "🙂", "✨"], "ack": ["👍", "👌", "🙂"], "undo": ["↩️", "⏪", "🔙"], "confused": ["🤔", "🧐", "💭"], "outside": ["🚧", "🧭", "🙂"], "share": ["📣", "🔗", "📤"], "price": ["🆓", "🎁", "🙂"], "source": ["💻", "📂", "🔍"], "whoami": ["🤖", "🙂", "💬"], "pages": ["📄", "📑", "🧭"], "limits": ["📏", "⚠️", "ℹ️"], "astreonname": ["🏷️", "🤖", "🙂"], "disable": ["🔌", "⏻", "🛑"], "repeat": ["🔁", "💬", "🙂"], "help": ["🛟", "🙋", "💬"], "broken": ["🔧", "🛠️", "🔍"], "donate": ["☕", "🙏", "💙"], "sox": ["👨‍💻", "🙂", "🛠️"], "when": ["🕒", "📅", "⏳"], "autosave": ["💾", "✅", "🔄"], "recover": ["♻️", "🧯", "⏪"], "colors": ["🎨", "🌈", "🖌️"], "persist": ["💾", "📦", "🗃️"], "__found": ["🔎", "🔍", "📌"], "__none": ["🤷", "🫥", "🔍"], "__notfound": ["🤔", "🧐", "💭"], "__switched": ["🧭", "📄", "↔️"]};

  /*
     Picks an emoji from the alternatives of a subject: never one of the last
     three used, so the same one does not come back; with no alternative left
     the answer simply goes without.
  */
  var recentEmoji = [];

  function pickEmoji(list) {
    if (!list || !list.length) {
      return "";
    }

    var options = list.filter(function (item) { return recentEmoji.indexOf(item) < 0; });

    if (!options.length) {
      recentEmoji.push("");
      recentEmoji = recentEmoji.slice(-3);
      return "";
    }

    var pick = options[Math.floor(Math.random() * options.length)];

    recentEmoji.push(pick);
    recentEmoji = recentEmoji.slice(-3);

    return pick;
  }

  /*
     Emoji tied to the words of the answer: it goes right after the first word
     it fits ("le pagine 📄 sono due"), not always at the end. Each word has
     two alternatives; the same emoji is never used twice in a row.
  */
  var TERM_EMOJI = [
    [/pagin[ae]|pages?/, ["📄", "📑"]],
    [/statistich\w*|nerd stats|stats/, ["🤓", "📊"]],
    [/(?:^|[^a-z])dati(?![a-z])|data(?![a-z])/, ["💾", "🗃️"]],
    [/lingua|language|italiano|inglese|english|italian/, ["🌍", "🗣️"]],
    [/server/, ["🖥️", "🔌"]],
    [/sched[ae]|cards?/, ["🗂️", "📇"]],
    [/nascond\w*|hide|hidden/, ["🙈", "🫥"]],
    [/riordin\w*|trascin\w*|reorder|drag\w*/, ["🔀", "↕️"]],
    [/salv\w+|save[ds]?/, ["💾", "📥"]],
    [/esport\w*|export\w*/, ["📤", "💼"]],
    [/import\w*/, ["📥", "📦"]],
    [/privacy/, ["🛡️", "🔒"]],
    [/sicurezza|security/, ["🔐", "🛡️"]],
    [/licenza|license/, ["📜", "⚖️"]],
    [/cerc\w*|ricerc\w*|search\w*|find/, ["🔎", "🔍"]],
    [/aggiung\w*|add(?![a-z])/, ["➕", "📝"]],
    [/elimin\w*|cancell\w*|delete\w*|remov\w*/, ["🗑️", "🧹"]],
    [/color\w*|colour\w*/, ["🎨", "🌈"]],
    [/icon\w*/, ["🖼️", "🔖"]],
    [/frecc\w*|arrows?/, ["↔️", "➡️"]],
    [/modific\w*|edit\w*/, ["✏️", "🛠️"]],
    [/impostazion\w*|settings/, ["⚙️", "🎚️"]],
    [/chatbot|astreon|assistente|assistant/, ["🤖", "💬"]],
    [/browser/, ["🌐", "🧭"]],
    [/computer|(?:^|[^a-z])pc(?![a-z])/, ["💻", "🖥️"]],
    [/codice|source code|github/, ["💻", "📂"]],
    [/gratuit\w*|gratis|free(?![a-z])/, ["🆓", "🎁"]],
    [/versione|version/, ["🏷️", "🔖"]],
    [/collegament\w*|link/, ["🔗", "📎"]],
    [/pulsant\w*|button\w*|tasto|tasti/, ["🔘", "🖱️"]],
    [/processore|memoria|memory|disco|disk|cpu|gpu/, ["📊", "🧠"]],
    [/grazie|thanks|prego/, ["🙌", "😊"]],
    [/ciao|hello|(?:^|[^a-z])hi(?![a-z])/, ["👋", "🙂"]]
  ];

  /* puts one emoji after the first fitting word that has an alternative left; false when none does */
  function placeInline(text, topic) {
    var low = text.toLowerCase();
    var best = null;

    TERM_EMOJI.forEach(function (row) {
      var re = new RegExp(row[0].source, "g");
      var match;

      while ((match = re.exec(low)) !== null) {
        var start = match.index + (/^[^a-z]/.test(match[0]) && match[0].length > 1 ? 1 : 0);
        var end = match.index + match[0].length;
        var options = row[1].filter(function (item) { return recentEmoji.indexOf(item) < 0; });

        /* a word that fits the subject of the answer wins over an earlier one */
        var fits = (topic || []).some(function (item) { return row[1].indexOf(item) >= 0; }) ? 1 : 0;

        if (options.length && (!best || fits > best.fits || (fits === best.fits && start < best.start))) {
          best = { start: start, end: end, options: options, fits: fits };
        }

        break;
      }
    });

    if (!best) {
      return false;
    }

    /* the emoji closes the phrase the word belongs to: before its punctuation, after the last one of the message */
    var at = best.end;

    while (at < text.length && /[a-zà-ÿ0-9]/i.test(text.charAt(at))) {
      at++;
    }

    var quoted = 0;
    var cut = -1;

    for (var k = at; k < text.length && k - at <= 70; k++) {
      var ch = text.charAt(k);

      if (ch === "«" || ch === "“") {
        quoted++;
      } else if (ch === "»" || ch === "”") {
        quoted = Math.max(0, quoted - 1);
      } else if (!quoted && /[,;:.!?]/.test(ch) && !/[0-9]/.test(text.charAt(k + 1)) && !/[0-9]/.test(text.charAt(k - 1))) {
        cut = k;
        break;
      }
    }

    if (cut < 0 && text.length - at <= 70) {
      cut = text.length;
    }

    if (cut >= 0) {
      at = cut + 1 === text.length || (cut + 2 === text.length && /[»”)"]/.test(text.charAt(cut + 1))) ? text.length : cut;

    } else {
      while (at < text.length && /[»”)"]/.test(text.charAt(at))) {
        at++;
      }
    }

    var pick = best.options[Math.floor(Math.random() * best.options.length)];

    recentEmoji.push(pick);
    recentEmoji = recentEmoji.slice(-3);

    return text.slice(0, at) + " " + pick + text.slice(at);
  }

  /* every word the assistant knows: its questions, its answers and a few everyday words */
  var vocabMap = null;

  var EXTRA_WORDS = ("pagina pagine cambiare cambio cambia schede scheda servizio servizi dashboard impostazioni modifica " +
    "aggiungere aggiungo aggiungi eliminare elimino cancellare nascondere nascondo mostrare mostro spostare sposto " +
    "riordinare riordino ordinare ordino lingua tradurre salvare salvo salvati salvato dati esportare esporto importare importo " +
    "funziona funzionano funzionamento posso puoi fare cosa come dove quando perche aiuto aiutami spiegami spiega " +
    "statistiche nerd chatbot assistente cerco cercare trovare trovo aprire apro chiudere chiudo attivare disattivare " +
    "spegnere accendere colonna colonne categoria categorie sezione sezioni icona icone nome indirizzo collegamento " +
    "browser server computer privacy sicurezza password licenza versione aggiornare aggiornamento scaricare installare " +
    "avviare avvio riavviare problema errore errori funziona perche movimento trascinare trascino frecce freccia tasto tasti " +
    "pulsante pulsanti pagina scorrere cursore finestra finestre menu opzioni credits crediti sviluppatore progetto " +
    "usare usarla usarlo usarli usiamo uso utilizzare utilizzo change switch settings language data save saved export import delete hide show move order add edit search find " +
    "works work page pages cards card service services option options button buttons arrows server install update " +
    "version license privacy security problem error drag column columns category section icon name link").split(" ");

  function vocab() {
    if (vocabMap) {
      return vocabMap;
    }

    vocabMap = {};

    function add(text, weight) {
      norm(text).split(/[^a-z]+/).forEach(function (word) {
        if (word.length >= 4) {
          vocabMap[word] = (vocabMap[word] || 0) + weight;
        }
      });
    }

    kbEntries().forEach(function (entry) {
      ["it", "en"].forEach(function (code) {
        ((entry.keys && entry.keys[code]) || []).forEach(function (key) { add(key, 3); });

        var list = entry.text && entry.text[code];

        (Array.isArray(list) ? list : [list || ""]).forEach(function (line) { add(line, 1); });

        if (entry.label && entry.label[code]) {
          add(entry.label[code], 3);
        }
      });
    });

    EXTRA_WORDS.forEach(function (word) { add(word, 4); });

    return vocabMap;
  }

  /*
     Misspelt words of an ordinary sentence ("fuzniona", "dashbord", "pagnie"):
     each unknown word is replaced by the closest known word, only when it is a
     single clear candidate that is one or two slips away (letters missing,
     extra, wrong or swapped) and starts with the same letter.
  */
  function fixSentence(text, services) {
    var words = norm(text).split(/[^a-z0-9]+/).filter(Boolean);
    var map = vocab();
    var pairs = [];

    var out = words.map(function (word) {
      if (word.length < 4 || /[0-9]/.test(word) || map[word] || STOP.indexOf(word) >= 0) {
        return word;
      }

      if ((services || []).some(function (service) { return squash(service.name).indexOf(word) >= 0; })) {
        return word;
      }

      var allowed = word.length >= 7 ? 2 : 1;
      var bestWord = "";
      var bestDist = 99;
      var bestCount = 0;

      Object.keys(map).forEach(function (known) {
        if (known.charAt(0) !== word.charAt(0) || Math.abs(known.length - word.length) > allowed) {
          return;
        }

        var dist = editDistance(word, known);

        if (dist > allowed) {
          return;
        }

        if (dist < bestDist || (dist === bestDist && map[known] > bestCount)) {
          bestDist = dist;
          bestWord = known;
          bestCount = map[known];
        }
      });

      if (!bestWord) {
        return word;
      }

      pairs.push([word, bestWord]);

      return bestWord;
    });

    return pairs.length ? { text: out.join(" "), pairs: pairs } : null;
  }

  function bestEntryId(text) {
    var entry = bestEntry(text);

    return entry ? entry.id : "";
  }

  function entryScore(text) {
    var t = norm(text);
    var code = lang();
    var first = scoreEntries(t, code);

    return first.entry ? first.score : scoreEntries(t, code === "it" ? "en" : "it").score;
  }

  /* an answer to the question the assistant has just asked */
  function replyToOffer(text, offer) {
    var T = tx();
    var fixed = fixSentence(text, null);
    var t = norm(fixed ? fixed.text : text).replace(/[?!.,]+/g, " ").replace(/\s+/g, " ").trim();

    if (offer.kind !== "page") {
      return null;
    }

    if (/(^| )(come|funzion\w*|spieg\w*|how|work\w*|cambi\w*|change)( |$)/.test(t)) {
      var how = replyCore(T.howPageChip);

      return how;
    }

    var page = 0;

    if (/(^| )(2|due|seconda|second|two)( |$)/.test(t)) {
      page = 2;
    } else if (/(^| )(1|uno|prima|first|one)( |$)/.test(t)) {
      page = 1;
    } else if (/^(si|ok|va bene|certo|yes|sure|vai|andiamo|go|esatto|ovvio|portami|volentieri)( |$)/.test(t)) {
      page = offer.page;
    }

    if (!page) {
      return null;
    }

    if (isEditMode(1) || isEditMode(2)) {
      return { text: T.editBlock };
    }

    if (page === activePage()) {
      return { text: T.samePage(page) };
    }

    return { text: T.pendWhat(page), pending: pendingForPage(page) };
  }

  function reply(text, offer) {
    var T = tx();

    if (offer) {
      var answered = replyToOffer(text, offer);

      if (answered) {
        return answered;
      }
    }

    var result = replyCore(text);
    var services = readAll();
    var fixed = fixSentence(text, services || []);

    /* a misspelt sentence ("come fuzniona la dashbord"): its words are not taken for a misspelt service */
    if (fixed && result.results && result.typo && entryScore(fixed.text) > 0 && !/^search$/.test(bestEntryId(fixed.text))) {
      var asked = replyCore(fixed.text);

      if (!asked.fallback && !asked.results) {
        return asked;
      }
    }

    /* a misspelt sentence: read it again with the words corrected, when that is understood better */
    if (fixed && !result.results && !result.pending) {
      var again = replyCore(fixed.text);
      var better = result.fallback ? !again.fallback : entryScore(fixed.text) > entryScore(text);

      if (better && !again.fallback) {
        return again;
      }
    }

    return result;
  }

  function replyCore(text) {
    var T = tx();
    var code = lang();

    /* 0a. a setting of the dashboard or of the assistant itself */
    var toggle = toggleIntent(text);

    if (toggle) {
      return toggleReply(toggle);
    }

    /* 0. only "page 2": ask what is wanted, suggesting the likely action */
    var vague = vaguePage(text);

    if (vague === -1) {
      var away = activePage() === 1 ? 2 : 1;

      return {
        text: pickVariant("pageask0", T.pageAskNoNum(away)),
        offer: { kind: "page", page: away },
        chips: [T.goPageChip(away), T.howPageChip, T.topics]
      };
    }

    if (vague) {
      var other = vague === 1 ? 2 : 1;

      if (vague === activePage()) {
        return { text: T.samePage(vague), offer: { kind: "page", page: other }, chips: [T.goPageChip(other), T.howPageChip, T.topics] };
      }

      return {
        text: pickVariant("pageask", T.pageAsk(vague)),
        offer: { kind: "page", page: vague },
        chips: [T.goPageChip(vague), T.howPageChip, T.topics]
      };
    }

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
      return { text: services === null ? T.cannotRead : pickVariant("none", T.noneFound), emoji: services === null ? null : EMOJI.__none };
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
      var roots = ["what", "help", "hello", "confused"];

      return {
        text: pickVariant(entry.id, entry.text[code]),
        emoji: EMOJI[entry.id] || null,
        inline: true,
        chipMode: roots.indexOf(entry.id) >= 0 ? "root" : null
      };
    }

    /* 4. nothing ready */
    var shown = text.trim().replace(/^(cerca|search)\s+/i, "");

    if (services === null) {
      return { text: T.cannotRead };
    }

    return {
      text: pickVariant("notfound", T.notFound(shown)),
      emoji: EMOJI.__notfound,
      fallback: true,
      chips: [T.searchChip(shown.slice(0, 18)), T.topics]
    };
  }

  /* =========================================================
     CHAT FLOW
  ========================================================= */

  function domainOf(label) {
    var domains = (window.ASTREON_KB && window.ASTREON_KB.domains) || {};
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

    /* "More": the next suggestions, nothing is said */
    if (clean === TEXT.it.more || clean === TEXT.en.more) {
      state.chipPage++;
      render();
      return;
    }

    var domain = domainOf(clean);

    if (domain) {
      push("user", clean);
      state.menu = domain;
      state.chips = null;
      state.chipMode = "menu";
      state.chipPage = 0;
      state.pending = null;
      state.offer = null;
      push("bot", T.domainIntro[domain]);
      render();
      return;
    }

    if (clean === TEXT.it.topics || clean === TEXT.en.topics) {
      push("user", clean);
      state.menu = "root";
      state.chips = null;
      state.chipMode = "root";
      state.chipPage = 0;
      state.pending = null;
      state.offer = null;
      push("bot", T.pickTopic);
      render();
      return;
    }

    var offer = state.offer;

    state.offer = null;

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
        result = reply(clean, offer);
      }

      state.typing = false;

      /* only the newest list of results stays in the chat */
      if (result.results) {
        clearResults();
      }

      var shownText = result.text;

      if (result.emoji && !result.pending) {
        var inline = result.inline ? placeInline(result.text, result.emoji) : false;

        if (inline) {
          shownText = inline;
        } else {
          var mark = pickEmoji(result.emoji);

          shownText = mark ? result.text + " " + mark : result.text;
        }
      }

      push("bot", shownText, result.results);
      state.hl = !!result.highlight;

      if (!result.repeat && result.text !== T.cannotRead) {
        state.lastAnswer = result.text;
      }

      state.chips = result.chips || null;
      state.chipMode = result.chips ? "custom" : (result.chipMode || null);
      state.chipPage = 0;

      if (state.chipMode === "root") {
        state.menu = "root";
      }

      state.pending = result.pending || null;
      state.offer = result.offer || null;
      render();
    }, 450);
  }

  /* a "go to page" button: same confirmation as a typed request */
  function goToPage(page) {
    var T = tx();

    if (isEditMode(1) || isEditMode(2)) {
      push("bot", T.editBlock);
    } else if (page === activePage()) {
      push("bot", T.samePage(page));
    } else {
      state.chips = null;
      push("bot", T.pendWhat(page));
      state.pending = pendingForPage(page);
    }

    render();
  }

  function cancelPending() {
    var T = tx();

    state.pending = null;
    state.chipMode = null;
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
    state.chipMode = null;

    if (pending.kind === "toggle") {
      performToggle(pending);
      return;
    }

    var button = document.getElementById("page-button-" + pending.page);

    if (!button) {
      push("bot", T.switchFail);
      render();
      return;
    }

    /* the page change drops the marks on the cards; the chat keeps its history */
    dropHighlight();
    button.click();

    var tries = 0;

    var wait = setInterval(function () {
      tries++;

      if (activePage() === pending.page) {
        clearInterval(wait);

        /* the results that live on this page light up now that it is shown */
        var list = lastResults();

        if (list && list.some(function (found) { return found.page === pending.page; })) {
          state.hl = true;
        }

        /* the arrival itself is announced by the page observer */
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

  /* switches "Nerd Stats" (through its own checkbox) or the assistant itself */
  function performToggle(pending) {
    var T = tx();
    var want = pending.action === "on";

    if (pending.target === "nerd") {
      var doc = docOf(activePage());
      var box = doc ? doc.getElementById("settings-nerd-toggle") : null;

      if (!box) {
        push("bot", T.toggleFail);
        render();
        return;
      }

      if (box.checked !== want) {
        box.click();
      }

      if (box.checked !== want) {
        push("bot", T.toggleFail);
        render();
        return;
      }

      push("bot", pickVariant("togdone" + pending.target + pending.action, T.toggleDone("nerd", pending.action)));
      render();
      return;
    }

    /* the assistant itself: the message stays visible for a moment, then it disappears */
    try {
      window.localStorage.setItem(ENABLED_KEY, want ? "1" : "0");
    } catch (error) {
      push("bot", T.toggleFail);
      render();
      return;
    }

    push("bot", pickVariant("togdonechatbot", T.toggleDone("chatbot", pending.action)));
    render();

    window.setTimeout(syncEnabled, 2600);
  }

  function resetChat() {
    clearTimeout(timer);
    clearResults();
    state.typing = false;
    state.menu = "root";
    state.chips = null;
    state.chipMode = "root";
    state.chipPage = 0;
    state.pending = null;
    state.offer = null;
    /* a new chat opens in the default place beside the button */
    state.view = null;
    state.msgs = [{ from: "bot", text: tx().greeting }];
    render();
    layoutPanel();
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

      if (!doc || !frame) {
        return;
      }

      /* the credits window closes as well */
      if (doc.querySelector("#credits-overlay.active") && frame.contentWindow &&
          typeof frame.contentWindow.closeCredits === "function") {
        try {
          frame.contentWindow.closeCredits();
        } catch (error) {
          /* the window simply stays as it is */
        }
      }

      if (isEditMode(page)) {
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
     ON / OFF
     The "CHATBOT" switch in the dashboard options writes this browser
     setting; when it is off the assistant is not shown at all.
  ========================================================= */

  (function () {
    /* one-time move of the settings saved under the former name of the assistant */
    try {
      ["enabled", "buttonPosition"].forEach(function (name) {
        var old = localStorage.getItem("unyx." + name);
        if (old !== null) {
          if (localStorage.getItem("astreon." + name) === null) localStorage.setItem("astreon." + name, old);
          localStorage.removeItem("unyx." + name);
        }
      });
    } catch (e) {}
  })();

  var ENABLED_KEY = "astreon.enabled";

  function isEnabled() {
    try {
      return window.localStorage.getItem(ENABLED_KEY) !== "0";
    } catch (error) {
      return true;
    }
  }

  function syncEnabled() {
    if (!els.root) {
      return;
    }

    var on = isEnabled();
    var was = !els.root.classList.contains("off");

    if (on === was) {
      return;
    }

    els.root.classList.toggle("off", !on);

    if (!on) {
      /* turned off: closed, marks removed, the chat is dropped */
      if (state.open) {
        setOpen(false);
      }

      resetChat();
    }
  }

  /* =========================================================
     BUTTON POSITION
     Page 1 keeps the original corner; page 2 is raised (see the CSS),
     where the section subtitles run along the bottom edge. In edit mode
     the button can be dragged: the new place is kept only when the end of
     the editing is confirmed. Only these two numbers per page are stored,
     in the browser, under one key.
  ========================================================= */

  var POS_KEY = "astreon.buttonPosition";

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

    /* moved or resized by the person: kept until the page is reloaded or the button is moved */
    if (state.view) {
      var view = clampView(state.view, width);

      state.view = view;
      els.panel.style.left = view.left + "px";
      els.panel.style.top = view.top + "px";
      els.panel.style.height = view.height + "px";
    }

    /* the bar alone: everything under it is hidden; a short panel has no floating "End chat" */
    var finalHeight = state.view ? state.view.height : height;

    els.panel.classList.toggle("astreon-strip", finalHeight <= panelMin() + 1);
    els.panel.classList.toggle("astreon-short", finalHeight < 170);
  }

  /* the smallest height is the bar alone: only the strip with the name and the line */
  function panelMin() {
    return 48;
  }

  /* keeps the panel whole inside the window: 12 px of margin, never smaller than PANEL_MIN */
  function clampView(view, width) {
    var maxHeight = window.innerHeight - 24;
    var height = Math.max(panelMin(), Math.min(maxHeight, view.height));
    var left = Math.max(12, Math.min(window.innerWidth - width - 12, view.left));
    var top = Math.max(12, Math.min(window.innerHeight - height - 12, view.top));

    return { left: left, top: top, height: height };
  }

  /*
     The bar with the name moves the panel; the line in the middle of the bar
     sets its height from the top edge (the bottom edge stays where it is) and
     the list of messages adapts. Nothing is stored: a reload starts again from
     the place beside the button.
  */
  function bindPanelDrag(head, grip) {
    var drag = null;

    head.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 || event.target.closest("button")) {
        return;
      }

      var box = els.panel.getBoundingClientRect();

      drag = {
        id: event.pointerId,
        mode: grip.contains(event.target) ? "size" : "move",
        x: event.clientX,
        y: event.clientY,
        left: box.left,
        top: box.top,
        height: box.height
      };

      head.classList.add(drag.mode === "move" ? "moving" : "sizing");

      try {
        head.setPointerCapture(event.pointerId);
      } catch (error) {
        /* the move events still reach the bar */
      }

      event.preventDefault();
    });

    head.addEventListener("pointermove", function (event) {
      if (!drag || event.pointerId !== drag.id) {
        return;
      }

      var dx = event.clientX - drag.x;
      var dy = event.clientY - drag.y;
      var width = els.panel.offsetWidth;
      var next;

      if (drag.mode === "move") {
        next = { left: drag.left + dx, top: drag.top + dy, height: drag.height };
      } else {
        var bottom = drag.top + drag.height;
        var height = Math.max(panelMin(), Math.min(bottom - 12, drag.height - dy));

        next = { left: drag.left, top: bottom - height, height: height };
      }

      state.view = clampView(next, width);
      layoutPanel();

      if (drag.mode === "size") {
        els.msgs.scrollTop = els.msgs.scrollHeight;
      }
    });

    function stop(event) {
      if (!drag || event.pointerId !== drag.id) {
        return;
      }

      head.classList.remove("moving", "sizing");
      drag = null;
    }

    head.addEventListener("pointerup", stop);
    head.addEventListener("pointercancel", stop);

    grip.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") {
        return;
      }

      event.preventDefault();

      var box = els.panel.getBoundingClientRect();
      var bottom = box.bottom;
      var height = Math.max(panelMin(), Math.min(bottom - 12, box.height + (event.key === "ArrowUp" ? 24 : -24)));

      state.view = clampView({ left: box.left, top: bottom - height, height: height }, els.panel.offsetWidth);
      layoutPanel();
      els.msgs.scrollTop = els.msgs.scrollHeight;
    });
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
    state.view = null;
    els.button.classList.toggle("astreon-movable", editing);

    if (editing) {
      state.draft = copyPositions(state.saved);
      clearResults();

      if (state.open) {
        setOpen(false);
      }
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

  var CHIPS_PER_PAGE = 4;

  /* full list of suggestions for the current moment, or null when none are shown */
  function chipSource() {
    var T = tx();
    var code = lang();

    if (state.chipMode === "custom" && state.chips && state.chips.length) {
      return state.chips.filter(function (label) { return label !== T.topics; });
    }

    var domains = (window.ASTREON_KB && window.ASTREON_KB.domains) || {};

    if (state.chipMode === "root") {
      return ["find", "use", "data"].map(function (key) {
        return domains[key][code];
      });
    }

    if (state.chipMode === "menu") {
      return kbEntries().filter(function (entry) {
        return entry.domain === state.menu && entry.label && entry.label[code];
      }).map(function (entry) {
        return entry.label[code];
      });
    }

    return null;
  }

  /* what is shown now: 4 suggestions, then "More" to go on and "Topics" to go back */
  function chipLabels() {
    var T = tx();
    var all = chipSource();

    if (!all || !all.length) {
      return [];
    }

    var pages = Math.ceil(all.length / CHIPS_PER_PAGE);
    var page = state.chipPage % pages;
    var shown = all.slice(page * CHIPS_PER_PAGE, page * CHIPS_PER_PAGE + CHIPS_PER_PAGE);

    if (pages > 1) {
      shown.push(T.more);
    }

    if (state.chipMode !== "root") {
      shown.push(T.topics);
    }

    return shown;
  }

  /* keeps the newest message whole in view: at the bottom, or at its top
     when message, suggestions and card together are taller than the area */
  function scrollLatest() {
    var box = els.msgs;
    var bottom = box.scrollHeight - box.clientHeight;
    var anchor = box.querySelector(".astreon-anchor");
    var top = anchor ? anchor.offsetTop - 10 : bottom;

    box.scrollTop = Math.max(0, Math.min(bottom, top));
  }

  function render() {
    var T = tx();

    els.title.textContent = "ASTREON";
    els.end.textContent = T.endChat;
    els.input.placeholder = T.placeholder;
    els.input.setAttribute("aria-label", T.placeholder);
    els.send.setAttribute("aria-label", T.send);
    els.button.setAttribute("aria-label", state.open ? T.close : T.open);

    while (els.msgs.firstChild) {
      els.msgs.removeChild(els.msgs.firstChild);
    }

    state.msgs.forEach(function (message, index) {
      var node = el("div", "astreon-msg " + message.from, message.text);

      if (index === state.msgs.length - 1) {
        node.classList.add("astreon-anchor");
      }

      els.msgs.appendChild(node);

      if (message.results) {
        els.msgs.appendChild(buildResultsCard(message.results));
      }
    });

    if (state.typing) {
      var typing = el("div", "astreon-typing");

      typing.setAttribute("aria-hidden", "true");
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      typing.appendChild(el("span"));
      els.msgs.appendChild(typing);
    }

    /* confirmation card or suggestions: part of the conversation */
    if (state.pending) {
      var card = el("div", "astreon-confirm");

      card.setAttribute("role", "group");
      card.appendChild(el("div", "astreon-confirm-tag", T.confirmTag));

      [[T.lblDo, state.pending.what], [T.lblEffect, state.pending.effect]].forEach(function (row) {
        var line = el("div");

        line.appendChild(el("b", "", row[0] + " "));
        line.appendChild(document.createTextNode(row[1]));
        card.appendChild(line);
      });

      var actions = el("div", "astreon-confirm-actions");
      var cancel = el("button", "astreon-btn-cancel", T.cancel);
      var ok = el("button", "astreon-btn-ok", T.confirm);

      cancel.type = "button";
      ok.type = "button";
      cancel.addEventListener("click", cancelPending);
      ok.addEventListener("click", confirmPending);
      actions.appendChild(cancel);
      actions.appendChild(ok);
      card.appendChild(actions);
      els.msgs.appendChild(card);
    } else if (!state.typing) {
      var labels = chipLabels();

      if (labels.length) {
        var chips = el("div", "astreon-chips");

        labels.forEach(function (label) {
          var chip = el("button", "astreon-chip", label);

          chip.type = "button";
          chip.addEventListener("click", function () { ask(label); });
          chips.appendChild(chip);
        });

        els.msgs.appendChild(chips);
      }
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

    root.id = "astreon-root";

    var panel = el("div");

    panel.id = "astreon-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "ASTREON");

    var head = el("div", "astreon-head");

    head.appendChild(el("div", "astreon-led"));

    var title = el("div", "astreon-title", "ASTREON");

    head.appendChild(title);

    var grip = el("div", "astreon-grip");

    grip.tabIndex = 0;
    grip.setAttribute("role", "separator");
    grip.setAttribute("aria-orientation", "horizontal");
    grip.appendChild(el("i"));
    head.appendChild(grip);

    /* red button floating above the input row (only the button, no band):
       ends the chat and closes the panel */
    var endRow = el("div", "astreon-end-row");
    var end = el("button", "astreon-end");

    end.type = "button";
    endRow.appendChild(end);

    var msgs = el("div", "astreon-msgs");

    msgs.setAttribute("aria-live", "polite");

    var form = el("form", "astreon-form");
    var input = el("input", "astreon-input");

    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.maxLength = 200;

    var send = el("button", "astreon-send");

    send.type = "submit";
    send.appendChild(svgIcon(["M5 12h14", "M13 6l6 6-6 6"], 18, 2.2));
    form.appendChild(input);
    form.appendChild(send);

    panel.appendChild(head);
    panel.appendChild(msgs);
    panel.appendChild(endRow);
    panel.appendChild(form);

    var button = el("button");

    button.id = "astreon-button";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");

    var image = el("img");

    image.src = BASE + "astreon.png";
    image.alt = "";
    image.draggable = false;

    button.appendChild(image);

    root.appendChild(panel);
    root.appendChild(button);
    document.body.appendChild(root);

    els = {
      root: root, panel: panel, head: head, title: title, end: end, msgs: msgs,
      form: form, input: input, send: send, button: button
    };

    bindPanelDrag(head, grip);

    button.addEventListener("click", function () {
      /* in edit mode the button can only be moved, not opened */
      if (state.suppressClick || state.editing) {
        return;
      }

      setOpen(!state.open);
    });
    button.addEventListener("pointerdown", startDrag);
    button.addEventListener("pointermove", moveDrag);
    button.addEventListener("pointerup", endDrag);
    button.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", syncPosition);
    window.addEventListener("storage", function (event) {
      if (event.key === ENABLED_KEY) {
        syncEnabled();
      }
    });
    end.addEventListener("click", endChat);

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

  var IGNORED = "#page-navigation, .service, .custom-scrollbar, .visibility-toggle, .confirm-overlay, .confirm-dialog";

  function outsideClick(event, frame) {
    if (event.isTrusted === false) {
      return;
    }

    /* any click on the dashboard removes the marks on the cards */
    if (frame) {
      dropHighlight();
    }

    var target = event.target;

    /* clicks on the assistant itself are handled by its own controls */
    if (target && target.closest && target.closest("#astreon-root")) {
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

      /* near the panel or near the button; after the panel is moved the area between them does not count */
      var near = function (box) {
        return x >= box.left - OUTSIDE_MARGIN && x <= box.right + OUTSIDE_MARGIN &&
          y >= box.top - OUTSIDE_MARGIN && y <= box.bottom + OUTSIDE_MARGIN;
      };

      var gap = state.view ? false :
        (x >= Math.min(a.left, b.left) - OUTSIDE_MARGIN && x <= Math.max(a.right, b.right) + OUTSIDE_MARGIN &&
         y >= Math.min(a.top, b.top) - OUTSIDE_MARGIN && y <= Math.max(a.bottom, b.bottom) + OUTSIDE_MARGIN);

      if (near(a) || near(b) || gap) {
        setOpen(false);
        return;
      }
    }
  }

  function bindFrame(page) {
    var frame = frameOf(page);
    var doc = docOf(page);

    if (!frame || !doc || doc.__astreonBound) {
      return;
    }

    doc.__astreonBound = true;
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
          dropHighlight();
          syncPosition();
          state.chipMode = null;
          var swMark = pickEmoji(EMOJI.__switched);

          push("bot", pickVariant("switched", tx().switchedList(now)) + (swMark ? " " + swMark : ""));
          render();
        }
      }).observe(pages, { attributes: true, attributeFilter: ["class"] });
    }

    /* page change: the button disappears during the transition and the chat
       closes (history kept); on arrival it comes back and, if the chat was
       open, opens again */
    var nav = document.getElementById("page-navigation");
    var navSeen = nav ? !nav.classList.contains("hidden") : false;
    var away = false;
    var reopen = false;
    var failsafe = null;

    function comeBack() {
      clearTimeout(failsafe);

      if (!away) {
        return;
      }

      away = false;
      els.root.classList.remove("away");

      if (reopen && !state.editing) {
        setOpen(true);
      }

      reopen = false;
    }

    if (nav) {
      new MutationObserver(function () {
        var hidden = nav.classList.contains("hidden");

        if (!hidden) {
          navSeen = true;
          comeBack();
          return;
        }

        if (navSeen && !away) {
          away = true;
          reopen = state.open;
          dropHighlight();

          if (state.open) {
            setOpen(false);
          }

          els.root.classList.add("away");
          clearTimeout(failsafe);
          failsafe = setTimeout(comeBack, 6000);
        }
      }).observe(nav, { attributes: true, attributeFilter: ["class"] });
    }

    /* a modal window of the dashboard (add, edit, import, credits, confirm...)
       sends this message: the assistant goes behind it, like the page bar */
    window.addEventListener("message", function (event) {
      var data = event.data;

      if (!data || data.type !== "add-service-modal") {
        return;
      }

      if (event.source !== (frameOf(1) && frameOf(1).contentWindow) &&
          event.source !== (frameOf(2) && frameOf(2).contentWindow)) {
        return;
      }

      els.root.classList.toggle("modal-open", !!data.open);
    });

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
    els.root.classList.toggle("off", !isEnabled());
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
    script.onerror = function () { window.__astreonLoaded = false; };
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAssets);
  } else {
    loadAssets();
  }
})();
