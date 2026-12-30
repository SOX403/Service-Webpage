/*
============================================================
  SERVICE WEBPAGE - File synchronisation
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX
============================================================

  When the dashboard is served by the local server of
  system-monitor/stats_server.py (http://127.0.0.1:8765/), the
  state kept in IndexedDB is mirrored in a file on the PC:

    - on opening, the file is read and restores the state;
    - after every change, the file is rewritten (about 1 second later).

  The data therefore survive any cleaning of the browser's site data.

  The browser keeps one idle connection open to the server, shared by all
  its tabs and pages (server-sent events, no timers and no periodic
  requests): when another browser (or tab) saves a newer version the server
  tells the pages at once and each page loads it by itself, only at that
  moment. One connection per browser keeps the number of connections under
  the limit that browsers set for each address. The update
  is postponed while you are editing or typing, and a notice is shown when
  it cannot be applied or when the server cannot be reached.

  When the page is opened from a file (file://) or from any other
  server, this script does nothing and the dashboard works as before.
============================================================
*/

(function () {
  "use strict";

  var DB_NAME = "ServiceWebpageDB";
  var STORE = "dashboardState";
  var API_PATH = "/api/state/";
  var SCHEMA = 1;

  var PUSH_DELAY_MS = 800;
  var RETRY_DELAY_MS = 10000;
  var PULL_TIMEOUT_MS = 3000;
  var PUSH_TIMEOUT_MS = 15000;
  var BLOCKED_RETRY_MS = 10000;

  /* automatic update from the file */
  var EVENTS_PATH = "/api/events";
  var EVENTS_LOCK = "service-webpage-events";
  var EVENTS_CHANNEL = "service-webpage-events";
  var STREAM_FAILS_BEFORE_NOTICE = 3;
  var RECONNECT_BASE_MS = 3000;
  var RECONNECT_MAX_MS = 30000;
  var AUTO_RELOAD_WINDOW_MS = 60000;
  var AUTO_RELOAD_MAX = 8;

  var served =
    location.protocol === "http:" &&
    (location.hostname === "127.0.0.1" || location.hostname === "localhost");

  var nativePut =
    typeof IDBObjectStore !== "undefined" ? IDBObjectStore.prototype.put : null;

  var pageId = null;
  var syncKeys = [];
  var metaKey = "";
  var db = null;

  var changeCounter = 0;
  var needsPush = false;
  var pushTimer = null;
  var pushing = false;
  var pushAgain = false;
  var disabled = false;
  var hookInstalled = false;
  var lastRevision = 0;
  var lastSerialized = null;
  var badge = null;

  /*
     True when the browser state could not be compared with the file (server
     unreachable on opening) and this browser has never synchronised before:
     its content may be only the default state of an emptied browser, so
     nothing is written to the file until the file has been read.
  */
  var blocked = false;
  var retryPullTimer = null;
  var hasSynced = false;

  var currentStatus = "ok";
  var updateNotice = "";
  /* technical reason of the last saving problem ("HTTP 409 · code"); empty = no answer from the server */
  var techDetail = "";
  var lastDetail = "";
  var stream = null;
  var streamTimer = null;
  var streamFailures = 0;
  var streamWanted = false;
  /*
     One connection for the whole browser: the first page that gets the lock
     is the listener, the others receive its messages through a
     BroadcastChannel. A browser limits the connections to one address (6),
     so a connection per page would block loading when several tabs are open.
  */
  var channel = null;
  var leader = false;
  var leadershipRequested = false;
  var releaseLeadership = null;
  var pendingRemote = false;
  var checkingRemote = false;
  /* the server refused a write because the file is newer (409) */
  var conflictState = false;
  var deferredBound = false;


  /* ---------- IndexedDB helpers (own connection, original put) ---------- */

  function openDb() {
    return new Promise(function (resolve, reject) {
      var request = indexedDB.open(DB_NAME);

      request.onupgradeneeded = function (event) {
        var database = event.target.result;

        if (!database.objectStoreNames.contains(STORE)) {
          database.createObjectStore(STORE);
        }
      };

      request.onsuccess = function () {
        var database = request.result;

        /* Never block a schema upgrade requested by the page itself. */
        database.onversionchange = function () {
          database.close();

          if (db === database) {
            db = null;
          }
        };

        /* Closed by the browser (site data cleared): reopen on next use. */
        database.onclose = function () {
          if (db === database) {
            db = null;
          }
        };

        resolve(database);
      };

      request.onerror = function () {
        reject(request.error || new Error("Unable to open IndexedDB."));
      };
    });
  }

  function ensureDb() {
    if (db) {
      return Promise.resolve(db);
    }

    return openDb().then(function (database) {
      db = database;

      return database;
    });
  }

  function idbGet(key) {
    return new Promise(function (resolve, reject) {
      var request = db.transaction(STORE, "readonly").objectStore(STORE).get(key);

      request.onsuccess = function () {
        resolve(request.result);
      };

      request.onerror = function () {
        reject(request.error);
      };
    });
  }

  function idbPutAll(values, deleteKeys) {
    return new Promise(function (resolve, reject) {
      var transaction = db.transaction(STORE, "readwrite");
      var store = transaction.objectStore(STORE);

      Object.keys(values).forEach(function (key) {
        nativePut.call(store, values[key], key);
      });

      (deleteKeys || []).forEach(function (key) {
        store.delete(key);
      });

      transaction.oncomplete = function () {
        resolve();
      };

      transaction.onerror = transaction.onabort = function () {
        reject(transaction.error || new Error("IndexedDB write failed."));
      };
    });
  }

  function saveMeta(meta) {
    var values = {};

    values[metaKey] = meta;

    return idbPutAll(values, []);
  }

  function readEntries() {
    var entries = {};

    return Promise.all(
      syncKeys.map(function (key) {
        return idbGet(key).then(function (value) {
          if (value !== undefined) {
            entries[key] = value;
          }
        });
      })
    ).then(function () {
      return entries;
    });
  }


  /* ---------- Status badge (only when something is wrong) ---------- */

  function translate(key, fallback) {
    try {
      if (window.I18N && typeof window.I18N.t === "function") {
        var text = window.I18N.t(key);

        if (text && text !== key) {
          return text;
        }
      }
    } catch (error) {
      /* fallback below */
    }

    return fallback;
  }

  function statusText(status) {
    if (status === "offline") {
      return translate(
        "sync.offline",
        "The changes could not be saved: they will not be available in other browsers."
      );
    }

    if (status === "refused") {
      return translate(
        "sync.refused",
        "Changes rejected: the server did not accept the save."
      );
    }

    if (status === "conflict") {
      return translate(
        "sync.conflict",
        "The file was changed elsewhere: reload the page to avoid overwriting newer data."
      );
    }

    if (status === "pending") {
      return translate(
        "sync.pending",
        "One or more changes were made in another browser. " +
        "Synchronisation will run automatically as soon as edit mode is closed."
      );
    }

    if (status === "noupdates") {
      return translate(
        "sync.noupdates",
        "Automatic updates paused: changes from other browsers are not synchronised."
      );
    }

    if (status === "updateread") {
      return translate(
        "sync.updateread",
        "Automatic update failed: the updated data could not be read from the " +
        "server. Reload the page; if it happens again, restart the local server."
      );
    }

    if (status === "updateloop") {
      return translate(
        "sync.updateloop",
        "Automatic update stopped: too many updates in a short time (possible " +
        "loop). Reload the page by hand; if it happens again, report the problem."
      );
    }

    if (status === "updateapply") {
      return translate(
        "sync.updateapply",
        "Automatic update failed: the received data could not be stored in the " +
        "browser (storage full or site data blocked). Free up space or check the " +
        "site settings, then reload the page."
      );
    }

    return "";
  }

  var lastText = "";

  /*
     Detail shown behind the info button of the notice: the technical reason
     and, when useful, what to do. Only for the saving problems and for the
     paused automatic update.
  */
  function detailText(status) {
    var kind = statusText(status) ? status : updateNotice;
    var tech = "";
    var advice = "";

    if (kind === "offline") {
      tech = techDetail || translate("sync.detail.network", "connection to the local server failed.");
      advice = translate(
        "sync.advice.server",
        "Check that the local server (Service Webpage Stats task) is running and restart it if needed."
      );
    }
    else if (kind === "refused") {
      tech = techDetail;
      advice =
        techDetail.indexOf("refused_empty_state") >= 0
          ? translate(
              "sync.advice.empty",
              "The save contained no data, so the server kept the data already saved."
            )
          : "";
    }
    else if (kind === "noupdates") {
      tech = translate("sync.detail.noresponse", "the local server is not responding.");
      advice = translate(
        "sync.advice.noupdates",
        "Check that the local server (Service Webpage Stats task) is running and restart it if needed; the connection resumes by itself."
      );
    }
    else {
      return "";
    }

    return (
      translate("sync.detail", "Detail") + ": " + (tech || "-") + (advice ? "\n" + advice : "")
    );
  }

  function isFramed() {
    return window.parent && window.parent !== window;
  }

  function postNotice() {
    try {
      window.parent.postMessage(
        { type: "service-webpage-sync-notice", page: pageId, text: lastText, detail: lastDetail },
        "*"
      );
    } catch (error) {
      /* The root page is not reachable. */
    }
  }

  function setStatus(status) {
    currentStatus = status;

    if (status === "off") {
      updateNotice = "";
    }

    document.documentElement.setAttribute("data-file-sync", status);

    var text = statusText(status) || statusText(updateNotice);

    /*
       Inside the dashboard (index.html) the notice is shown by the root page,
       which keeps one notice at a time and can close it. The page only reports
       its text. Opened on its own, the page draws the badge itself.
    */
    if (isFramed()) {
      lastText = text || "";
      lastDetail = text ? detailText(status) : "";

      postNotice();

      if (badge) {
        badge.style.display = "none";
      }

      return;
    }

    if (!text) {
      if (badge) {
        badge.style.display = "none";
      }

      return;
    }

    if (!document.body) {
      return;
    }

    if (!badge) {
      badge = document.createElement("div");
      badge.setAttribute("role", "status");
      badge.style.cssText =
        "position:fixed;left:12px;bottom:12px;max-width:min(420px,calc(100vw - 24px));" +
        "padding:8px 12px;border:1px solid rgba(255,120,100,.6);border-radius:8px;" +
        "background:rgba(20,8,8,.88);color:#ffb4a8;font:12px/1.4 system-ui,sans-serif;" +
        "z-index:2147483000;pointer-events:none;";
      document.body.appendChild(badge);
    }

    badge.textContent = text;
    badge.style.display = "block";
  }

  /*
     Notice about the automatic update (pending, noupdates, updateread,
     updateloop, updateapply).
     It is shown together with, and never hides, the saving statuses above.
  */
  function setUpdateNotice(name) {
    if (updateNotice === name) {
      return;
    }

    updateNotice = name;
    setStatus(currentStatus);
  }


  /* ---------- Reading the file ---------- */

  function validRemote(data) {
    return (
      data &&
      typeof data === "object" &&
      data.schema === SCHEMA &&
      data.page === pageId &&
      data.entries &&
      typeof data.entries === "object"
    );
  }

  function fetchRemote() {
    var controller =
      typeof AbortController !== "undefined" ? new AbortController() : null;

    var timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, PULL_TIMEOUT_MS)
      : null;

    return fetch(API_PATH + pageId, {
      cache: "no-store",
      credentials: "same-origin",
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        clearTimeout(timer);

        if (!response.headers.get("X-Service-Webpage-Api")) {
          return { status: "unavailable" };
        }

        if (response.status === 404) {
          return { status: "missing" };
        }

        if (!response.ok) {
          return { status: "offline", detail: "HTTP " + response.status };
        }

        return response.json().then(function (data) {
          return validRemote(data)
            ? { status: "ok", data: data }
            : { status: "offline" };
        });
      })
      .catch(function () {
        clearTimeout(timer);

        return { status: "offline" };
      });
  }

  function applyRemote(data) {
    var values = {};
    var missing = [];

    syncKeys.forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(data.entries, key)) {
        values[key] = data.entries[key];
      }
      else {
        missing.push(key);
      }
    });

    return idbPutAll(values, missing);
  }


  /* ---------- Writing the file ---------- */

  function schedulePush(delay) {
    if (disabled || blocked) {
      return;
    }

    clearTimeout(pushTimer);

    pushTimer = setTimeout(function () {
      push(false);
    }, delay);
  }

  function push(useKeepalive) {
    if (disabled || blocked) {
      return Promise.resolve();
    }

    if (pushing) {
      pushAgain = true;

      return Promise.resolve();
    }

    pushing = true;

    var counterAtStart = changeCounter;

    return ensureDb()
      .then(readEntries)
      .then(function (entries) {
        var serialized = JSON.stringify(entries);

        if (serialized === lastSerialized) {
          needsPush = changeCounter !== counterAtStart;

          return saveMeta({
            dirty: needsPush,
            localSavedAt: Date.now(),
            revision: lastRevision,
            hasSynced: true
          }).then(function () {
            setStatus("ok");
          });
        }

        var savedAt = Date.now();

        var body = JSON.stringify({
          schema: SCHEMA,
          page: pageId,
          savedAt: savedAt,
          baseRevision: lastRevision,
          entries: entries
        });

        var options = {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Service-Webpage": "1"
          },
          body: body,
          cache: "no-store",
          credentials: "same-origin"
        };

        if (typeof AbortController === "function") {
          var controller = new AbortController();

          options.signal = controller.signal;
          setTimeout(function () {
            controller.abort();
          }, PUSH_TIMEOUT_MS);
        }

        /* keepalive requests are limited to 64 KiB (bytes, not characters) */
        if (useKeepalive && new TextEncoder().encode(body).length < 60000) {
          options.keepalive = true;
        }

        return fetch(API_PATH + pageId, options).then(function (response) {
          if (!response.headers.get("X-Service-Webpage-Api")) {
            disabled = true;
            setStatus("off");

            return null;
          }

          if (response.status === 409) {
            return response.json().then(function (info) {
              techDetail =
                "HTTP 409" +
                (info && typeof info.error === "string" && /^[a-z_]{1,40}$/.test(info.error)
                  ? " · " + info.error
                  : "");

              if (info && info.error === "revision_conflict") {
                setStatus("conflict");
                conflictState = true;
                pendingRemote = true;
                setTimeout(tryDeferred, 0);
              }
              else {
                setStatus("refused");
              }

              return null;
            }).catch(function () {
              techDetail = "HTTP 409";
              setStatus("refused");

              return null;
            });
          }

          if (response.status >= 400 && response.status < 500) {
            /* permanent refusal (invalid or too large): do not retry */
            techDetail = "HTTP " + response.status;
            setStatus("refused");

            return null;
          }

          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }

          return response.json().then(function (info) {
            lastRevision = info.revision;
            lastSerialized = serialized;
            conflictState = false;
            needsPush = changeCounter !== counterAtStart;

            return saveMeta({
              dirty: needsPush,
              localSavedAt: savedAt,
              revision: lastRevision,
              hasSynced: true
            }).then(function () {
              setStatus("ok");

              if (needsPush) {
                schedulePush(PUSH_DELAY_MS);
              }
            });
          });
        });
      })
      .catch(function (error) {
        techDetail =
          error && /^HTTP \d{3}$/.test(String(error.message)) ? error.message : "";
        setStatus("offline");

        /* no timers in hidden tabs: resume() runs when the tab is visible */
        if (document.visibilityState === "visible") {
          schedulePush(RETRY_DELAY_MS);
        }
      })
      .then(function () {
        pushing = false;

        if (pushAgain) {
          pushAgain = false;
          schedulePush(0);
        }
        else if (pendingRemote) {
          /* an update was waiting for this saving to finish */
          setTimeout(tryDeferred, 0);
        }
      });
  }

  function noteChange() {
    changeCounter++;
    needsPush = true;

    if (db) {
      saveMeta({
        dirty: true,
        localSavedAt: Date.now(),
        revision: lastRevision,
        hasSynced: !blocked
      }).catch(function () {});
    }

    schedulePush(PUSH_DELAY_MS);
  }

  function installHook() {
    if (hookInstalled || !nativePut) {
      return;
    }

    hookInstalled = true;

    IDBObjectStore.prototype.put = function (value, key) {
      var request = nativePut.apply(this, arguments);

      try {
        if (
          this.name === STORE &&
          this.transaction.db.name === DB_NAME &&
          syncKeys.indexOf(key) !== -1
        ) {
          noteChange();
        }
      }
      catch (error) {
        /* the hook must never break a write */
      }

      return request;
    };

    window.addEventListener("pagehide", function () {
      if (needsPush) {
        clearTimeout(pushTimer);
        push(true);
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        clearTimeout(retryPullTimer);

        if (needsPush) {
          clearTimeout(pushTimer);
          push(true);
        }
      }
      else {
        resume();
        streamFailures = 0;
        openStream();
        tryDeferred();
      }
    });

    window.addEventListener("online", function () {
      resume();
      streamFailures = 0;
      openStream();
    });
  }

  function resume() {
    if (disabled) {
      return;
    }

    if (blocked) {
      tryUnblock();
    }
    else if (needsPush) {
      schedulePush(0);
    }
  }

  /*
     Blocked mode: the file could not be read on opening and this browser
     has no synchronisation history. Read the file as soon as it answers;
     the local content is kept aside before being replaced.
  */
  function scheduleUnblock() {
    clearTimeout(retryPullTimer);

    if (document.visibilityState !== "visible") {
      return;
    }

    retryPullTimer = setTimeout(tryUnblock, BLOCKED_RETRY_MS);
  }

  function tryUnblock() {
    if (!blocked || disabled) {
      return;
    }

    clearTimeout(retryPullTimer);

    fetchRemote().then(function (remote) {
      if (!blocked) {
        return null;
      }

      if (remote.status === "unavailable") {
        disabled = true;
        setStatus("off");

        return null;
      }

      if (remote.status === "offline") {
        scheduleUnblock();

        return null;
      }

      if (remote.status === "missing") {
        blocked = false;
        needsPush = true;
        lastRevision = 0;
        schedulePush(PUSH_DELAY_MS);
        openStream();

        return null;
      }

      return readEntries()
        .then(function (entries) {
          var values = {};

          values[pageId + "_unsyncedBackup"] = {
            savedAt: Date.now(),
            entries: entries
          };

          return idbPutAll(values, []);
        })
        .then(function () {
          return applyRemote(remote.data);
        })
        .then(function () {
          return saveMeta({
            dirty: false,
            localSavedAt: remote.data.savedAt || 0,
            revision: remote.data.revision || 0,
            hasSynced: true
          });
        })
        .then(function () {
          location.reload();
        });
    }).catch(function () {
      scheduleUnblock();
    });
  }


  /* ---------- Automatic update from the file ---------- */

  /*
     True while the user is editing or typing: the page must not be reloaded
     under their hands, so the update is postponed and a notice is shown.
  */
  function userBusy() {
    var body = document.body;

    if (body && body.classList.contains("edit-mode")) {
      return true;
    }

    var element = document.activeElement;

    if (!element || element === body || element === document.documentElement) {
      return false;
    }

    var tag = (element.tagName || "").toLowerCase();

    if (tag === "textarea" || tag === "select" || element.isContentEditable) {
      return true;
    }

    if (tag === "input") {
      var type = (element.getAttribute("type") || "text").toLowerCase();

      return (
        ["button", "checkbox", "radio", "range", "submit", "reset", "file", "color", "image"]
          .indexOf(type) === -1
      );
    }

    return false;
  }

  /*
     Safety net against an endless reload loop (for instance if the page
     itself rewrote its state at every start): at most AUTO_RELOAD_MAX
     automatic reloads in AUTO_RELOAD_WINDOW_MS. When the counter cannot be
     kept, no automatic reload is made.
  */
  function autoReloadAllowed() {
    try {
      var key = "_fileSyncReloads_" + pageId;
      var now = Date.now();
      var list = JSON.parse(sessionStorage.getItem(key) || "[]").filter(function (time) {
        return typeof time === "number" && now - time < AUTO_RELOAD_WINDOW_MS;
      });

      if (list.length >= AUTO_RELOAD_MAX) {
        return false;
      }

      list.push(now);
      sessionStorage.setItem(key, JSON.stringify(list));

      return true;
    }
    catch (error) {
      return false;
    }
  }

  function applyAndReload(data) {
    return applyRemote(data)
      .then(function () {
        return saveMeta({
          dirty: false,
          localSavedAt: data.savedAt || 0,
          revision: data.revision || 0,
          hasSynced: true
        });
      })
      .then(function () {
        lastRevision = data.revision || 0;
        location.reload();
      });
  }

  function sameValue(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }

  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  /*
     Three-way merge of one value: base = the file as this browser last saw
     it, local = this browser now, remote = the file now. Changes that do not
     touch the same place are combined; arrays and single values count as one
     place. When both sides changed the same place differently the value of
     this browser (the last one saved) is kept and "clash" is set, so that the
     other value can be put aside.
  */
  function merge3(base, local, remote, key, parentKey) {
    /*
       A service with no saved visibility is shown: the page writes
       "true" for it when it saves. That value is the default, not a choice
       of this browser, so it never wins over the other browser's value.
    */
    if (parentKey === "visibility" && base === undefined) {
      if (local === true && remote !== undefined) {
        return { ok: true, value: remote };
      }

      if (remote === true && local !== undefined) {
        return { ok: true, value: local };
      }
    }

    if (sameValue(local, base)) {
      return { ok: true, value: remote };
    }

    if (sameValue(remote, base) || sameValue(local, remote)) {
      return { ok: true, value: local };
    }

    if (isPlainObject(local) && isPlainObject(remote) && (isPlainObject(base) || base === undefined)) {
      var baseObject = base || {};
      var result = {};
      var keys = {};

      [baseObject, local, remote].forEach(function (object) {
        Object.keys(object).forEach(function (key) {
          keys[key] = true;
        });
      });

      var names = Object.keys(keys);
      var clash = false;

      for (var i = 0; i < names.length; i++) {
        var merged = merge3(baseObject[names[i]], local[names[i]], remote[names[i]], names[i], key);

        if (merged.clash) {
          clash = true;
        }

        if (merged.value !== undefined) {
          result[names[i]] = merged.value;
        }
      }

      return { ok: true, value: result, clash: clash };
    }

    return { ok: true, value: local, clash: true };
  }

  /*
     The server refused a write because the file is newer. The changes of the
     two browsers are merged, the merged state is kept as local data to be
     saved, and the page reloads to show it. Where both browsers changed the
     same place the last one saved wins; the value of the other browser is
     kept in the browser under "<page>_conflictBackup".
  */
  function resolveConflict() {
    if (checkingRemote || disabled || blocked || !pageId || pushing) {
      return;
    }

    if (userBusy()) {
      setUpdateNotice("pending");

      return;
    }

    checkingRemote = true;

    fetchRemote()
      .then(function (remote) {
        if (remote.status !== "ok" || (remote.data.revision || 0) <= lastRevision) {
          return null;
        }

        var base = null;

        try {
          base = lastSerialized ? JSON.parse(lastSerialized) : null;
        }
        catch (error) {
          base = null;
        }

        if (!base) {
          return null;
        }

        return readEntries().then(function (entries) {
          var values = {};
          var missing = [];
          var clash = false;

          for (var i = 0; i < syncKeys.length; i++) {
            var key = syncKeys[i];
            var merged = merge3(base[key], entries[key], remote.data.entries[key], key, "");

            if (merged.clash) {
              clash = true;
            }

            if (merged.value === undefined) {
              missing.push(key);
            }
            else {
              values[key] = merged.value;
            }
          }

          if (!autoReloadAllowed()) {
            setUpdateNotice("updateloop");

            return null;
          }

          if (clash) {
            values[pageId + "_conflictBackup"] = {
              savedAt: Date.now(),
              revision: remote.data.revision || 0,
              entries: remote.data.entries
            };
          }

          return idbPutAll(values, missing)
            .then(function () {
              return saveMeta({
                dirty: true,
                localSavedAt: Date.now(),
                revision: remote.data.revision || 0,
                hasSynced: true
              });
            })
            .then(function () {
              location.reload();
            });
        });
      })
      .catch(function () {
        setUpdateNotice("updateapply");
      })
      .then(function () {
        checkingRemote = false;
      });
  }

  /*
     A newer revision is announced by the server. When the user is not busy
     the file is read again (never trust the announcement alone), checked
     and applied, then the page reloads to show it.
  */
  function tryDeferred() {
    if (!pendingRemote || checkingRemote || disabled || blocked || !pageId) {
      return;
    }

    /* a hidden tab is updated when it is shown again */
    if (document.visibilityState !== "visible") {
      return;
    }

    /* the saving was refused because the file is newer: try to merge */
    if (conflictState && !pushing) {
      resolveConflict();

      return;
    }

    /* local changes not yet saved: the saving itself reports a conflict */
    if (pushing || needsPush) {
      return;
    }

    if (userBusy()) {
      setUpdateNotice("pending");

      return;
    }

    pendingRemote = false;
    checkingRemote = true;

    fetchRemote()
      .then(function (remote) {
        if (disabled) {
          return null;
        }

        if (remote.status === "unavailable") {
          disabled = true;
          closeStream();
          giveUpLeadership();
          setStatus("off");

          return null;
        }

        if (remote.status === "offline") {
          setUpdateNotice("updateread");

          return null;
        }

        if (remote.status !== "ok") {
          return null;
        }

        if ((remote.data.revision || 0) <= lastRevision) {
          setUpdateNotice("");

          return null;
        }

        /* a local change appeared while the file was being read */
        if (pushing || needsPush) {
          pendingRemote = true;

          return null;
        }

        if (!autoReloadAllowed()) {
          setUpdateNotice("updateloop");

          return null;
        }

        return applyAndReload(remote.data);
      })
      .catch(function () {
        setUpdateNotice("updateapply");
      })
      .then(function () {
        checkingRemote = false;

        /* announcements received meanwhile are served by one more check */
        if (pendingRemote) {
          tryDeferred();
        }
      });
  }

  function handleEvent(event) {
    var info = null;

    try {
      info = JSON.parse(event.data);
    }
    catch (error) {
      return;
    }

    if (
      !info ||
      info.page !== pageId ||
      typeof info.revision !== "number" ||
      !isFinite(info.revision)
    ) {
      return;
    }

    if (info.revision <= lastRevision) {
      if (updateNotice === "pending") {
        setUpdateNotice("");
      }

      return;
    }

    pendingRemote = true;
    tryDeferred();
  }

  function closeStream() {
    clearTimeout(streamTimer);

    if (stream) {
      try {
        stream.close();
      }
      catch (error) {
        /* ignored */
      }

      stream = null;
    }
  }

  function scheduleReconnect() {
    clearTimeout(streamTimer);

    if (!streamWanted || disabled || !leader) {
      return;
    }

    var delay = Math.min(
      RECONNECT_BASE_MS * Math.pow(2, Math.max(0, streamFailures - 1)),
      RECONNECT_MAX_MS
    );

    streamTimer = setTimeout(openStream, delay);
  }

  function openStream() {
    clearTimeout(streamTimer);

    if (
      stream ||
      !leader ||
      !streamWanted ||
      disabled ||
      blocked ||
      !pageId ||
      typeof EventSource !== "function"
    ) {
      return;
    }

    var source;

    try {
      source = new EventSource(EVENTS_PATH, { withCredentials: false });
    }
    catch (error) {
      streamFailures++;
      setUpdateNotice("noupdates");
      broadcast({ t: "down" });

      return;
    }

    stream = source;

    source.onopen = function () {
      if (stream !== source) {
        return;
      }

      streamFailures = 0;

      if (updateNotice === "noupdates") {
        setUpdateNotice("");
      }

      broadcast({ t: "up" });
    };

    source.addEventListener("revision", function (event) {
      if (stream === source) {
        /* the other pages of this browser get the same message */
        broadcast({ t: "rev", data: event.data });
        handleEvent(event);
      }
    });

    source.onerror = function () {
      if (stream !== source) {
        return;
      }

      /* own backoff instead of the browser's endless fixed-interval retry */
      closeStream();
      streamFailures++;

      if (streamFailures >= STREAM_FAILS_BEFORE_NOTICE) {
        setUpdateNotice("noupdates");
        broadcast({ t: "down" });
      }

      scheduleReconnect();
    };
  }

  /* a postponed update is retried when the user stops editing or typing */
  function bindDeferredTriggers() {
    if (deferredBound) {
      return;
    }

    deferredBound = true;

    document.addEventListener("focusout", function () {
      if (pendingRemote) {
        setTimeout(tryDeferred, 0);
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      new MutationObserver(function () {
        if (pendingRemote) {
          tryDeferred();
        }
      }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  function startStream() {
    if (disabled) {
      return;
    }

    streamWanted = true;
    bindDeferredTriggers();
    openChannel();
    requestLeadership();
  }

  function broadcast(message) {
    if (channel) {
      try {
        channel.postMessage(message);
      }
      catch (error) {
        /* ignored */
      }
    }
  }

  /* messages from the page that holds the connection */
  function openChannel() {
    if (channel || typeof BroadcastChannel !== "function") {
      return;
    }

    try {
      channel = new BroadcastChannel(EVENTS_CHANNEL);
    }
    catch (error) {
      channel = null;

      return;
    }

    channel.onmessage = function (event) {
      var message = event.data;

      if (!message || typeof message !== "object") {
        return;
      }

      if (message.t === "rev" && !leader && typeof message.data === "string") {
        handleEvent({ data: message.data });
      }
      else if (message.t === "down" && !leader) {
        setUpdateNotice("noupdates");
      }
      else if (message.t === "up" && !leader && updateNotice === "noupdates") {
        setUpdateNotice("");
      }
      else if (message.t === "hello" && leader) {
        broadcast({ t: streamFailures >= STREAM_FAILS_BEFORE_NOTICE ? "down" : "up" });
      }
    };

    broadcast({ t: "hello" });
  }

  function becomeLeader() {
    leader = true;
    openStream();
  }

  function requestLeadership() {
    if (leadershipRequested || disabled) {
      return;
    }

    leadershipRequested = true;

    if (
      typeof navigator !== "undefined" &&
      navigator.locks &&
      typeof navigator.locks.request === "function" &&
      channel
    ) {
      /* waits (without using anything) until no other page holds the lock */
      navigator.locks.request(EVENTS_LOCK, function () {
        becomeLeader();

        return new Promise(function (resolve) {
          releaseLeadership = resolve;
        });
      }).catch(function () {
        becomeLeader();
      });
    }
    else {
      /* no lock or channel in this browser: this page listens on its own */
      becomeLeader();
    }
  }

  function giveUpLeadership() {
    leader = false;

    if (releaseLeadership) {
      releaseLeadership();
      releaseLeadership = null;
    }
  }


  /* ---------- Entry point ---------- */

  /*
     Called by the page BEFORE it reads its state from IndexedDB.
     It never rejects: in the worst case the page works as without it.
  */
  function init(id) {
    if (!served || !nativePut || typeof fetch !== "function") {
      return Promise.resolve("off");
    }

    pageId = id;
    syncKeys = [id, id + "_edited", id + "_meta", id + "_deletedServices"];
    metaKey = "_fileSync_" + id;

    return openDb()
      .then(function (database) {
        db = database;
        installHook();

        return Promise.all([idbGet(metaKey), fetchRemote()]);
      })
      .then(function (results) {
        var meta = results[0] || { dirty: false, localSavedAt: 0, revision: 0 };
        var remote = results[1];

        lastRevision = meta.revision || 0;
        hasSynced = meta.hasSynced === true;

        if (remote.status === "unavailable") {
          disabled = true;
          setStatus("off");

          return "off";
        }

        if (remote.status === "offline") {
          techDetail = remote.detail || "";
          setStatus("offline");

          if (!hasSynced) {
            blocked = true;
            scheduleUnblock();
          }
          else if (document.visibilityState === "visible") {
            schedulePush(RETRY_DELAY_MS);
          }

          return "offline";
        }

        if (remote.status === "missing") {
          /* No file yet: the current state (if any) becomes the file. */
          return idbGet(pageId).then(function (local) {
            lastRevision = 0;

            if (local) {
              needsPush = true;
              schedulePush(PUSH_DELAY_MS);
            }

            setStatus("ok");

            return "created";
          });
        }

        var localIsNewer =
          hasSynced &&
          meta.revision > 0 &&
          meta.dirty === true &&
          typeof remote.data.savedAt === "number" &&
          meta.localSavedAt > remote.data.savedAt;

        if (localIsNewer) {
          /* Changes made while the server was unreachable: keep them. */
          lastRevision = remote.data.revision || 0;

          /* the file as it is now is the base for a later merge */
          var baseEntries = {};

          syncKeys.forEach(function (key) {
            if (Object.prototype.hasOwnProperty.call(remote.data.entries, key)) {
              baseEntries[key] = remote.data.entries[key];
            }
          });

          lastSerialized = JSON.stringify(baseEntries);
          needsPush = true;
          schedulePush(PUSH_DELAY_MS);
          setStatus("ok");

          return "local";
        }

        return applyRemote(remote.data)
          .then(function () {
            lastRevision = remote.data.revision || 0;

            return readEntries();
          })
          .then(function (entries) {
            lastSerialized = JSON.stringify(entries);

            return saveMeta({
              dirty: false,
              localSavedAt: remote.data.savedAt || 0,
              revision: lastRevision,
              hasSynced: true
            });
          })
          .then(function () {
            setStatus("ok");

            return "restored";
          });
      })
      .catch(function () {
        try {
          techDetail = "";
          setStatus("offline");

          if (!hasSynced) {
            blocked = true;
            scheduleUnblock();
          }
        }
        catch (error) {
          /* ignored */
        }

        return "error";
      })
      .then(function (result) {
        if (result !== "off") {
          startStream();
        }

        return result;
      });
  }

  window.FileSync = {
    init: init,
    repostNotice: function () {
      if (isFramed()) {
        if (lastText) {
          var current = statusText(currentStatus) || statusText(updateNotice);

          lastText = current || lastText;
          lastDetail = current ? detailText(currentStatus) : lastDetail;
        }

        postNotice();
      }
    },
    flush: function () {
      clearTimeout(pushTimer);

      return push(false);
    }
  };

  /* A language change rewrites the text and the detail of the notice that is showing. */
  if (window.I18N && typeof window.I18N.onChange === "function") {
    window.I18N.onChange(function () {
      window.FileSync.repostNotice();
    });
  }
})();
