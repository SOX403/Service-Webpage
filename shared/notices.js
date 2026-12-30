/*
============================================================
  SERVICE WEBPAGE
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX

  Notices (root page side).

  - One notice at a time, bottom left, from the most to the least
    important: first the red ones (saving / synchronisation, reported by
    shared/file-sync.js), then the orange one (logos that do not load,
    reported by shared/logo-check.js). The small x closes the notice and
    shows the next one.
  - A closed notice comes back when the problem changes or when the page
    is reloaded; it disappears by itself when the problem is solved.
  - When logos do not load the page shows, once after loading, a panel in
    the centre (the background is dimmed like in the other dialogs) with
    "Fix later" and "Edit". "Edit" opens one card per service: SAVE saves
    the new logo address and moves to the next card, x discards the change
    for that service.

  Messages are accepted only from the two page frames of the same origin.
  Everything shown is built with textContent (never innerHTML with text
  coming from a page).
============================================================
*/

(function (global) {
  "use strict";

  var SYNC_TYPE = "service-webpage-sync-notice";
  var REPORT_TYPE = "service-webpage-logo-report";
  var HELLO_TYPE = "service-webpage-notices-hello";
  var FIX_TYPE = "service-webpage-logo-fix";
  var FIX_RESULT_TYPE = "service-webpage-logo-fix-result";

  var MAX_TEXT = 600;
  var MAX_NAME = 200;
  var MAX_ICON = 4096;
  var MAX_LIST = 500;
  var FIX_TIMEOUT_MS = 4000;
  var PREVIEW_DELAY_MS = 350;
  var AUTO_OPEN_WAIT_MS = 6000;
  var AUTO_OPEN_DELAY_MS = 800;
  var CARD_GAP = 24;
  var CARD_MAX_WIDTH = 600;

  var options = { onModal: null };

  var state = {
    sync: { 1: "", 2: "" },
    syncDetail: { 1: "", 2: "" },
    detailOpen: {},
    reports: { 1: null, 2: null },
    dismissed: {},
    panelOpen: false,
    panelShown: false,
    pageModalOpen: false,
    session: null
  };

  var bannerHost = null;
  var layer = null;
  var layerView = "";
  var layerHideTimer = null;
  var autoTimer = null;
  var requestCounter = 0;
  var pendingRequests = {};
  var viewportElement = null;
  var trackElement = null;

  /* ---------- Helpers ---------- */

  function t(key, values) {
    if (global.I18N && typeof global.I18N.t === "function") {
      return global.I18N.t(key, values);
    }

    return key;
  }

  function h(tag, props, kids) {
    var element = document.createElement(tag);

    Object.keys(props || {}).forEach(function (name) {
      var value = props[name];

      if (name === "class") {
        element.className = value;
      } else if (name === "text") {
        element.textContent = value;
      } else if (name.slice(0, 2) === "on") {
        element.addEventListener(name.slice(2), value);
      } else {
        element.setAttribute(name, value);
      }
    });

    (kids || []).forEach(function (kid) {
      if (kid) {
        element.appendChild(kid);
      }
    });

    return element;
  }

  function warningIcon(size) {
    var wrap = h("span", { class: "swn-icon", "aria-hidden": "true" });

    wrap.innerHTML =
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 3 2 21h20L12 3Z"/><path d="M12 11v4"/>' +
      '<circle cx="12" cy="18.5" r="1" fill="currentColor" stroke="none"/></svg>';

    return wrap;
  }

  function frameFor(page) {
    return document.getElementById("page-" + page);
  }

  function pageOfSource(source) {
    for (var page = 1; page <= 2; page += 1) {
      var frame = frameFor(page);

      if (frame && frame.contentWindow === source) {
        return page;
      }
    }

    return 0;
  }

  function trustedOrigin(origin) {
    return origin === global.location.origin || global.location.protocol === "file:";
  }

  function targetOrigin() {
    return global.location.protocol === "file:" ? "*" : global.location.origin;
  }

  function modal(open) {
    if (typeof options.onModal === "function") {
      options.onModal(open);
    }
  }

  function focusPage() {
    try {
      for (var page = 1; page <= 2; page += 1) {
        var frame = frameFor(page);

        if (frame && frame.classList.contains("active")) {
          frame.contentWindow.focus();
          return;
        }
      }
    } catch (error) {
      /* Nothing to focus. */
    }
  }

  /* ---------- Data ---------- */

  function cleanText(value, max) {
    return typeof value === "string" ? value.slice(0, max) : "";
  }

  function logoList() {
    var list = [];

    [1, 2].forEach(function (page) {
      (state.reports[page] || []).forEach(function (item) {
        list.push({ page: page, id: item.id, name: item.name, icon: item.icon });
      });
    });

    return list;
  }

  /* Notices from the most to the least important. */
  function notices() {
    var items = [];
    var seen = {};

    [1, 2].forEach(function (page) {
      var text = state.sync[page];

      if (text && !seen[text]) {
        seen[text] = true;
        items.push({ kind: "sync", key: "sync:" + text, text: text, detail: state.syncDetail[page] || "" });
      }
    });

    var logos = logoList();

    if (logos.length) {
      items.push({
        kind: "logo",
        key:
          "logo:" +
          logos
            .map(function (item) {
              return item.page + "/" + item.id;
            })
            .join("|"),
        count: logos.length
      });
    }

    return items;
  }

  function currentNotice() {
    var items = notices();
    var alive = {};

    items.forEach(function (item) {
      alive[item.key] = true;
    });

    /* A notice that changed or was solved is forgotten: it can come back. */
    Object.keys(state.dismissed).forEach(function (key) {
      if (!alive[key]) {
        delete state.dismissed[key];
      }
    });

    Object.keys(state.detailOpen).forEach(function (key) {
      if (!alive[key]) {
        delete state.detailOpen[key];
      }
    });

    for (var index = 0; index < items.length; index += 1) {
      if (!state.dismissed[items[index].key]) {
        return items[index];
      }
    }

    return null;
  }

  /* ---------- Banner (bottom left) ---------- */

  function renderBanner() {
    var notice = currentNotice();

    bannerHost.textContent = "";

    if (!notice) {
      return;
    }

    /* The panel and the cards already show the logo notice. */
    if (notice.kind === "logo" && (state.panelOpen || state.session)) {
      return;
    }

    var close = h("button", {
      type: "button",
      class: "swn-x",
      "aria-label": t("notice.close"),
      text: "×",
      onclick: function () {
        state.dismissed[notice.key] = true;
        render();
      }
    });

    if (notice.kind === "sync") {
      var parts = [h("span", { text: notice.text })];

      if (notice.detail) {
        var opened = state.detailOpen[notice.key] === true;

        /* Same info button as the one of the add service dialog; it opens the detail under the text. */
        parts.push(
          h("button", {
            type: "button",
            class: "swn-info",
            "aria-label": t("notice.info"),
            "aria-expanded": opened ? "true" : "false",
            text: "!",
            onclick: function () {
              state.detailOpen[notice.key] = !opened;
              render();

              var again = bannerHost.querySelector(".swn-info");

              if (again) {
                again.focus();
              }
            }
          })
        );

        if (opened) {
          parts.push(
            h(
              "div",
              { class: "swn-detail" },
              notice.detail.split("\n").map(function (line) {
                return h("div", { text: line });
              })
            )
          );
        }
      }

      parts.push(close);

      bannerHost.appendChild(h("div", { class: "swn-banner swn-red", role: "status" }, parts));

      return;
    }

    bannerHost.appendChild(
      h("div", { class: "swn-banner swn-orange" }, [
        h(
          "button",
          {
            type: "button",
            class: "swn-banner-main",
            onclick: openPanel
          },
          [
            warningIcon(16),
            h("span", {
              text:
                notice.count === 1
                  ? t("logo.banner.one")
                  : t("logo.banner.many", { n: notice.count })
            })
          ]
        ),
        close
      ])
    );
  }

  /* ---------- Centre panel ---------- */

  function openPanel() {
    state.panelOpen = true;
    modal(true);
    render();
  }

  function closePanel() {
    state.panelOpen = false;

    if (!state.session) {
      modal(false);
      focusPage();
    }

    render();
  }

  function pageLabel(page) {
    return t("logo.page", { n: page });
  }

  function buildPanel() {
    var logos = logoList();

    var chips = h("div", { class: "swn-chips" });

    logos.forEach(function (item) {
      chips.appendChild(
        h("div", { class: "swn-chip" }, [
          h("span", { text: item.name }),
          h("span", { class: "swn-chip-page", text: pageLabel(item.page) })
        ])
      );
    });

    var edit = h("button", {
      type: "button",
      class: "swn-btn swn-primary",
      text: t("logo.edit"),
      onclick: startSession
    });

    var panel = h(
      "div",
      {
        class: "swn-panel",
        role: "alertdialog",
        "aria-modal": "true",
        "aria-label": t("logo.title")
      },
      [
        h("div", { class: "swn-head" }, [
          warningIcon(20),
          h("div", { class: "swn-title", text: t("logo.title") }),
          h("div", { class: "swn-pill", text: String(logos.length) })
        ]),
        h("p", { class: "swn-text", text: t("logo.text") }),
        chips,
        h("div", { class: "swn-buttons" }, [
          h("button", {
            type: "button",
            class: "swn-btn",
            text: t("logo.later"),
            onclick: closePanel
          }),
          edit
        ])
      ]
    );

    return { node: panel, focus: edit };
  }

  /* ---------- Correction cards ---------- */

  function startSession() {
    var items = logoList();

    if (!items.length) {
      closePanel();
      return;
    }

    state.session = {
      items: items,
      i: 0,
      status: items.map(function () {
        return "";
      }),
      vals: items.map(function (item) {
        return item.icon;
      }),
      loaded: items.map(function () {
        return false;
      }),
      errors: items.map(function () {
        return "";
      }),
      busy: false,
      done: false
    };

    state.panelOpen = false;
    modal(true);
    layerView = "";
    render();
  }

  function endSession() {
    state.session = null;
    modal(false);
    focusPage();
    render();
  }

  function previewUrl(value, page) {
    var text = String(value || "").trim();

    if (!text) {
      return "";
    }

    if (/^data:image\//i.test(text) || /^https?:\/\//i.test(text)) {
      return text;
    }

    if (/^[a-z][a-z0-9+.-]*:/i.test(text)) {
      return "";
    }

    try {
      return new URL(text, new URL("Page_" + page + "/", global.location.href)).href;
    } catch (error) {
      return "";
    }
  }

  function sessionDone() {
    var session = state.session;

    session.done = true;
    layerView = "";
    render();
  }

  function advance(index) {
    var session = state.session;

    if (index >= session.items.length - 1) {
      sessionDone();
      return;
    }

    session.i = index + 1;
    placeTrack();
    updateCardStates();
  }

  function discard(index) {
    var session = state.session;

    if (!session || session.busy) {
      return;
    }

    session.status[index] = "discarded";
    session.vals[index] = session.items[index].icon;
    session.loaded[index] = false;
    session.errors[index] = "";

    /* The card keeps the original address if the user comes back to it. */
    var input = cardInputs[index];

    if (input) {
      input.value = session.vals[index];
      refreshBox(index);
    }

    advance(index);
  }

  function save(index) {
    var session = state.session;

    if (!session || session.busy) {
      return;
    }

    var item = session.items[index];
    var frame = frameFor(item.page);

    session.busy = true;
    session.errors[index] = "";
    setCardBusy(index, true);

    requestCounter += 1;

    var requestId = "r" + requestCounter;

    var finish = function (result) {
      delete pendingRequests[requestId];

      if (!state.session || state.session !== session) {
        return;
      }

      session.busy = false;
      setCardBusy(index, false);

      if (result.ok) {
        session.status[index] = "saved";
        advance(index);
        return;
      }

      session.errors[index] = result.error ? t(result.error) : t("logo.err.fix");
      showCardError(index);
    };

    pendingRequests[requestId] = {
      finish: finish,
      timer: global.setTimeout(function () {
        if (pendingRequests[requestId]) {
          pendingRequests[requestId].finish({ ok: false, error: "logo.err.fix" });
        }
      }, FIX_TIMEOUT_MS)
    };

    try {
      frame.contentWindow.postMessage(
        {
          type: FIX_TYPE,
          requestId: requestId,
          id: item.id,
          icon: session.vals[index]
        },
        targetOrigin()
      );
    } catch (error) {
      pendingRequests[requestId].finish({ ok: false, error: "logo.err.fix" });
    }
  }

  var cardElements = [];
  var cardInputs = [];
  var cardBoxes = [];
  var cardErrors = [];
  var cardSaves = [];
  var previewTimers = [];
  var previewTokens = [];

  function refreshBox(index) {
    var session = state.session;
    var box = cardBoxes[index];

    if (!box) {
      return;
    }

    var loaded = session.loaded[index];

    box.className = "swn-box" + (loaded ? " swn-box-ok" : "");
    box.textContent = "";

    if (loaded) {
      var image = h("img", {
        alt: "",
        src: previewUrl(session.vals[index], session.items[index].page),
        referrerpolicy: "no-referrer"
      });

      box.appendChild(image);
    } else {
      box.appendChild(h("span", { "aria-hidden": "true", text: "?" }));
    }

    var label = cardElements[index].querySelector(".swn-label");

    if (label) {
      label.textContent = loaded ? t("logo.field.preview") : t("logo.field.broken");
      label.className = "swn-label" + (loaded ? " swn-label-ok" : "");
    }

    cardInputs[index].className = "swn-input" + (loaded ? " swn-input-ok" : "");
  }

  function probe(index) {
    var session = state.session;
    var value = session.vals[index];
    var url = previewUrl(value, session.items[index].page);

    previewTokens[index] = (previewTokens[index] || 0) + 1;

    var token = previewTokens[index];

    if (!url || value.trim() === session.items[index].icon) {
      session.loaded[index] = false;
      refreshBox(index);
      return;
    }

    var test = new Image();

    test.referrerPolicy = "no-referrer";

    test.onload = function () {
      if (state.session === session && previewTokens[index] === token) {
        session.loaded[index] = true;
        refreshBox(index);
      }
    };

    test.onerror = function () {
      if (state.session === session && previewTokens[index] === token) {
        session.loaded[index] = false;
        refreshBox(index);
      }
    };

    test.src = url;
  }

  function setCardBusy(index, busy) {
    if (cardSaves[index]) {
      cardSaves[index].disabled = busy;
    }
  }

  function showCardError(index) {
    if (cardErrors[index]) {
      cardErrors[index].textContent = state.session.errors[index];
    }
  }

  function buildCard(index) {
    var session = state.session;
    var item = session.items[index];
    var total = session.items.length;

    var box = h("div", { class: "swn-box" });
    var input = h("input", {
      type: "text",
      class: "swn-input",
      value: session.vals[index],
      spellcheck: "false",
      autocomplete: "off",
      "aria-label": t("logo.input"),
      oninput: function () {
        session.vals[index] = input.value;
        session.errors[index] = "";
        showCardError(index);
        global.clearTimeout(previewTimers[index]);
        previewTimers[index] = global.setTimeout(function () {
          probe(index);
        }, PREVIEW_DELAY_MS);
      },
      onkeydown: function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          save(index);
        }
      }
    });

    var error = h("div", { class: "swn-error", role: "alert" });
    var saveButton = h("button", {
      type: "button",
      class: "swn-btn swn-primary",
      text: t("edit.save"),
      onclick: function () {
        save(index);
      }
    });

    var dots = h("div", { class: "swn-dots", "aria-hidden": "true" });

    session.items.forEach(function (x, k) {
      dots.appendChild(h("span", { class: "swn-dot" + (k === index ? " swn-dot-on" : "") }));
    });

    var card = h(
      "div",
      { class: "swn-card", role: "dialog", "aria-label": item.name + " - " + pageLabel(item.page) },
      [
        h("div", { class: "swn-card-head" }, [
          h("div", { class: "swn-name", text: item.name }),
          h("div", { class: "swn-chip-page", text: pageLabel(item.page) }),
          h("div", { class: "swn-spacer" }),
          h("div", { class: "swn-counter", text: t("logo.counter", { n: index + 1, total: total }) }),
          h("button", {
            type: "button",
            class: "swn-close",
            "aria-label": t("logo.discard"),
            text: "×",
            onclick: function () {
              discard(index);
            }
          })
        ]),
        h("div", { class: "swn-label", text: t("logo.field.broken") }),
        h("div", { class: "swn-field" }, [box, input]),
        error,
        h("div", { class: "swn-card-foot" }, [dots, h("div", { class: "swn-spacer" }), saveButton])
      ]
    );

    cardElements[index] = card;
    cardInputs[index] = input;
    cardBoxes[index] = box;
    cardErrors[index] = error;
    cardSaves[index] = saveButton;

    return card;
  }

  function placeTrack() {
    if (!viewportElement || !trackElement || !state.session) {
      return;
    }

    var width = viewportElement.clientWidth || global.innerWidth;
    var cardWidth = Math.min(CARD_MAX_WIDTH, global.innerWidth - 32);

    viewportElement.style.setProperty("--swn-cw", cardWidth + "px");

    var shift = (width - cardWidth) / 2 - state.session.i * (cardWidth + CARD_GAP);

    trackElement.style.transform = "translateX(" + shift + "px)";
  }

  function updateCardStates() {
    var session = state.session;

    cardElements.forEach(function (card, index) {
      var current = index === session.i;

      card.classList.toggle("swn-card-off", !current);

      if (current) {
        card.removeAttribute("aria-hidden");
      } else {
        card.setAttribute("aria-hidden", "true");
      }

      Array.prototype.forEach.call(card.querySelectorAll("button, input"), function (control) {
        control.tabIndex = current ? 0 : -1;
      });
    });

    var focusTarget = cardInputs[session.i];

    /* The keyboard of a touch screen must not pop up at every swipe. */
    if (
      focusTarget &&
      global.matchMedia &&
      global.matchMedia("(pointer: fine)").matches
    ) {
      focusTarget.focus();
    }
  }

  function go(step) {
    var session = state.session;

    if (!session || session.busy) {
      return;
    }

    var total = session.items.length;

    session.i = (session.i + step + total) % total;
    placeTrack();
    updateCardStates();
  }

  function buildCards() {
    var session = state.session;

    cardElements = [];
    cardInputs = [];
    cardBoxes = [];
    cardErrors = [];
    cardSaves = [];

    previewTimers.forEach(function (timer) {
      global.clearTimeout(timer);
    });

    previewTimers = [];
    previewTokens = [];

    trackElement = h("div", { class: "swn-track" });

    session.items.forEach(function (item, index) {
      trackElement.appendChild(buildCard(index));
    });

    viewportElement = h("div", { class: "swn-viewport" }, [trackElement]);

    var startX = null;

    viewportElement.addEventListener("pointerdown", function (event) {
      if (event.target.closest("input, button")) {
        startX = null;
        return;
      }

      startX = event.clientX;
    });

    viewportElement.addEventListener("pointerup", function (event) {
      if (startX === null) {
        return;
      }

      var delta = event.clientX - startX;

      startX = null;

      if (Math.abs(delta) > 50) {
        go(delta < 0 ? 1 : -1);
      }
    });

    var wrapper = h("div", { class: "swn-cards" }, [
      h("button", {
        type: "button",
        class: "swn-arrow swn-arrow-left",
        "aria-label": t("logo.prev"),
        text: "‹",
        onclick: function () {
          go(-1);
        }
      }),
      h("button", {
        type: "button",
        class: "swn-arrow swn-arrow-right",
        "aria-label": t("logo.next"),
        text: "›",
        onclick: function () {
          go(1);
        }
      }),
      viewportElement,
      h("div", { class: "swn-hint", text: t("logo.hint") })
    ]);

    session.items.forEach(function (item, index) {
      refreshBox(index);
    });

    return wrapper;
  }

  function buildDone() {
    var session = state.session;
    var left = session.status.filter(function (status) {
      return status !== "saved";
    }).length;

    /*
       "Close" only closes the message. The services whose logo is still not
       fixed stay reported by the orange notice at the bottom left (the x of
       a card means "fix later" for that service).
    */
    var close = h("button", {
      type: "button",
      class: "swn-btn swn-primary",
      text: t("logo.close"),
      onclick: endSession
    });

    var box = h("div", { class: "swn-panel swn-done", role: "status" }, [
      left ? h("div", { class: "swn-title", text: t("logo.done") }) : null,
      h("p", {
        class: "swn-text",
        text: left ? t("logo.errors", { n: left }) : t("logo.fixed")
      }),
      close
    ]);

    return { node: box, focus: close };
  }

  /* ---------- Layer (dimmed background) ---------- */

  function showLayer(view, built) {
    global.clearTimeout(layerHideTimer);

    layer.textContent = "";
    layer.appendChild(built.node);
    layerView = view;

    layer.style.pointerEvents = "auto";

    global.requestAnimationFrame(function () {
      layer.classList.add("swn-on");

      if (built.focus) {
        built.focus.focus();
      }
    });
  }

  function hideLayer() {
    if (!layerView) {
      return;
    }

    layerView = "";
    layer.classList.remove("swn-on");
    layer.style.pointerEvents = "none";

    global.clearTimeout(layerHideTimer);

    layerHideTimer = global.setTimeout(function () {
      if (!layerView) {
        layer.textContent = "";
      }
    }, 300);
  }

  function renderLayer() {
    var session = state.session;

    if (session && session.done) {
      showLayer("done", buildDone());

      return;
    }

    if (session) {
      if (layerView !== "cards") {
        showLayer("cards", { node: buildCards(), focus: null });
        placeTrack();
        updateCardStates();
      }

      return;
    }

    if (state.panelOpen) {
      showLayer("panel", buildPanel());
      return;
    }

    hideLayer();
  }

  function render() {
    if (!bannerHost) {
      return;
    }

    renderBanner();
    renderLayer();
  }

  /* ---------- Opening the panel by itself (once after loading) ---------- */

  function maybeAutoOpen() {
    if (state.panelShown || state.pageModalOpen) {
      return;
    }

    var ready = state.reports[1] !== null && state.reports[2] !== null;

    if (!ready) {
      return;
    }

    state.panelShown = true;

    if (!logoList().length) {
      return;
    }

    global.setTimeout(function () {
      if (logoList().length && !state.pageModalOpen && !state.session) {
        openPanel();
      }
    }, AUTO_OPEN_DELAY_MS);
  }

  /* ---------- Messages ---------- */

  function handleMessage(event) {
    var data = event.data;

    if (!data || typeof data !== "object" || !trustedOrigin(event.origin)) {
      return;
    }

    var page = pageOfSource(event.source);

    if (!page) {
      return;
    }

    if (data.type === SYNC_TYPE) {
      state.sync[page] = cleanText(data.text, MAX_TEXT);
      state.syncDetail[page] = cleanText(data.detail, MAX_TEXT);
      render();
      return;
    }

    if (data.type === REPORT_TYPE) {
      var list = Array.isArray(data.broken) ? data.broken.slice(0, MAX_LIST) : [];

      state.reports[page] = list
        .filter(function (item) {
          return item && typeof item === "object" && typeof item.id === "string" && item.id;
        })
        .map(function (item) {
          return {
            id: item.id.slice(0, MAX_NAME),
            name: cleanText(item.name, MAX_NAME) || item.id.slice(0, MAX_NAME),
            icon: cleanText(item.icon, MAX_ICON)
          };
        });

      render();
      maybeAutoOpen();
      return;
    }

    if (data.type === FIX_RESULT_TYPE) {
      var request = pendingRequests[data.requestId];

      if (request) {
        global.clearTimeout(request.timer);
        request.finish({
          ok: data.ok === true,
          error: typeof data.error === "string" ? data.error : ""
        });
      }
    }
  }

  function onKey(event) {
    if (event.key === "Escape") {
      if (state.session && !state.session.done) {
        event.preventDefault();
        discard(state.session.i);
      } else if (state.session) {
        event.preventDefault();
        endSession();
      } else if (state.panelOpen) {
        event.preventDefault();
        closePanel();
      }

      return;
    }

    var inInput = event.target && event.target.closest && event.target.closest("input");

    if (state.session && !state.session.done && !inInput) {
      if (event.key === "ArrowLeft") {
        go(-1);
      } else if (event.key === "ArrowRight") {
        go(1);
      }
    }
  }

  /* ---------- Style ---------- */

  var STYLE = [
    ".swn-host{position:fixed;left:16px;bottom:16px;z-index:2100;max-width:calc(100vw - 32px);}",
    ".swn-banner{position:relative;box-sizing:border-box;}",
    ".swn-red{max-width:min(420px,calc(100vw - 32px));padding:8px 34px 8px 12px;border:1px solid rgba(255,120,100,.6);border-radius:8px;background:rgba(20,8,8,.88);color:#ffb4a8;font:12px/1.4 system-ui,sans-serif;}",
    ".swn-info{width:13px;height:13px;padding:0;box-sizing:border-box;position:relative;top:-1px;margin-left:5px;vertical-align:baseline;display:inline-block;border:1px solid currentColor;border-radius:50%;background:transparent;color:inherit;font:700 10px/11px Arial,'Liberation Sans',sans-serif;-webkit-text-fill-color:transparent;text-align:center;cursor:pointer;transition:background-color .2s ease,transform .2s ease;}",
    ".swn-info::after{content:'';position:absolute;inset:-1px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 13 13'%3E%3Cpath d='M7.057 7.92H5.934L5.777 3.12H7.213ZM5.777 10V8.682H7.184V10Z'/%3E%3C/svg%3E\") center / contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 13 13'%3E%3Cpath d='M7.057 7.92H5.934L5.777 3.12H7.213ZM5.777 10V8.682H7.184V10Z'/%3E%3C/svg%3E\") center / contain no-repeat;pointer-events:none;}",
    ".swn-info:hover{background:rgba(255,180,168,.14);transform:scale(1.06);}",
    ".swn-detail{margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,120,100,.35);font:inherit;color:rgba(255,180,168,.85);}",
    ".swn-detail div+div{margin-top:4px;}",
    ".swn-orange{border:1px solid rgba(255,198,107,.65);border-radius:12px;background:rgba(20,14,6,.9);color:#ffc66b;font:13px Oxanium,Consolas,monospace;}",
    ".swn-banner-main{display:flex;align-items:center;gap:8px;min-height:44px;box-sizing:border-box;padding:0 38px 0 16px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;}",
    ".swn-x{position:absolute;top:3px;right:3px;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:inherit;font:15px/1 system-ui,sans-serif;cursor:pointer;}",
    ".swn-icon{display:inline-flex;align-items:center;justify-content:center;color:#ffc66b;}",
    ".swn-layer{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;background:rgba(0,5,15,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);opacity:0;pointer-events:none;transition:opacity .25s ease;font-family:'Oxanium',Consolas,monospace;color:#e8faff;}",
    ".swn-layer.swn-on{opacity:1;}",
    ".swn-panel{box-sizing:border-box;width:min(680px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:28px;border-radius:18px;border:1px solid rgba(255,198,107,.5);background:linear-gradient(135deg,rgba(10,30,60,.92),rgba(3,12,30,.96));box-shadow:0 0 20px rgba(255,170,60,.14),0 0 60px rgba(0,100,255,.15);text-align:center;display:flex;flex-direction:column;align-items:center;gap:0;}",
    ".swn-done{width:min(360px,100%);border-color:rgba(120,220,255,.4);}",
    ".swn-done .swn-title{margin:0 0 18px;}",
    ".swn-head{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 18px;}",
    ".swn-title{font-family:'Orbitron',Consolas,monospace;font-size:15px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#c9f8ff;text-shadow:0 0 8px rgba(0,220,255,.55);}",
    ".swn-pill{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:22px;height:22px;padding:0 7px;border-radius:999px;background:rgba(255,198,107,.18);color:#ffc66b;font-family:'Oxanium',Consolas,monospace;font-size:12px;font-weight:600;line-height:1;text-box:trim-both cap alphabetic;}",
    ".swn-done .swn-text+.swn-btn{margin-top:25px;}",
    ".swn-text{margin:0;max-width:520px;font-family:'Oxanium',Consolas,monospace;font-size:13px;line-height:1.6;color:rgba(232,250,255,.85);}",
    ".swn-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-height:140px;overflow:auto;margin-top:16px;}",
    ".swn-chip{display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;border:1px solid rgba(120,220,255,.25);font-size:13px;}",
    ".swn-chip-page{padding-left:8px;border-left:1px solid rgba(120,220,255,.3);font-size:12px;color:rgba(200,235,255,.7);white-space:nowrap;}",
    ".swn-buttons{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:25px;}",
    ".swn-btn{min-width:120px;padding:11px 16px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05);color:rgba(232,250,255,.85);font-family:'Orbitron',Consolas,monospace;font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;}",
    ".swn-primary{border-color:rgba(0,210,255,.55);background:rgba(0,180,255,.14);color:#c9f8ff;box-shadow:0 0 12px rgba(0,180,255,.12);}",
    ".swn-btn:disabled{opacity:.5;cursor:default;}",
    ".swn-btn:focus-visible,.swn-x:focus-visible,.swn-banner-main:focus-visible,.swn-info:focus-visible,.swn-close:focus-visible,.swn-arrow:focus-visible,.swn-input:focus-visible{outline:2px solid #7ee8ff;outline-offset:2px;}",
    ".swn-cards{position:relative;width:100%;}",
    ".swn-viewport{position:relative;width:100%;height:290px;overflow:hidden;touch-action:pan-y;--swn-cw:600px;}",
    ".swn-track{position:absolute;left:0;top:10px;display:flex;gap:24px;transition:transform .35s ease;}",
    ".swn-card{flex:none;width:var(--swn-cw);box-sizing:border-box;padding:20px 24px;border-radius:18px;border:1px solid rgba(120,220,255,.45);background:linear-gradient(135deg,rgba(10,30,60,.94),rgba(3,12,30,.97));box-shadow:0 0 20px rgba(0,180,255,.15),0 0 60px rgba(0,100,255,.12);transition:opacity .35s ease;}",
    ".swn-card-off{opacity:.35;pointer-events:none;}",
    ".swn-card-head{display:flex;align-items:center;gap:12px;}",
    ".swn-name{font-family:'Orbitron',Consolas,monospace;font-size:15px;font-weight:700;letter-spacing:1px;color:#c9f8ff;text-shadow:0 0 8px rgba(0,220,255,.55);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}",
    ".swn-spacer{flex:1;}",
    ".swn-counter{font-size:13px;color:rgba(200,235,255,.8);white-space:nowrap;}",
    ".swn-close{width:44px;height:44px;margin:-8px -10px -8px 0;border:0;border-radius:10px;background:transparent;color:#e8faff;font:22px/1 system-ui,sans-serif;cursor:pointer;}",
    ".swn-label{margin-top:18px;font-size:11px;letter-spacing:.14em;color:#ffc66b;}",
    ".swn-label-ok{color:#7ee8ff;}",
    ".swn-field{display:flex;gap:12px;margin-top:6px;}",
    ".swn-box{width:44px;height:44px;flex:none;box-sizing:border-box;border-radius:10px;border:1px dashed rgba(255,198,107,.8);color:#ffc66b;display:flex;align-items:center;justify-content:center;overflow:hidden;}",
    ".swn-box-ok{border:1px solid rgba(126,232,255,.7);background:rgba(120,220,255,.1);}",
    ".swn-box img{width:100%;height:100%;object-fit:contain;padding:4px;box-sizing:border-box;}",
    ".swn-input{flex:1;min-width:0;min-height:44px;box-sizing:border-box;padding:0 12px;border-radius:10px;border:1px solid rgba(255,198,107,.7);background:rgba(5,15,35,.7);color:#e8faff;font:14px Oxanium,Consolas,monospace;}",
    ".swn-input-ok{border-color:rgba(126,232,255,.7);}",
    ".swn-error{min-height:16px;margin-top:6px;font-size:12px;color:#ffb4a8;}",
    ".swn-card-foot{display:flex;align-items:center;gap:12px;margin-top:6px;}",
    ".swn-dots{display:flex;gap:8px;}",
    ".swn-dot{width:10px;height:10px;border-radius:50%;background:rgba(200,235,255,.3);}",
    ".swn-dot-on{background:#ffc66b;}",
    ".swn-arrow{position:absolute;top:120px;z-index:2;width:56px;height:56px;border-radius:50%;border:1px solid rgba(120,220,255,.5);background:rgba(8,16,32,.92);color:#e8faff;font:22px/1 system-ui,sans-serif;cursor:pointer;}",
    ".swn-arrow-left{left:max(8px,calc(50% - 300px - 76px));}",
    ".swn-arrow-right{right:max(8px,calc(50% - 300px - 76px));}",
    ".swn-hint{margin-top:10px;text-align:center;font-size:12px;color:rgba(200,235,255,.7);}",
    "@media (max-width:760px){.swn-arrow{display:none;}.swn-panel{padding:22px 18px;}}",
    "@media (prefers-reduced-motion:reduce){.swn-layer,.swn-track,.swn-card{transition:none;}}"
  ].join("\n");

  /* ---------- Start ---------- */

  function init(initOptions) {
    options = initOptions || options;

    if (bannerHost) {
      return;
    }

    /* Same fonts (and same address) the pages already load for their own
       dialogs, so the panels look like the other modals of the dashboard. */
    var fonts = document.createElement("link");

    fonts.rel = "stylesheet";
    fonts.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700&family=Oxanium:wght@400;500;600&display=swap";
    document.head.appendChild(fonts);

    var style = document.createElement("style");

    style.textContent = STYLE;
    document.head.appendChild(style);

    bannerHost = h("div", { class: "swn-host" });
    layer = h("div", {
      class: "swn-layer",
      onclick: function (event) {
        if (event.target === layer && state.session && state.session.done) {
          endSession();
        }
      }
    });

    document.body.appendChild(layer);
    document.body.appendChild(bannerHost);

    global.addEventListener("resize", placeTrack);
    document.addEventListener("keydown", onKey);

    if (global.I18N && typeof global.I18N.onChange === "function") {
      global.I18N.onChange(function () {
        layerView = "";
        render();
      });
    }

    /* Pages that finished loading before this point send their state again. */
    [1, 2].forEach(function (page) {
      var frame = frameFor(page);

      if (!frame) {
        return;
      }

      var hello = function () {
        try {
          frame.contentWindow.postMessage({ type: HELLO_TYPE }, targetOrigin());
        } catch (error) {
          /* The page is not ready: it reports by itself when it is. */
        }
      };

      frame.addEventListener("load", hello);
      hello();
    });

    /* A page that never reports must not keep the panel from opening. */
    autoTimer = global.setTimeout(function () {
      if (state.reports[1] === null) {
        state.reports[1] = [];
      }

      if (state.reports[2] === null) {
        state.reports[2] = [];
      }

      maybeAutoOpen();
    }, AUTO_OPEN_WAIT_MS);

    render();
  }

  function setPageModalOpen(open) {
    state.pageModalOpen = open === true;

    if (!state.pageModalOpen) {
      maybeAutoOpen();
    }
  }

  global.addEventListener("message", handleMessage);

  global.Notices = {
    init: init,
    setPageModalOpen: setPageModalOpen
  };
})(window);
