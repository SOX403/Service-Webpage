/*
============================================================
  SERVICE WEBPAGE
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX

  Logo check (page side).

  Each page asks this module to load its service logos. The module
  only watches the images the page already draws (no extra request):
  when a logo fails to load, or has no valid address, the service is
  reported to the root page (index.html), which shows the notice.

  It cannot tell that a logo loads but is the wrong picture.
  Messages are accepted only from the root page of the same origin.
============================================================
*/

(function (global) {
  "use strict";

  var REPORT_TYPE = "service-webpage-logo-report";
  var HELLO_TYPE = "service-webpage-notices-hello";
  var FIX_TYPE = "service-webpage-logo-fix";
  var FIX_RESULT_TYPE = "service-webpage-logo-fix-result";

  var SETTLE_MS = 60;
  var GIVE_UP_MS = 10000;
  var MAX_REPORTED = 500;
  var MAX_ICON_CHARS = 4096;

  var match = /Page_(\d+)\//i.exec(global.location.pathname);
  var pageNumber = match ? parseInt(match[1], 10) : 1;

  var framed = global.parent && global.parent !== global;

  var generation = 0;
  var pending = 0;
  var broken = {};
  var settleTimer = null;
  var giveUpTimer = null;
  var fixHandler = null;
  var settled = false;

  function post(message) {
    if (!framed) {
      return;
    }

    try {
      global.parent.postMessage(message, "*");
    } catch (error) {
      /* The root page is not reachable: nothing to report to. */
    }
  }

  function report() {
    var list = Object.keys(broken)
      .slice(0, MAX_REPORTED)
      .map(function (id) {
        return broken[id];
      });

    settled = true;

    post({ type: REPORT_TYPE, page: pageNumber, broken: list });
  }

  function schedule() {
    global.clearTimeout(settleTimer);

    if (pending > 0) {
      return;
    }

    global.clearTimeout(giveUpTimer);

    settleTimer = global.setTimeout(report, SETTLE_MS);
  }

  /* Starts a new check: the images drawn before are no longer counted. */
  function reset() {
    generation += 1;
    pending = 0;
    broken = {};

    global.clearTimeout(settleTimer);
    global.clearTimeout(giveUpTimer);
  }

  /*
     Sets the logo of one service card and watches the result.
     counted: false for hidden services (they are not reported).
  */
  function track(image, id, label, src, rawIcon, counted) {
    var mine = generation;
    var finished = false;

    pending += 1;

    delete broken[id];

    global.clearTimeout(giveUpTimer);

    giveUpTimer = global.setTimeout(report, GIVE_UP_MS);

    function finish(isBroken) {
      if (finished) {
        return;
      }

      finished = true;

      if (mine !== generation) {
        return;
      }

      pending -= 1;

      if (isBroken && counted !== false) {
        broken[id] = {
          id: String(id),
          name: String(label),
          icon:
            typeof rawIcon === "string" && rawIcon.length <= MAX_ICON_CHARS
              ? rawIcon
              : ""
        };
      }

      schedule();
    }

    image.addEventListener("load", function () {
      finish(false);
    });

    image.addEventListener("error", function () {
      finish(true);
    });

    image.src = src;

    if (!src) {
      finish(true);
    }
  }

  function setFixHandler(handler) {
    fixHandler = typeof handler === "function" ? handler : null;
  }

  function fromRoot(event) {
    return (
      framed &&
      event.source === global.parent &&
      (event.origin === global.location.origin ||
        global.location.protocol === "file:")
    );
  }

  global.addEventListener("message", function (event) {
    var data = event.data;

    if (!data || typeof data !== "object" || !fromRoot(event)) {
      return;
    }

    if (data.type === HELLO_TYPE) {
      /* Before the first check ends there is nothing to say: the logos are
         still loading and an empty list would be wrong. */
      if (settled) {
        report();
      }

      if (global.FileSync && typeof global.FileSync.repostNotice === "function") {
        global.FileSync.repostNotice();
      }

      return;
    }

    if (data.type === FIX_TYPE) {
      var result = { ok: false, error: "logo.err.fix" };

      if (
        fixHandler &&
        typeof data.id === "string" &&
        typeof data.icon === "string" &&
        data.icon.length <= MAX_ICON_CHARS * 4
      ) {
        try {
          result = fixHandler(data.id, data.icon) || result;
        } catch (error) {
          result = { ok: false, error: "logo.err.fix" };
        }
      }

      post({
        type: FIX_RESULT_TYPE,
        page: pageNumber,
        requestId: typeof data.requestId === "string" ? data.requestId : "",
        id: data.id,
        ok: result.ok === true,
        error: typeof result.error === "string" ? result.error : ""
      });
    }
  });

  global.LogoCheck = {
    track: track,
    reset: reset,
    setFixHandler: setFixHandler
  };
})(window);
