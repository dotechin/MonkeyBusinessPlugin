// ==UserScript==
// @name         Monkey Business
// @namespace    steam-whitelist-manager
// @version      2.10.28
// @description  Manage transfers, message watches, command aliases, and the Steam item whitelist from the ASF IPC Commands page.
// @match        http://localhost:1242/*
// @match        http://127.0.0.1:1242/*
// @match        https://localhost:1242/*
// @match        https://127.0.0.1:1242/*
// @match        http://100.100.184.61:1242/*
// @match        https://100.100.184.61:1242/*
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBzdHJva2U9IiMzODM4MzIiIHN0cm9rZS13aWR0aD0iMTMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iI2JjODA1NiIgZD0iTTMxMCA0MzRjOTEtMiAxNDctNDggMTYwLTEyMyAxMC01OC05LTExMS00NC0xMzMtMjgtMTgtNjAtNi03NyAyMS05IDE0LTcgMjYgNSAzMyAxMiA3IDIzIDMgMzEtMTAgMTItMTkgMzEtMTggNDYtMiAxOSAyMCAyNSA1NyAxNiA5Mi0xNyA2My02NiA5Ni0xNDUgOThaIi8+PHBhdGggZmlsbD0iI2JjODA1NiIgZD0iTTE0NyAxOTBjNTUtMzMgMTEzLTE3IDE0OCAyMyAzMiAzNyA1OSAxMDUgNjUgMTY4IDcgNzAtMjIgMTE1LTc1IDEyM0gxMTJjLTIzLTEtMjgtMjYtMTMtNDEgMTAtMTAgMjgtMTQgNDgtMTUtOS0zNi0yLTcyIDI0LTk5bC01LTgxWiIvPjxwYXRoIGZpbGw9IiNhOTZjNDUiIGQ9Ik0xNTUgMTg4YzQ5LTI0IDk2LTExIDEyOSAxOWwtMTUgNThjLTIxIDI1LTYzIDM5LTEwNiAzN1oiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0yMzEgMjY3YzE0IDM3IDI0IDY1IDI0IDg0IDAgMjItMTggMzQtNDYgMzRoLTk0Ii8+PHBhdGggZmlsbD0iI2YwZDkwMCIgZD0iTTcwIDI4NWMtMTYgMTMtMjEgMzUtMTggNjAgMyAyMS0zIDQzLTE5IDY4LTE0IDIxLTE5IDM1LTExIDQzIDcgNyAyMCAxIDM2LTEyIDI2LTIxIDQ1LTQ5IDUzLTgybDExLTUyWiIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik04NCAyNjZjLTE1IDUtMjcgMTEtMzggMTdtMzctMTUtOC0yMCIvPjxwYXRoIGZpbGw9IiNiYzgwNTYiIGQ9Ik0xMDMgMzAzYzM1IDggNzUgMTMgMTEzIDIwIDI1IDUgMzggMjAgMzUgNDItMyAyMi0xOSAzMy00MyAzM2gtOTFjLTI0IDAtNDAtMTMtNDEtMzQtMS0yNCA4LTQ3IDI3LTYxWiIvPjxwYXRoIGZpbGw9IiNiYzgwNTYiIGQ9Ik03OCAxNDVjLTMwLTQtNDkgMTYtNDYgNDMgMiAyMSAxNyAzNiAzOSAzNCA4IDM4IDQxIDYxIDg0IDYxIDQ0IDAgNzYtMjMgODQtNjEgMjMgMiAzOC0xMyA0MC0zNCAzLTI3LTE2LTQ3LTQ2LTQzLTEzLTMxLTQwLTQ4LTc4LTQ4cy02NCAxNy03NyA0OFoiLz48cGF0aCBmaWxsPSIjZmZkZGQ0IiBkPSJNOTIgMTU5Yy0yMCAyMS0yNiA0OC0yMyA3OSA0IDM0IDI4IDU0IDYyIDU2aDQ5YzM0LTIgNTgtMjIgNjItNTYgMy0zMS0zLTU4LTIzLTc5LTE2LTE2LTM0LTIxLTUyLTE0LTEwIDQtMTUgMTAtMTcgMTMtMi0zLTctOS0xNy0xMy0xOC03LTM2LTItNTIgMTRaIi8+PGNpcmNsZSBjeD0iMTExIiBjeT0iMTY4IiByPSI2IiBmaWxsPSIjMzgzODMyIi8+PGNpcmNsZSBjeD0iMTk5IiBjeT0iMTY4IiByPSI2IiBmaWxsPSIjMzgzODMyIi8+PHBhdGggZmlsbD0ibm9uZSIgZD0iTTEyOSAyMDdjMjAgMTcgNDIgMTcgNjIgMCIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0xNTEgMjYzdjM2bTAgMCA0MSA4Ii8+PC9nPjwvc3ZnPg==
// @icon64       data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBzdHJva2U9IiMzODM4MzIiIHN0cm9rZS13aWR0aD0iMTMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iI2JjODA1NiIgZD0iTTMxMCA0MzRjOTEtMiAxNDctNDggMTYwLTEyMyAxMC01OC05LTExMS00NC0xMzMtMjgtMTgtNjAtNi03NyAyMS05IDE0LTcgMjYgNSAzMyAxMiA3IDIzIDMgMzEtMTAgMTItMTkgMzEtMTggNDYtMiAxOSAyMCAyNSA1NyAxNiA5Mi0xNyA2My02NiA5Ni0xNDUgOThaIi8+PHBhdGggZmlsbD0iI2JjODA1NiIgZD0iTTE0NyAxOTBjNTUtMzMgMTEzLTE3IDE0OCAyMyAzMiAzNyA1OSAxMDUgNjUgMTY4IDcgNzAtMjIgMTE1LTc1IDEyM0gxMTJjLTIzLTEtMjgtMjYtMTMtNDEgMTAtMTAgMjgtMTQgNDgtMTUtOS0zNi0yLTcyIDI0LTk5bC01LTgxWiIvPjxwYXRoIGZpbGw9IiNhOTZjNDUiIGQ9Ik0xNTUgMTg4YzQ5LTI0IDk2LTExIDEyOSAxOWwtMTUgNThjLTIxIDI1LTYzIDM5LTEwNiAzN1oiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0yMzEgMjY3YzE0IDM3IDI0IDY1IDI0IDg0IDAgMjItMTggMzQtNDYgMzRoLTk0Ii8+PHBhdGggZmlsbD0iI2YwZDkwMCIgZD0iTTcwIDI4NWMtMTYgMTMtMjEgMzUtMTggNjAgMyAyMS0zIDQzLTE5IDY4LTE0IDIxLTE5IDM1LTExIDQzIDcgNyAyMCAxIDM2LTEyIDI2LTIxIDQ1LTQ5IDUzLTgybDExLTUyWiIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik04NCAyNjZjLTE1IDUtMjcgMTEtMzggMTdtMzctMTUtOC0yMCIvPjxwYXRoIGZpbGw9IiNiYzgwNTYiIGQ9Ik0xMDMgMzAzYzM1IDggNzUgMTMgMTEzIDIwIDI1IDUgMzggMjAgMzUgNDItMyAyMi0xOSAzMy00MyAzM2gtOTFjLTI0IDAtNDAtMTMtNDEtMzQtMS0yNCA4LTQ3IDI3LTYxWiIvPjxwYXRoIGZpbGw9IiNiYzgwNTYiIGQ9Ik03OCAxNDVjLTMwLTQtNDkgMTYtNDYgNDMgMiAyMSAxNyAzNiAzOSAzNCA4IDM4IDQxIDYxIDg0IDYxIDQ0IDAgNzYtMjMgODQtNjEgMjMgMiAzOC0xMyA0MC0zNCAzLTI3LTE2LTQ3LTQ2LTQzLTEzLTMxLTQwLTQ4LTc4LTQ4cy02NCAxNy03NyA0OFoiLz48cGF0aCBmaWxsPSIjZmZkZGQ0IiBkPSJNOTIgMTU5Yy0yMCAyMS0yNiA0OC0yMyA3OSA0IDM0IDI4IDU0IDYyIDU2aDQ5YzM0LTIgNTgtMjIgNjItNTYgMy0zMS0zLTU4LTIzLTc5LTE2LTE2LTM0LTIxLTUyLTE0LTEwIDQtMTUgMTAtMTcgMTMtMi0zLTctOS0xNy0xMy0xOC03LTM2LTItNTIgMTRaIi8+PGNpcmNsZSBjeD0iMTExIiBjeT0iMTY4IiByPSI2IiBmaWxsPSIjMzgzODMyIi8+PGNpcmNsZSBjeD0iMTk5IiBjeT0iMTY4IiByPSI2IiBmaWxsPSIjMzgzODMyIi8+PHBhdGggZmlsbD0ibm9uZSIgZD0iTTEyOSAyMDdjMjAgMTcgNDIgMTcgNjIgMCIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0xNTEgMjYzdjM2bTAgMCA0MSA4Ii8+PC9nPjwvc3ZnPg==
// @run-at       document-idle
// @noframes
// @grant        GM_xmlhttpRequest
// @connect      steamcommunity.com
// @connect      store.steampowered.com
// @connect      api.steampowered.com
// @connect      asf.justarchi.net
// ==/UserScript==

(function () {
  "use strict";

  var STORAGE_KEY = "swm-whitelist-v1";
  var ICONS_KEY = "swm-icons-v1";
  var NAMES_KEY = "swm-appnames-v1";
  var CARD_API_KEY_STORAGE = "mb-card-api-key-v1";
  var SETTINGS_KEY = "swm-settings-v1";
  var SIGNED_OUT_KEY = "swm-signed-out-v1";
  var IPC_PASSWORD_SESSION_KEY = "swm-ipc-password-v1";
  var panelSaveRequest = null;
  var signedOutHere = false;

  /* What the panel loads, what it shows first, and how many items go on a page. */
  var DEFAULT_SETTINGS = {
    cards: true,
    backgrounds: true,
    emoticons: true,
    order: "backgrounds-first",
    pageSize: 60,
    showUntradable: false,
    whitelistFirst: false,
    whitelistLast: false,
    showInventory: true
  };
  var settings = {
    cards: DEFAULT_SETTINGS.cards,
    backgrounds: DEFAULT_SETTINGS.backgrounds,
    emoticons: DEFAULT_SETTINGS.emoticons,
    order: DEFAULT_SETTINGS.order,
    pageSize: DEFAULT_SETTINGS.pageSize,
    showUntradable: DEFAULT_SETTINGS.showUntradable,
    whitelistFirst: DEFAULT_SETTINGS.whitelistFirst,
    whitelistLast: DEFAULT_SETTINGS.whitelistLast,
    showInventory: DEFAULT_SETTINGS.showInventory
  };
  var GROUP_ORDER = {
    "backgrounds-first": ["backgrounds", "emoticons", "cards"],
    "cards-first": ["cards", "backgrounds", "emoticons"],
    "emoticons-first": ["emoticons", "backgrounds", "cards"]
  };

  function groupOrder() {
    return GROUP_ORDER[settings.order] || GROUP_ORDER["backgrounds-first"];
  }

  function groupEnabled(group) {
    if (!group) return true;
    return settings[group] !== false;
  }

  function groupRank(group) {
    var place = groupOrder().indexOf(group);
    return place < 0 ? 9 : place;
  }

  function loadSettings() {
    var raw = null;
    try { raw = localStorage.getItem(SETTINGS_KEY); } catch (error) { raw = null; }
    if (!raw) return;
    var saved = null;
    try { saved = JSON.parse(raw); } catch (error) { saved = null; }
    applySettingsData(saved);
  }

  /* Copy valid settings from a saved object into the current settings. */
  function applySettingsData(saved) {
    if (!saved || typeof saved !== "object") return;
    ["cards", "backgrounds", "emoticons"].forEach(function (key) {
      if (typeof saved[key] === "boolean") settings[key] = saved[key];
    });
    if (saved.order === "wishlist-first") settings.whitelistFirst = true;
    else if (GROUP_ORDER[saved.order]) settings.order = saved.order;
    if (typeof saved.showUntradable === "boolean") settings.showUntradable = saved.showUntradable;
    if (typeof saved.whitelistFirst === "boolean") settings.whitelistFirst = saved.whitelistFirst;
    else if (typeof saved.wishlistFirst === "boolean") settings.whitelistFirst = saved.wishlistFirst;
    if (typeof saved.whitelistLast === "boolean") settings.whitelistLast = saved.whitelistLast;
    if (settings.whitelistFirst && settings.whitelistLast) settings.whitelistLast = false;
    if (typeof saved.showInventory === "boolean") settings.showInventory = saved.showInventory;
    else if (typeof saved.showWhitelist === "boolean") settings.showInventory = saved.showWhitelist;
    var size = Number(saved.pageSize);
    if (size >= 12 && size <= 200) settings.pageSize = Math.round(size);
  }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (error) { /* ignored */ }
  }

  /* Trade rules for the Card trades tab. They stay in this browser. */
  var TRADE_RULES_KEY = "mb-trade-rules-v1";
  var tradeRules = { excludeEvents: true, perfectMatches: false };

  function loadTradeRules() {
    var raw = null;
    try { raw = localStorage.getItem(TRADE_RULES_KEY); } catch (error) { raw = null; }
    if (!raw) return;
    var saved = null;
    try { saved = JSON.parse(raw); } catch (error) { saved = null; }
    if (!saved || typeof saved !== "object") return;
    if (typeof saved.excludeEvents === "boolean") tradeRules.excludeEvents = saved.excludeEvents;
    if (typeof saved.perfectMatches === "boolean") tradeRules.perfectMatches = saved.perfectMatches;
  }

  function saveTradeRules() {
    try { localStorage.setItem(TRADE_RULES_KEY, JSON.stringify(tradeRules)); } catch (error) { /* ignored */ }
    if (panelSaveRequest) panelSaveRequest();
  }

  /* Values in the Card trades Settings card. They stay in this browser.
     The panel saves them when the user clicks Done. The API key stays in
     the tab session only, not here. */
  var TRADES_SETTINGS_KEY = "mb-trades-settings-v1";
  var TRADES_CHECK_IDS = ["mb-dupes-asf", "mb-dupes-group-on", "mb-dupes-friends-on"];
  var TRADES_TEXT_IDS = ["mb-cards-message", "mb-dupes-group", "mb-dupes-group-max", "mb-dupes-bot-max", "mb-dupes-friends-max", "mb-dupes-item-max"];

  function readTradesSettings() {
    try {
      var saved = JSON.parse(localStorage.getItem(TRADES_SETTINGS_KEY) || "null");
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) { return {}; }
  }

  function saveTradesSettings() {
    var saved = {};
    TRADES_CHECK_IDS.forEach(function (id) {
      var box = document.getElementById(id);
      if (box) saved[id] = box.checked;
    });
    TRADES_TEXT_IDS.forEach(function (id) {
      var box = document.getElementById(id);
      if (box) saved[id] = box.value;
    });
    var types = [];
    document.querySelectorAll("input[name='mb-dupe-type']").forEach(function (box) {
      if (box.checked) types.push(box.value);
    });
    saved["mb-dupe-types"] = types;
    try { localStorage.setItem(TRADES_SETTINGS_KEY, JSON.stringify(saved)); } catch (error) { /* ignored */ }
    if (panelSaveRequest) panelSaveRequest();
  }

  function restoreTradesSettingsBoxes() {
    var saved = readTradesSettings();
    TRADES_CHECK_IDS.forEach(function (id) {
      if (typeof saved[id] !== "boolean") return;
      var box = document.getElementById(id);
      if (box) box.checked = saved[id];
    });
    TRADES_TEXT_IDS.forEach(function (id) {
      if (typeof saved[id] !== "string") return;
      var box = document.getElementById(id);
      if (box) box.value = saved[id];
    });
    if (Array.isArray(saved["mb-dupe-types"])) {
      document.querySelectorAll("input[name='mb-dupe-type']").forEach(function (box) {
        box.checked = saved["mb-dupe-types"].indexOf(box.value) >= 0;
      });
    }
  }

  /* Copy saved Card trades rules and values into this browser. They come from
     panel-data.json in the ASF plugin folder, so another PC has the same ones. */
  function applyTradeRulesData(saved) {
    if (!saved || typeof saved !== "object") return;
    if (typeof saved.excludeEvents === "boolean") tradeRules.excludeEvents = saved.excludeEvents;
    if (typeof saved.perfectMatches === "boolean") tradeRules.perfectMatches = saved.perfectMatches;
    try { localStorage.setItem(TRADE_RULES_KEY, JSON.stringify(tradeRules)); } catch (error) { /* ignored */ }
    var excludeBox = document.getElementById("mb-cards-exclude-events");
    var perfectBox = document.getElementById("mb-cards-perfect");
    if (excludeBox) excludeBox.checked = tradeRules.excludeEvents;
    if (perfectBox) perfectBox.checked = tradeRules.perfectMatches;
  }

  function applyTradesSettingsData(saved) {
    if (!saved || typeof saved !== "object") return;
    var clean = {};
    TRADES_CHECK_IDS.forEach(function (id) {
      if (typeof saved[id] === "boolean") clean[id] = saved[id];
    });
    TRADES_TEXT_IDS.forEach(function (id) {
      if (typeof saved[id] === "string") clean[id] = saved[id];
    });
    if (Array.isArray(saved["mb-dupe-types"])) {
      clean["mb-dupe-types"] = saved["mb-dupe-types"].filter(function (value) {
        return typeof value === "string";
      });
    }
    try { localStorage.setItem(TRADES_SETTINGS_KEY, JSON.stringify(clean)); } catch (error) { /* ignored */ }
    restoreTradesSettingsBoxes();
  }

  /* The tool remembers its own sign-out. The Steam sign-in in the browser stays. */
  function loadSignedOut() {
    try { signedOutHere = localStorage.getItem(SIGNED_OUT_KEY) === "1"; } catch (error) { signedOutHere = false; }
  }

  function saveSignedOut() {
    try {
      if (signedOutHere) localStorage.setItem(SIGNED_OUT_KEY, "1");
      else localStorage.removeItem(SIGNED_OUT_KEY);
    } catch (error) { /* ignored */ }
  }

  /* The Steam Web API key stays only in this browser tab. It is not written
     to browser storage on disk. */
  function readCardApiKey() {
    try { return sessionStorage.getItem(CARD_API_KEY_STORAGE) || ""; } catch (error) { return ""; }
  }

  function storeCardApiKey(key) {
    try {
      if (key) sessionStorage.setItem(CARD_API_KEY_STORAGE, key);
      else sessionStorage.removeItem(CARD_API_KEY_STORAGE);
    } catch (error) { /* ignored */ }
    try { localStorage.removeItem(CARD_API_KEY_STORAGE); } catch (error) { /* ignored */ }
  }

  var STEAM = "https://steamcommunity.com";
  var STORE = "https://store.steampowered.com";

  /* The button shows only on this ASF-ui page. Change the path here if yours is different. */
  var COMMANDS_PATH = "/commands";

  /* Only these item types can be picked. */
  var GROUP_OF_TYPE = {
    TradingCard: "cards",
    FoilTradingCard: "cards",
    ProfileBackground: "backgrounds",
    Emoticon: "emoticons"
  };
  var GROUP_LABEL = { cards: "Cards", backgrounds: "Backgrounds", emoticons: "Emoticons" };
  var TYPE_LABEL = { TradingCard: "Cards", FoilTradingCard: "Foil card", ProfileBackground: "Background", Emoticon: "Emoticon" };

  /* ---------- button on the ASF IPC Commands page ---------- */

  function isCommandsPage() {
    var path = location.pathname.replace(/\/+$/, "");
    if (path.indexOf(COMMANDS_PATH) < 0) return false;
    return path.slice(path.length - COMMANDS_PATH.length) === COMMANDS_PATH;
  }

  /* Never put the button on a Steam page, even when its path ends in /commands. */
  function isAsfPage() {
    var host = location.hostname;
    return host !== "steamcommunity.com" && !/\.steamcommunity\.com$/.test(host);
  }

  /* The button stays 40 px from the right edge and 72 px from the bottom
     edge of the page. It does not move with the page content. */
  var LAUNCH_RIGHT = "40px";
  var LAUNCH_BOTTOM = "72px";

  function placeLauncher(button) {
    button.style.position = "fixed";
    button.style.right = LAUNCH_RIGHT;
    button.style.bottom = LAUNCH_BOTTOM;
    button.style.left = "auto";
    button.style.top = "auto";
    if (button.parentNode !== document.body) document.body.appendChild(button);
  }

  /* The monkey head is used by the launcher button and as the script icon. */
  var MONKEY_HEAD = '<g stroke="#383832" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">' +
    '<path fill="#bc8056" d="M310 434c91-2 147-48 160-123 10-58-9-111-44-133-28-18-60-6-77 21-9 14-7 26 5 33 12 7 23 3 31-10 12-19 31-18 46-2 19 20 25 57 16 92-17 63-66 96-145 98Z"/>' +
    '<path fill="#bc8056" d="M147 190c55-33 113-17 148 23 32 37 59 105 65 168 7 70-22 115-75 123H112c-23-1-28-26-13-41 10-10 28-14 48-15-9-36-2-72 24-99l-5-81Z"/>' +
    '<path fill="#a96c45" d="M155 188c49-24 96-11 129 19l-15 58c-21 25-63 39-106 37Z" stroke="none"/>' +
    '<path fill="none" d="M231 267c14 37 24 65 24 84 0 22-18 34-46 34h-94"/>' +
    '<path fill="#f0d900" d="M70 285c-16 13-21 35-18 60 3 21-3 43-19 68-14 21-19 35-11 43 7 7 20 1 36-12 26-21 45-49 53-82l11-52Z"/>' +
    '<path fill="none" d="M84 266c-15 5-27 11-38 17m37-15-8-20"/>' +
    '<path fill="#bc8056" d="M103 303c35 8 75 13 113 20 25 5 38 20 35 42-3 22-19 33-43 33h-91c-24 0-40-13-41-34-1-24 8-47 27-61Z"/>' +
    '<path fill="#bc8056" d="M78 145c-30-4-49 16-46 43 2 21 17 36 39 34 8 38 41 61 84 61 44 0 76-23 84-61 23 2 38-13 40-34 3-27-16-47-46-43-13-31-40-48-78-48s-64 17-77 48Z"/>' +
    '<path fill="#ffddd4" d="M92 159c-20 21-26 48-23 79 4 34 28 54 62 56h49c34-2 58-22 62-56 3-31-3-58-23-79-16-16-34-21-52-14-10 4-15 10-17 13-2-3-7-9-17-13-18-7-36-2-52 14Z"/>' +
    '<circle cx="111" cy="168" r="6" fill="#383832"/><circle cx="199" cy="168" r="6" fill="#383832"/>' +
    '<path fill="none" d="M129 207c20 17 42 17 62 0"/>' +
    '<path fill="none" d="M151 263v36m0 0 41 8"/>' +
    '</g>';

  function addLauncher() {
    if (document.getElementById("swm-launch") || !document.body) return;
    var button = document.createElement("button");
    button.id = "swm-launch";
    button.type = "button";
    button.setAttribute("aria-label", "Monkey Business");
    button.title = "Open Monkey Business";
    button.style.cssText = [
      "z-index:2147483000", "position:fixed", "width:76px", "height:76px", "padding:0",
      "border:0", "border-radius:0", "background:transparent", "box-shadow:none",
      "cursor:pointer", "display:flex", "align-items:center", "justify-content:center",
      "filter:drop-shadow(0 3px 5px rgba(0,0,0,.5))"
    ].join(";");
    button.innerHTML = '<svg width="76" height="76" viewBox="0 0 512 512" aria-hidden="true">' +
      MONKEY_HEAD + '</svg><span id="mb-button-badge" aria-hidden="true" style="display:none;position:absolute;right:1px;top:2px;min-width:21px;height:21px;padding:0 5px;border-radius:11px;background:#d94b4b;color:#fff;font:700 12px/21px sans-serif;text-align:center;filter:none"></span>';
    button.addEventListener("click", function () {
      openPanel();
    });
    document.body.appendChild(button);
    placeLauncher(button);
  }

  /* ASF-ui changes the view without a new page load, so watch the address. */
  function syncLauncher() {
    var button = document.getElementById("swm-launch");
    if (!isCommandsPage()) {
      if (button && button.parentNode) button.parentNode.removeChild(button);
      return;
    }
    if (!button && document.body) addLauncher();
    /* The page can reset the button style, so put it back in place. */
    else if (button) placeLauncher(button);
  }

  /* ---------- the panel ---------- */

  var CSS = [
    '#swm-overlay{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:rgba(6,11,17,.86);',
    'padding:26px 16px 70px;color:#e6edf3;text-align:left;',
    'font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}',
    '#swm-overlay *,#swm-overlay *::before,#swm-overlay *::after{box-sizing:border-box}',
    '#swm-shell{max-width:1200px;margin:0 auto;background:#0f1720;border:1px solid #2c3d4d;',
    'border-radius:12px;box-shadow:0 18px 60px rgba(0,0,0,.6);overflow:hidden}',
    '#swm-shell .bar{display:flex;align-items:center;gap:10px;flex-wrap:nowrap;',
    'padding:12px 14px 12px 18px;background:#132030;border-bottom:1px solid #2c3d4d;position:sticky;top:0;z-index:5}',
    '#swm-shell .bar h1{flex:1 1 auto;min-width:0}',
    '#swm-shell .wl-head{flex-wrap:nowrap}',
    '#swm-shell .wl-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}',
    '#swm-shell .wl-title #swm-file-state{margin:0}',
    '#swm-shell .wl-head #swm-count{margin:0;flex:0 0 auto;white-space:nowrap}',
    '#swm-shell main > #mb-api-status{margin:0}',
    '#swm-shell #mb-api-status:empty{display:none}',
    '@media (max-width:680px){#swm-shell .mb-auth{flex-basis:100%}#swm-shell .bar{flex-wrap:wrap}}',
    '#swm-shell main{padding:18px;display:grid;grid-template-columns:minmax(0,1fr);gap:16px}',
    '#swm-shell h1{font-size:19px;margin:0;font-weight:600}',
    '#swm-shell h2{font-size:16px;margin:0;font-weight:600}',
    '#swm-shell p{margin:0}',
    '#swm-shell .muted{color:#93a4b3}',
    '#swm-shell .card{min-width:0;background:#18222d;border:1px solid #2c3d4d;border-radius:10px;padding:16px}',
    '#swm-shell .row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}',
    '#swm-shell .pill{display:inline-block;background:#1f2c39;border:1px solid #2c3d4d;border-radius:999px;',
    'padding:1px 10px;font-size:13px;color:#93a4b3;margin-left:6px;vertical-align:2px}',
    '#swm-shell form{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;align-items:end;margin-top:12px}',
    '#swm-shell label{display:grid;gap:4px;font-size:13px;color:#93a4b3}',
    '#swm-shell input,#swm-shell select,#swm-shell button,#swm-shell textarea{font:inherit}',
    '#swm-shell input,#swm-shell select{background:#1f2c39;color:#e6edf3;border:1px solid #2c3d4d;',
    'border-radius:6px;padding:8px 10px;width:100%;margin:0}',
    '#swm-shell input:focus,#swm-shell select:focus{outline:2px solid #2a5d7c;border-color:#66c0f4}',
    '#swm-shell button{background:#1f2c39;color:#e6edf3;border:1px solid #2c3d4d;border-radius:6px;',
    'padding:8px 14px;cursor:pointer;margin:0}',
    '#swm-shell button:hover{border-color:#66c0f4;color:#66c0f4}',
    '#swm-shell button.primary{background:#66c0f4;border-color:#66c0f4;color:#0b1620;font-weight:600}',
    '#swm-shell button.primary:hover{background:#8ad0f7;color:#0b1620}',
    '#swm-shell button.danger:hover{border-color:#e06c6c;color:#e06c6c}',
    '#swm-shell button:disabled{opacity:.6;cursor:default}',
    '#swm-shell button[aria-disabled="true"]{opacity:.45;cursor:default;border-color:#2c3d4d;color:#93a4b3}',
    '#swm-shell button[aria-disabled="true"]:hover{border-color:#2c3d4d;color:#93a4b3}',
    '#swm-shell .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
    '#swm-shell .actions button{flex:1 1 130px;width:auto}',
    '#swm-shell .error{color:#e06c6c;margin:10px 0 0;font-size:13px}',
    '#swm-shell .ok{color:#7ad17a;margin:10px 0 0;font-size:13px}',
    '#swm-shell .note{font-size:13px;margin-top:8px}',
    '#swm-shell .mb-help{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;margin-left:5px;border-radius:50%;',
    'background:#2c3d4d;color:#c7d5e0;font-size:11px;font-weight:700;line-height:1;cursor:help;vertical-align:middle;user-select:none;flex:0 0 auto}',
    '#swm-shell .mb-help:hover,#swm-shell .mb-help:focus{background:#3d6a94;color:#fff;outline:none}',
    '#swm-tip{position:fixed;z-index:2147483600;max-width:340px;padding:8px 10px;border-radius:6px;background:#0f1923;color:#dbe2e6;',
    'border:1px solid #3d5a73;box-shadow:0 6px 18px rgba(0,0,0,.55);font:400 12px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;',
    'white-space:normal;pointer-events:none}',
    '#swm-tip.hide{display:none !important}',
    '#swm-shell .table-scroll{overflow-x:auto}',
    '#swm-shell table{width:100%;border-collapse:collapse;margin-top:12px;font-size:14px}',
    '#swm-shell th,#swm-shell td{text-align:left;padding:8px 10px;border-bottom:1px solid #2c3d4d;vertical-align:middle}',
    '#swm-shell th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#93a4b3;font-weight:600}',
    '#swm-shell td.num{font-variant-numeric:tabular-nums;color:#93a4b3}',
    '#swm-shell tr:last-child td{border-bottom:none}',
    '#swm-shell .tag{display:inline-block;background:rgba(102,192,244,.12);color:#66c0f4;',
    'border:1px solid rgba(102,192,244,.3);border-radius:4px;padding:0 6px;font-size:12px}',
    '#swm-shell .del{padding:4px 10px;font-size:13px}',
    '#swm-shell .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:12px}',
    '#swm-shell .item-card{position:relative;display:grid;gap:5px;background:#1f2c39;border:1px solid #2c3d4d;',
    'border-radius:8px;padding:8px;cursor:pointer;min-width:0}',
    '#swm-shell .item-card:hover{border-color:#66c0f4}',
    '#swm-shell .item-card input[type="checkbox"]{position:absolute;top:7px;right:7px;width:auto;margin:0;accent-color:#66c0f4}',
    '#swm-shell .item-card.in-list{border-color:#3f6b45}',
    '#swm-shell .item-card.in-list:hover{border-color:#7ad17a}',
    '#swm-shell .thumb{height:56px;display:flex;align-items:center;justify-content:center}',
    '#swm-shell .thumb img{max-height:56px;max-width:100%}',
    '#swm-shell .thumb-sm{width:40px;height:40px;display:flex;align-items:center;justify-content:center;',
    'background:rgba(255,255,255,.04);border-radius:6px}',
    '#swm-shell .thumb-sm img{max-width:40px;max-height:40px;border-radius:4px}',
    '#swm-shell .thumb-sm.empty{border:1px dashed #2c3d4d}',
    '#swm-shell .item-name{font-size:12px;line-height:1.3;word-break:break-word}',
    '#swm-shell .item-meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:11px;color:#93a4b3}',
    '#swm-shell .item-meta .game{color:#8fa3bf;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:130px}',
    '#swm-shell .picker-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}',
    '#swm-shell .picker-tools input,#swm-shell .picker-tools select{width:auto}',
    '#swm-shell .picker-tools .pick-select{width:170px;max-width:none}',
    '#swm-shell .picker-tools .pick-btn{width:110px}',
    '#swm-shell .inline-check{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#93a4b3}',
    '#swm-shell .inline-check input{width:auto;accent-color:#66c0f4}',
    '#swm-shell .pager{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;margin-top:14px}',
    '#swm-shell .pager button{padding:5px 11px}',
    '#swm-shell .pager button.current{background:#66c0f4;border-color:#66c0f4;color:#0b1620;font-weight:600}',
    '#swm-shell .pager .page-label{font-size:13px;color:#93a4b3;margin-right:6px}',
    '#swm-shell .account{display:flex;align-items:center;gap:12px;flex-wrap:nowrap}',
    '#swm-shell .account img{width:44px;height:44px;border-radius:6px;border:1px solid #2c3d4d;background:#1f2c39;flex:none}',
    '#swm-shell .account .who{display:flex;align-items:center;gap:12px;min-width:0;flex:1}',
    '#swm-shell .account .who>div{min-width:0}',
    '#swm-shell #swm-account-id{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#swm-shell .account .name{font-weight:600}',
    '#swm-shell .account .signout{flex:none}',
    '#swm-shell .hide{display:none !important}',
    '#swm-overlay.hide{display:none !important}',
    '#swm-shell .close-x{width:30px;height:30px;padding:0;display:flex;align-items:center;',
    'justify-content:center;border-radius:6px;flex:none}',
    '#swm-shell .close-x svg{display:block}',
    '#swm-shell .close-x:hover{border-color:#e06c6c;color:#e06c6c}',
    '#swm-shell .settings-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));',
    'gap:14px;margin-top:12px;align-items:start}',
    '#swm-shell .settings-title{display:block;font-size:13px;color:#93a4b3;margin-bottom:6px}',
    '#swm-shell .settings-grid .inline-check{display:flex;margin-bottom:5px}',
    '#swm-shell .settings-grid .inline-check:last-child{margin-bottom:0}',
    '#swm-shell .mb-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;border-bottom:1px solid #2c3d4d;padding-bottom:12px}',
    '#swm-shell .mb-tabs button{width:100%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#swm-shell .mb-tabs button[aria-selected="true"]{background:#66c0f4;border-color:#66c0f4;color:#0b1620;font-weight:600}',
    '@media (max-width:680px){#swm-shell .mb-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '#swm-shell .mb-command-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;align-items:end;margin-top:12px}',
    '#swm-shell .mb-command-form .wide{grid-column:1/-1}',
    '#swm-shell .mb-inline-3{grid-template-columns:repeat(3,minmax(0,1fr))}',
    '#swm-shell .mb-inline-run{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) auto}',
    '#swm-shell .mb-footer-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
    '#swm-shell .mb-footer-row input{flex:1 1 220px;min-width:0;width:auto}',
    '#swm-shell .mb-footer-row button{flex:0 0 auto;white-space:nowrap}',
    '#swm-shell .mb-boost-bottom-row{display:grid;grid-template-columns:minmax(110px,190px) auto minmax(0,1fr);gap:8px;align-items:start;margin-top:12px}',
    '#swm-shell .mb-boost-bottom-row label{min-width:0}',
    '#swm-shell .mb-boost-bottom-row button{align-self:end;white-space:nowrap}',
    '#swm-shell .mb-boost-bottom-row .mb-output{min-width:0;margin-top:0}',
    '#swm-shell .mb-boost-share{margin-top:10px}',
    '@media (max-width:560px){#swm-shell .mb-boost-bottom-row{grid-template-columns:minmax(0,1fr) auto}#swm-shell .mb-boost-bottom-row .mb-output{grid-column:1/-1}}',
    '#swm-shell .mb-key-row{display:flex;gap:8px;align-items:center;flex-wrap:nowrap}',
    '#swm-shell .mb-key-row input{flex:1 1 auto;min-width:0;width:auto}',
    '#swm-shell .mb-key-row button{flex:0 0 auto;white-space:nowrap}',
    '#swm-shell textarea{background:#1f2c39;color:#e6edf3;border:1px solid #2c3d4d;border-radius:6px;padding:8px 10px;width:100%;min-height:70px;resize:vertical}',
    '#swm-shell .mb-output{white-space:pre-wrap;overflow-wrap:anywhere;max-height:300px;overflow:auto;background:#101820;border:1px solid #2c3d4d;border-radius:6px;padding:10px;margin-top:12px}',
    '#swm-shell .mb-auth{display:flex;align-items:center;gap:8px;flex:0 1 340px}',
    '#swm-shell .mb-auth input{min-width:100px}',
    '#swm-shell .mb-secret{-webkit-text-security:disc;text-security:disc}',
    '#swm-shell .mb-auth button{flex:none}',
    '#swm-shell .mb-mode-options{display:flex;gap:12px;flex-wrap:wrap}',
    '#swm-shell .mb-mode-options label{display:flex;align-items:center;gap:5px}',
    '#swm-shell .mb-mode-options input{width:auto}',
    '#swm-shell .mb-tick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 10px;margin-top:8px}',
    '#swm-shell .guard-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px;align-items:stretch}',
    '@media (max-width:720px){#swm-shell .guard-list{grid-template-columns:minmax(0,1fr)}}',
    '#swm-shell .guard-row{display:flex;align-items:center;gap:12px;background:#16222d;border:1px solid #2c3d4d;border-radius:6px;padding:16px 14px;min-width:0;min-height:112px}',
    '#swm-shell .guard-row.guard-dragging{position:fixed;z-index:2147483001;margin:0;pointer-events:none;opacity:.92;border-color:#66c0f4;box-shadow:0 10px 28px rgba(0,0,0,.5);cursor:grabbing}',
    '#swm-shell .guard-placeholder{border:2px dashed #66c0f4;border-radius:6px;background:rgba(102,192,244,.07);min-height:112px}',
    '#swm-shell .guard-grip{flex:none;width:18px;align-self:stretch;cursor:grab;touch-action:none;user-select:none;opacity:.7;background-image:radial-gradient(circle,#93a4b3 1.5px,transparent 1.7px);background-size:7px 7px;background-position:center;background-repeat:repeat}',
    '#swm-shell .guard-grip:hover{opacity:1}',
    '#swm-shell .guard-grip:active{cursor:grabbing}',
    '#swm-shell .guard-avatar{flex:none;width:64px;height:64px}',
    '#swm-shell .guard-avatar img{width:64px;height:64px;border-radius:6px;border:1px solid #2c3d4d;background:#1f2c39;display:block}',
    '#swm-shell .guard-who{flex:1;min-width:0}',
    '#swm-shell .guard-name{font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#swm-shell .guard-timer{height:5px;background:#2c3d4d;border-radius:2px;overflow:hidden;margin-top:8px}',
    '#swm-shell .guard-timer span{display:block;height:100%;width:0;background:#66c0f4}',
    '#swm-shell .guard-msg{font-size:12px;color:#93a4b3;margin-top:4px;overflow-wrap:anywhere}',
    '#swm-shell .guard-code{flex:none;font:700 30px/1 ui-monospace,Consolas,monospace;letter-spacing:2px;color:#66c0f4}',
    '#swm-shell .guard-code.guard-off{color:#5b6b7a}',
    '#swm-shell .guard-left{flex:none;width:30px;text-align:right;font-size:12px;color:#93a4b3}',
    '#swm-shell .guard-copy{flex:none;padding:9px 12px;font-size:13px;min-width:68px}',
    '#swm-shell .mb-trades-card{margin-top:12px}',
    '#swm-shell .mb-scan-status{margin-top:2px}',
    '#swm-shell .mb-scan-status .note{display:block;margin:6px 0 0;overflow-wrap:anywhere}',
    '#swm-shell .mb-scan-status .note:empty{display:none}',
    '#swm-shell #mb-trades-settings{border-bottom:1px solid #2c3d4d;padding-bottom:12px;margin-bottom:12px}',
    '#swm-shell .mb-cards-cols{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(10,auto);gap:10px 12px;margin-top:12px}',
    '@media (min-width:760px){#swm-shell .mb-cards-cols{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(5,auto)}}',
    '#swm-shell .mb-cards-col{min-width:0;padding:0;display:grid;grid-row:span 5;grid-template-rows:subgrid;align-content:start}',
    '#swm-shell .mb-card-list{display:flex;flex-direction:column;gap:10px;max-height:420px;overflow:auto;margin-top:8px;border:1px solid #2c3d4d;border-radius:6px;padding:8px;background:#101820}',
    '#swm-shell .mb-card-group-title{font-size:12px;font-weight:600;color:#8fa3bf;letter-spacing:.03em;padding:0 2px 5px;display:flex;gap:6px;align-items:center}',
    '#swm-shell .mb-card-group-title .pill{margin:0;font-size:11px;padding:0 7px}',
    '#swm-shell .mb-card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px}',
    '#swm-shell .mb-card-tile{position:relative;display:grid;gap:4px;background:#1f2c39;border:1px solid #2c3d4d;border-radius:8px;padding:6px;cursor:pointer;min-width:0}',
    '#swm-shell .mb-card-tile:hover{border-color:#66c0f4}',
    '#swm-shell .mb-card-tile input[type="checkbox"]{position:absolute;top:5px;right:5px;width:auto;margin:0;accent-color:#66c0f4}',
    '#swm-shell .mb-card-tile .thumb{height:48px;display:flex;align-items:center;justify-content:center}',
    '#swm-shell .mb-card-tile .thumb img{max-height:48px;max-width:100%}',
    '#swm-shell .mb-card-tile .item-name{font-size:11px;line-height:1.25;word-break:break-word}',
    '#swm-shell .mb-card-tile.suggested{border-color:#3f6b45}',
    '#swm-shell .mb-card-empty{font-size:13px;color:#93a4b3;padding:4px}',
    '#swm-shell #mb-cards-give-filter{width:100%}',
    '#swm-shell .mb-dupe-list{display:flex;flex-direction:column;gap:6px;margin-top:8px;max-height:260px;overflow:auto}',
    '#swm-shell .mb-dupe-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#16222d;border:1px solid #2c3d4d;border-radius:6px;padding:7px 10px}',
    '#swm-shell .mb-dupe-row.current{border-color:#66c0f4}',
    '#swm-shell .mb-dupe-who{flex:1 1 180px;min-width:0;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#swm-shell .mb-dupe-row .pill{margin:0}',
    '#swm-shell .mb-dupe-row button{flex:none;padding:5px 11px}',
    '#swm-shell .mb-boost-list{display:flex;flex-direction:column;gap:6px;margin-top:8px;max-height:320px;overflow:auto}',
    '#swm-shell .mb-boost-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#16222d;border:1px solid #2c3d4d;border-radius:6px;padding:7px 10px}',
    '#swm-shell .mb-boost-row.unavailable{opacity:0.7}',
    '#swm-shell .mb-boost-name{flex:1 1 180px;min-width:0;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#swm-shell .mb-boost-row .pill{margin:0}',
    '#swm-shell .mb-boost-row input{width:64px;flex:none}',
    '#swm-shell .mb-boost-row button{flex:none;padding:5px 11px}',
    '#swm-shell .mb-boost-status{flex:1 1 120px;font-size:13px;color:#93a4b3}',
    '#swm-shell .mb-boost-packs{display:flex;flex-direction:column;gap:6px;margin-top:8px;max-height:220px;overflow:auto}',
    '#swm-shell .mb-boost-pack-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#16222d;border:1px solid #2c3d4d;border-radius:6px;padding:7px 10px}'
  ].join("");

  var MARKUP = [
    '<div id="swm-overlay" role="dialog" aria-modal="true" aria-label="Monkey Business panel">',
    '<div id="swm-shell">',

    '<div class="bar">',
    '<h1>Monkey Business</h1>',
    '<div class="mb-auth"><input id="mb-ipc-password" type="password" class="mb-secret" autocomplete="off" autocapitalize="off" autocorrect="off" name="mb-ipc-credential" spellcheck="false" data-lpignore="true" data-lpignore64="true" data-bwignore="true" data-1p-ignore="true" data-form-type="other" aria-label="ASF IPC credential" placeholder="ASF IPC password (if required)"><button type="button" id="mb-load-bots">Load bots</button></div>',
    '<button type="button" id="swm-settings-btn" title="Settings" aria-label="Settings">Settings</button>',
    '<button type="button" id="swm-close" class="close-x" title="Close" aria-label="Close">',
    '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">',
    '<path d="M2.5 2.5 L10.5 10.5 M10.5 2.5 L2.5 10.5" fill="none" stroke="currentColor"',
    ' stroke-width="1.7" stroke-linecap="round"/>',
    '</svg>',
    '</button>',
    '</div>',

    '<main>',

    '<nav class="mb-tabs" role="tablist" aria-label="Monkey Business features">',
    '<button type="button" role="tab" id="mb-tab-whitelist" aria-selected="true" aria-controls="mb-panel-whitelist">Whitelist</button>',
    '<button type="button" role="tab" id="mb-tab-transfer" aria-selected="false" aria-controls="mb-panel-transfer">Transfer</button>',
    '<button type="button" role="tab" id="mb-tab-maxed" aria-selected="false" aria-controls="mb-panel-maxed">Maxed transfer</button>',
    '<button type="button" role="tab" id="mb-tab-boosters" aria-selected="false" aria-controls="mb-panel-boosters">Boosters</button>',
    '<button type="button" role="tab" id="mb-tab-trades" aria-selected="false" aria-controls="mb-panel-trades">Card trades</button>',
    '<button type="button" role="tab" id="mb-tab-watches" aria-selected="false" aria-controls="mb-panel-watches">Message watches</button>',
    '<button type="button" role="tab" id="mb-tab-aliases" aria-selected="false" aria-controls="mb-panel-aliases">Aliases</button>',
    '<button type="button" role="tab" id="mb-tab-guard" aria-selected="false" aria-controls="mb-panel-guard">Steam Guard</button>',
    '</nav>',
    '<p id="mb-api-status" class="muted note" role="status"></p>',

    '<section class="card hide" role="tabpanel" id="mb-panel-transfer" aria-labelledby="mb-tab-transfer">',
    '<h2>Transfer unique items</h2>',
    '<p class="muted note">Move unique items or an exact gem amount between two bots. Review before sending.</p>',
    '<form id="mb-transfer-form" class="mb-command-form">',
    '<label>Source bot<select id="mb-transfer-source" required><option value="">Load bots first</option></select></label>',
    '<label>Destination bot<select id="mb-transfer-target" required><option value="">Load bots first</option></select></label>',
    '<label>Game ID (optional)<input id="mb-transfer-game" inputmode="numeric" pattern="[0-9]*" maxlength="10" autocomplete="off" placeholder="e.g. 730"></label>',
    '<div class="wide"><span class="settings-title">Item types</span><div class="mb-mode-options">',
    '<label><input type="checkbox" name="mb-mode" value="cards" checked> Cards</label>',
    '<label><input type="checkbox" name="mb-mode" value="bgs" checked> Backgrounds</label>',
    '<label><input type="checkbox" name="mb-mode" value="ems" checked> Emoticons</label>',
    '<label><input type="checkbox" name="mb-mode" value="boosters" checked> Boosters</label>',
    '<label><input type="checkbox" name="mb-mode" value="gems"> Gems</label>',
    '</div></div>',
    '<label>Gems to send<input id="mb-transfer-gems" inputmode="numeric" pattern="[0-9]*" maxlength="10" autocomplete="off" placeholder="e.g. 1200"></label>',
    '<label class="inline-check"><input id="mb-transfer-force" type="checkbox"> Force (skip ownership check)</label>',
    '<button type="submit" class="primary">Review transfer</button>',
    '</form>',
    '<pre id="mb-transfer-output" class="mb-output hide" aria-live="polite"></pre>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-maxed" aria-labelledby="mb-tab-maxed">',
    '<h2>Transfer maxed-badge cards <span id="mb-maxed-count" class="pill">0 cards</span></h2>',
    '<p class="muted note">Sends spare non-foil cards from level 5 badges.<span class="mb-help" tabindex="0" data-tip="Event cards are skipped by default. Max 256 cards per offer.">?</span></p>',
    '<p id="mb-maxed-info" class="muted note" role="status">Choose a source bot to see maxed badges and ready cards.</p>',
    '<form id="mb-maxed-form" class="mb-command-form">',
    '<label>Source bot<select id="mb-maxed-source" required><option value="">Load bots first</option></select></label>',
    '<label>Destination bot<select id="mb-maxed-target" required><option value="">Load bots first</option></select></label>',
    '<label class="inline-check"><input id="mb-maxed-ignore-events" type="checkbox" checked> Ignore event cards (sales, awards)</label>',
    '<button type="submit" class="primary">Review maxed transfer</button>',
    '</form>',
    '<p id="mb-maxed-surplus" class="ok hide" role="status"></p>',
    '<pre id="mb-maxed-output" class="mb-output hide" aria-live="polite"></pre>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-boosters" aria-labelledby="mb-tab-boosters">',
    '<h2>Booster manager</h2>',
    '<p class="muted note">Craft packs with gems. Gems and packs stay on this bot.<span class="mb-help" tabindex="0" data-tip="Use the Transfer tab to send gems to another bot.">?</span></p>',
    '<p id="mb-boost-info" class="muted note" role="status"></p>',
    '<p id="mb-boost-summary" class="muted note" role="status"></p>',
    '<div id="mb-boost-results" class="hide">',
    '<div class="mb-boost-share"><label class="inline-check"><input type="checkbox" id="mb-boost-share-gems" disabled> Allow gems from other bots<span class="mb-help" tabindex="0" data-tip="When gems are low, the missing amount for one pack is shared from another bot. Off by default.">?</span></label></div>',
    '<label class="wide"><span>Find game <span class="mb-help" tabindex="0" data-tip="Filters the craft list by name.">?</span></span><input id="mb-boost-filter" type="text" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="Filter games by name" aria-label="Filter games by name"></label>',
    '<h2 style="margin-top:16px">Craft packs</h2>',
    '<div id="mb-boost-list" class="mb-boost-list"></div>',
    '<h2 style="margin-top:16px">Packs owned</h2>',
    '<div id="mb-boost-packs" class="mb-boost-packs"></div>',
    '<h2 style="margin-top:16px">Craft automatically</h2>',
    '<p class="muted note">Checks every 5 minutes. Crafts one pack per game when gems are enough.<span class="mb-help" tabindex="0" data-tip="Runs while ASF is on. Uses games with Auto above. Queue file: booster-auto.json.">?</span></p>',
    '<label class="inline-check"><input type="checkbox" id="mb-boost-auto-on" disabled> Keep crafting for this bot</label>',
    '<div id="mb-boost-auto-list" class="mb-boost-list"></div>',
    '</div>',
    '<form id="mb-boost-form" class="mb-boost-bottom-row">',
    '<label>Bot<select id="mb-boost-bot" required><option value="">Load bots first</option></select></label>',
    '<button type="submit" class="primary" id="mb-boost-read">Read boosters</button>',
    '<pre id="mb-boost-output" class="mb-output hide" aria-live="polite"></pre>',
    '</form>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-watches" aria-labelledby="mb-tab-watches">',
    '<h2>Message watches</h2>',
    '<p class="muted note">Create, list, and cancel message watches.</p>',
    '<form id="mb-watch-form" class="mb-command-form">',
    '<label>Sending bot<select id="mb-watch-bot" required><option value="">Load bots first</option></select></label>',
    '<label>Recipient SteamID64<input id="mb-watch-recipient" inputmode="numeric" pattern="[0-9]{17}" maxlength="17" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" required></label>',
    '<label>Watch type<select id="mb-watch-type"><option value="keyword">Keyword reply</option><option value="repeat">Recurring numeric</option></select></label>',
    '<label>Notification target<select id="mb-watch-notify-target"><option value="panel">Monkey Business button</option><option value="steamid">Steam message</option></select></label>',
    '<label id="mb-watch-notify-id-field" class="hide">Notify SteamID64<input id="mb-watch-notify-id" inputmode="numeric" pattern="[0-9]{17}" maxlength="17" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off"></label>',
    '<p class="muted note wide">Matching replies show on the Monkey Business button while this page is open.<span class="mb-help" tabindex="0" data-tip="Choose where matches go. Saved in message-watches.json.">?</span></p>',
    '<div id="mb-watch-keyword-fields" class="mb-command-form wide">',
    '<label>Timeout (minutes)<input id="mb-watch-minutes" type="number" min="1" max="525600" value="60" autocomplete="off" required></label>',
    '<label>Keywords (comma-separated)<input id="mb-watch-keywords" maxlength="300" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" required></label>',
    '</div>',
    '<div id="mb-watch-repeat-fields" class="mb-command-form wide hide">',
    '<label>Interval (minutes)<input id="mb-watch-interval" type="number" min="1" max="525600" value="60" autocomplete="off"></label>',
    '<label>Reply timeout (minutes)<input id="mb-watch-timeout" type="number" min="1" value="10" autocomplete="off"></label>',
    '<label>Regex pattern (must include named group (?&lt;count&gt;...))<input id="mb-watch-pattern" maxlength="500" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" required></label>',
    '<label>Comparison<select id="mb-watch-comparison"><option>gt</option><option>gte</option><option>eq</option><option>ne</option><option>lt</option><option>lte</option></select></label>',
    '<label>Threshold<input id="mb-watch-threshold" type="number" step="any" maxlength="20" autocomplete="off" required></label>',
    '</div>',
    '<label class="wide">Message<textarea id="mb-watch-message" maxlength="4000" autocomplete="off" required></textarea></label>',
    '<div class="mb-footer-row wide">',
    '<input id="mb-watch-cancel-id" type="text" maxlength="36" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="Watch ID" aria-label="Watch ID">',
    '<button type="button" class="danger" id="mb-watch-cancel">Cancel</button>',
    '<button type="button" id="mb-watch-list">Refresh</button>',
    '<button type="submit" class="primary">Create</button>',
    '</div>',
    '</form>',
    '<h2 style="margin-top:16px">Recent notifications</h2>',
    '<div id="mb-watch-notifications" class="mb-output" aria-live="polite">No panel notifications yet.</div>',
    '<pre id="mb-watches-output" class="mb-output hide" aria-live="polite"></pre>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-aliases" aria-labelledby="mb-tab-aliases">',
    '<h2>Command aliases</h2>',
    '<p class="muted note">Save command shortcuts with default arguments.</p>',
    '<form id="mb-alias-form" class="mb-command-form mb-inline-3">',
    '<label>Alias name<input id="mb-alias-name" pattern="[A-Za-z0-9_]+" maxlength="64" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" required></label>',
    '<label>Target command<input id="mb-alias-command" maxlength="64" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="mkt" required></label>',
    '<label>Default arguments<input id="mb-alias-args" maxlength="500" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="BOT_A BOT_B cards"></label>',
    '<div class="mb-footer-row wide">',
    '<input id="mb-alias-remove-name" type="text" maxlength="64" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="Alias name to remove" aria-label="Alias name to remove">',
    '<button type="button" class="danger" id="mb-alias-remove">Remove</button>',
    '<button type="button" id="mb-alias-list">Refresh</button>',
    '<button type="submit" class="primary">Create</button>',
    '</div>',
    '</form>',
    '<form id="mb-alias-run-form" class="mb-command-form mb-inline-run">',
    '<label>Alias to run<input id="mb-alias-run-name" maxlength="64" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" required></label>',
    '<label>Additional arguments<input id="mb-alias-run-args" maxlength="500" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off"></label>',
    '<button type="submit" class="primary">Run</button>',
    '</form>',
    '<pre id="mb-aliases-output" class="mb-output hide" aria-live="polite"></pre>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-guard" aria-labelledby="mb-tab-guard">',
    '<h2>Steam Guard codes</h2>',
    '<p class="muted note">Live 2FA codes for bots with ASF 2FA. Codes change every 30 seconds.<span class="mb-help" tabindex="0" data-tip="Drag a card by its dots to move it. The order is saved in this browser.">?</span></p>',
    '<p id="mb-guard-info" class="muted note" role="status">Load bots, then open this tab to read codes.</p>',
    '<div id="mb-guard-list" class="guard-list"></div>',
    '</section>',

    '<section class="card hide" role="tabpanel" id="mb-panel-trades" aria-labelledby="mb-tab-trades">',
    '<h2>Card trades</h2>',
    '<p class="muted note">Find cards for your badges, or scan many users for trades that help both sides.<span class="mb-help" tabindex="0" data-tip="Load your inventory in the Whitelist tab first.">?</span></p>',
    '<section class="hide mb-trades-card" id="mb-trades-settings">',
    '<div class="row">',
    '<h2>Settings</h2>',
    '<button type="button" id="mb-trades-settings-done">Done</button>',
    '</div>',
    '<p class="muted note">The scan uses the key, message, and trade rules here. Find dupes also uses its sources and item types.<span class="mb-help" tabindex="0" data-tip="The key stays in this browser tab.">?</span></p>',
    '<div class="mb-command-form">',
    '<div class="wide"><label for="mb-cards-key"><span>Steam Web API key <span class="mb-help" tabindex="0" data-tip="Free key from steamcommunity.com/dev/apikey.">?</span></span></label>',
    '<div class="mb-key-row"><input id="mb-cards-key" type="password" class="mb-secret" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" name="mb-card-key" maxlength="64" data-lpignore="true" data-lpignore64="true" data-bwignore="true" data-1p-ignore="true" data-form-type="other" aria-label="Steam Web API key" placeholder="Key from steamcommunity.com/dev/apikey"><button type="button" id="mb-cards-getkey">Get key</button></div></div>',
    '<label class="wide">Offer message<input id="mb-cards-message" type="text" maxlength="180" autocomplete="off" placeholder="Cards to complete my badges"></label>',
    '<div class="wide"><span class="settings-title">Trade rules</span><div class="mb-mode-options">',
    '<label><input type="checkbox" id="mb-cards-exclude-events" checked> Exclude event items<span class="mb-help" tabindex="0" data-tip="Skips Steam Event cards, such as sale cards.">?</span></label>',
    '<label><input type="checkbox" id="mb-cards-perfect"> Same-game 1:1 swaps only<span class="mb-help" tabindex="0" data-tip="Find dupes only. One card for one card from the same game.">?</span></label>',
    '</div></div>',
    '<div class="wide"><span class="settings-title">Find dupes sources</span><div class="mb-mode-options">',
    '<label><input type="checkbox" id="mb-dupes-asf" checked> ASF STM bots</label>',
    '<label><input type="checkbox" id="mb-dupes-group-on"> Steam group members<span class="mb-help" tabindex="0" data-tip="One read per member. Most have no trade link.">?</span></label>',
    '<label><input type="checkbox" id="mb-dupes-friends-on"> Steam friends<span class="mb-help" tabindex="0" data-tip="Uses your API key and public friends list.">?</span></label>',
    '</div></div>',
    '<label>Steam group link or name<input id="mb-dupes-group" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="300" placeholder="https://steamcommunity.com/groups/..."></label>',
    '<label>Max group members<input id="mb-dupes-group-max" type="number" min="1" max="500" step="1" value="100" autocomplete="off"></label>',
    '<label>Max ASF bots<input id="mb-dupes-bot-max" type="number" min="1" max="500" step="1" value="50" autocomplete="off"></label>',
    '<label><span>Max friends (0 = all) <span class="mb-help" tabindex="0" data-tip="0 scans all friends. Max 5000.">?</span></span><input id="mb-dupes-friends-max" type="number" min="0" max="5000" step="1" value="100" autocomplete="off"></label>',
    '<label><span>Skip users with more than (items) <span class="mb-help" tabindex="0" data-tip="Skips private, too large, and failed inventories.">?</span></span><input id="mb-dupes-item-max" type="number" min="100" max="500000" step="100" value="20000" autocomplete="off"></label>',
    '<label><input type="checkbox" id="mb-dupes-auto" checked> Keep saved inventories fresh in the background<span class="mb-help" tabindex="0" data-tip="The ASF bot reads old saved inventories again, a few seconds apart. Off = a scan reads them again when older than 1 hour.">?</span></label>',
    '<div class="wide"><span class="settings-title">Item types</span><div class="mb-mode-options">',
    '<label><input type="checkbox" name="mb-dupe-type" value="cards" checked> Cards</label>',
    '<label><input type="checkbox" name="mb-dupe-type" value="foils" checked> Foil cards</label>',
    '<label><input type="checkbox" name="mb-dupe-type" value="backgrounds" checked> Backgrounds</label>',
    '<label><input type="checkbox" name="mb-dupe-type" value="emoticons" checked> Emoticons</label>',
    '</div></div>',
    '</div>',
    '</section>',
    '<section class="mb-trades-card">',
    '<form id="mb-cards-form" class="mb-key-row">',
    '<input id="mb-cards-partner" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="500" data-lpignore="true" data-bwignore="true" data-1p-ignore="true" data-form-type="other" aria-label="Their profile link, inventory link, trade link or ID" placeholder="Leave empty to find dupes or paste steamID, vanity ID or trade link">',
    '<button type="submit" class="primary" id="mb-cards-scan">Scan</button>',
    '<button type="button" id="mb-dupes-stop" class="hide" disabled>Stop</button>',
    '</form>',
    '<div class="mb-scan-status">',
    '<span id="mb-cards-info" class="muted note" role="status"></span>',
    '<span id="mb-dupes-info" class="muted note" role="status"></span>',
    '</div>',
    '<div id="mb-cards-results" class="hide">',
    '<p id="mb-cards-partner-info" class="muted note"></p>',
    '<div class="mb-cards-cols">',
    '<section class="mb-cards-col">',
    '<h2 id="mb-cards-give-title">Cards you give</h2>',
    '<p id="mb-cards-give-info" class="muted note"></p>',
    '<p class="muted note">Tick tradable cards to offer in return.<span class="mb-help" tabindex="0" data-tip="The scan ticks cards they need.">?</span></p>',
    '<input id="mb-cards-give-filter" type="text" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="Filter your cards by name" aria-label="Filter your cards by name">',
    '<div id="mb-cards-give" class="mb-card-list"></div>',
    '</section>',
    '<section class="mb-cards-col">',
    '<h2 id="mb-cards-need-title">Cards you need</h2>',
    '<p id="mb-cards-need-info" class="muted note"></p>',
    '<p class="muted note mb-row-empty" aria-hidden="true"></p>',
    '<div class="mb-row-empty" aria-hidden="true"></div>',
    '<div id="mb-cards-need" class="mb-card-list"></div>',
    '</section>',
    '</div>',
    '<form id="mb-cards-offer-form" class="mb-command-form">',
    '<div class="wide mb-footer-row">',
    '<button type="submit" class="primary" id="mb-cards-send">Review and send offer</button>',
    '</div>',
    '</form>',
    '<pre id="mb-cards-output" class="mb-output hide" aria-live="polite"></pre>',
    '</div>',
    '<div id="mb-dupes-results" class="hide">',
    '<p id="mb-dupes-summary" class="muted note"></p>',
    '<div id="mb-dupes-list" class="mb-dupe-list"></div>',
    '<div id="mb-dupes-detail" class="hide">',
    '<p id="mb-dupes-who" class="muted note"></p>',
    '<div class="mb-cards-cols">',
    '<section class="mb-cards-col">',
    '<h2 id="mb-dupes-give-title">You give</h2>',
    '<p id="mb-dupes-give-info" class="muted note"></p>',
    '<p class="muted note">Tick items to give. Max 256 per side.</p>',
    '<div class="mb-row-empty" aria-hidden="true"></div>',
    '<div id="mb-dupes-give" class="mb-card-list"></div>',
    '</section>',
    '<section class="mb-cards-col">',
    '<h2 id="mb-dupes-need-title">You receive</h2>',
    '<p id="mb-dupes-need-info" class="muted note"></p>',
    '<p class="muted note mb-row-empty" aria-hidden="true"></p>',
    '<div class="mb-row-empty" aria-hidden="true"></div>',
    '<div id="mb-dupes-need" class="mb-card-list"></div>',
    '</section>',
    '</div>',
    '<form id="mb-dupes-offer-form" class="mb-command-form">',
    '<label>Their trade link, if the panel has no trade token<input id="mb-dupes-token" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="500" data-lpignore="true" data-bwignore="true" data-1p-ignore="true" data-form-type="other" placeholder="https://steamcommunity.com/tradeoffer/new/?partner=...&amp;token=..."></label>',
    '<div class="wide mb-footer-row">',
    '<button type="submit" class="primary" id="mb-dupes-send">Review and send offer</button>',
    '<span id="mb-dupes-offer-info" class="muted note" role="status"></span>',
    '</div>',
    '</form>',
    '<pre id="mb-dupes-output" class="mb-output hide" aria-live="polite"></pre>',
    '</div>',
    '</section>',
    '</section>',

    '<section role="tabpanel" id="mb-panel-whitelist" aria-labelledby="mb-tab-whitelist">',
    '<section class="card hide" id="swm-settings">',
    '<div class="row">',
    '<h2>Settings</h2>',
    '<button type="button" id="swm-settings-done">Done</button>',
    '</div>',
    '<div class="settings-grid">',
    '<div>',
    '<span class="settings-title">What to load</span>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-cards"> Cards</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-backgrounds"> Backgrounds</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-emoticons"> Emoticons</label>',
    '</div>',
    '<div>',
    '<span class="settings-title">Show</span>',
    '<div class="mb-tick-grid">',
    '<label class="inline-check"><input type="checkbox" id="swm-set-untradable"> Not tradable items</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-listed"> Whitelist only</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-whitelist-first"> Whitelist first</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-whitelist-last"> Whitelist last</label>',
    '<label class="inline-check"><input type="checkbox" id="swm-set-show-inventory"> Show inventory</label>',
    '</div>',
    '</div>',
    '<label>Show first<select id="swm-set-order">',
    '<option value="cards-first">Cards</option>',
    '<option value="backgrounds-first">Background</option>',
    '<option value="emoticons-first">Emoticons</option>',
    '</select></label>',
    '<label>Items per page<input id="swm-set-page" type="number" min="12" max="200" step="12"></label>',
    '</div>',
    '<p class="muted note">These choices stay in this browser.</p>',
    '</section>',

    '<section class="card">',
    '<h2>Your Steam inventory</h2>',

    '<div id="swm-account" class="hide">',
    '<div class="account">',
    '<div class="who">',
    '<img id="swm-avatar" alt="">',
    '<div>',
    '<div class="name" id="swm-name"></div>',
    '<div class="muted" id="swm-account-id" style="font-size:13px"></div>',
    '</div>',
    '</div>',
    '<button type="button" id="swm-signout" class="signout" title="Sign out of this tool. Your Steam sign-in stays.">Sign out</button>',
    '</div>',
    '</div>',

    '<form id="swm-load-form" autocomplete="off">',
    '<label style="flex:1 1 340px">Inventory link',
    '<input id="swm-inv-url" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="500" data-lpignore="true" data-bwignore="true" data-1p-ignore="true" data-form-type="other" aria-label="Inventory link" placeholder="https://steamcommunity.com/id/yourname/inventory/" style="min-width:300px">',
    '</label>',
    '<button class="primary" type="submit">Load my inventory</button>',
    '</form>',
    '<p class="muted note">Paste your Steam inventory link. Make it public first.<span class="mb-help" tabindex="0" data-tip="Profile > Inventory > copy the address.">?</span></p>',

    '<p id="swm-load-error" class="error hide"></p>',
    '<p id="swm-load-note" class="ok hide"></p>',

    '<div id="swm-picker" class="hide">',
    '<div class="picker-tools">',
    '<span id="swm-picker-count" class="pill">0 items</span>',
    '<select id="swm-picker-type" class="pick-select"></select>',
    '<select id="swm-picker-sort" class="pick-select" title="Sort the loaded items">',
    '<option value="game">Sort by game</option>',
    '<option value="type">Sort by type</option>',
    '<option value="name">Sort by name</option>',
    '</select>',
    '<button type="button" id="swm-pick-all" class="pick-btn">Tick all</button>',
    '<button type="button" id="swm-pick-none" class="pick-btn">Untick all</button>',
    '<button type="button" class="primary pick-btn" id="swm-pick-add">Save</button>',
    '</div>',
    '<div id="swm-picker-grid" class="grid"></div>',
    '<p id="swm-picker-empty" class="muted hide" style="margin-top:12px">No item matches.</p>',
    '<div id="swm-picker-pager" class="pager hide"></div>',
    '</div>',
    '</section>',

    '<section class="card">',
    '<div class="row wl-head">',
    '<div class="wl-title">',
    '<h2>Whitelist</h2>',
    '<span id="swm-file-state" class="pill">item-whitelist.json not connected</span>',
    '</div>',
    '<span id="swm-count" class="pill">0 items</span>',
    '</div>',
    '<span id="swm-file-path" class="muted" style="font-size:13px"></span>',
    '<p class="muted note" id="swm-file-help">Press Connect Whitelist once, then pick item-whitelist.json.</p>',
    '<div class="actions">',
    '<button class="primary" id="swm-connect">Connect Whitelist</button>',
    '<button id="swm-load-btn">Load</button>',
    '<button id="swm-download">Download</button>',
    '<input id="swm-load-file" type="file" accept=".json,application/json" class="hide">',
    '<button id="swm-backup-download" title="Download the whitelist and all settings in one file">Download backup</button>',
    '<button id="swm-backup-load" title="Load the whitelist and all settings from one file">Load backup</button>',
    '<input id="swm-backup-file" type="file" accept=".json,application/json" class="hide">',
    '<button id="swm-copy">Copy</button>',
    '<button class="danger" id="swm-clear">Clear all</button>',
    '</div>',
    '<p id="swm-file-error" class="error hide"></p>',
    '<p id="swm-status" class="ok hide"></p>',
    '</section>',

    '</section>',

    '</main>',
    '</div>',
    '</div>'
  ].join("");

  function buildPanel() {
    if (!document.body || document.getElementById("swm-overlay")) return;

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var holder = document.createElement("div");
    holder.innerHTML = MARKUP;
    document.body.appendChild(holder.firstChild);

    runApp();
  }

  function openPanel() {
    buildPanel();
    var overlay = document.getElementById("swm-overlay");
    if (!overlay) return;
    overlay.classList.remove("hide");
    document.documentElement.style.overflow = "hidden";
    restoreSecretBoxes();
    restoreTradesSettingsBoxes();
    var whitelistTab = document.getElementById("mb-tab-whitelist");
    if (whitelistTab) whitelistTab.click();
    var close = document.getElementById("swm-close");
    if (close) close.focus();
  }

  /* Take the API key out of the box and off the page when the panel closes.
     The tab session keeps the key for the next open. The IPC password stays
     in its box and in the tab session until the browser tab closes. */
  function clearSecretBoxes() {
    var pw = document.getElementById("mb-ipc-password");
    if (pw && pw.value) storeSessionPassword(pw.value);
    var key = document.getElementById("mb-cards-key");
    if (key) {
      if (key.value) storeCardApiKey(key.value);
      key.value = "";
    }
  }

  /* Boxes that hold typed command text. Clear them when the panel closes,
     so no message, argument or ID stays in the page. */
  var COMMAND_BOX_IDS = [
    "mb-transfer-game",
    "mb-watch-recipient", "mb-watch-notify-id", "mb-watch-keywords", "mb-watch-pattern",
    "mb-watch-threshold", "mb-watch-message", "mb-watch-cancel-id",
    "mb-alias-name", "mb-alias-command", "mb-alias-args", "mb-alias-remove-name",
    "mb-alias-run-name", "mb-alias-run-args",
    "mb-cards-partner", "mb-cards-give-filter", "mb-cards-message",
    "mb-dupes-group", "mb-dupes-token"
  ];

  function clearCommandBoxes() {
    COMMAND_BOX_IDS.forEach(function (id) {
      var box = document.getElementById(id);
      if (box) box.value = "";
    });
  }

  function restoreSecretBoxes() {
    var pw = document.getElementById("mb-ipc-password");
    if (pw && !pw.value) {
      try { pw.value = sessionStorage.getItem(IPC_PASSWORD_SESSION_KEY) || ""; } catch (error) { /* ignored */ }
    }
    var key = document.getElementById("mb-cards-key");
    if (key && !key.value) key.value = readCardApiKey();
  }

  function closePanel() {
    var overlay = document.getElementById("swm-overlay");
    if (overlay) overlay.classList.add("hide");
    document.documentElement.style.overflow = "";
    clearSecretBoxes();
    clearCommandBoxes();
  }

  /* Close from one place, so it works even if the panel code stops early. */
  document.addEventListener("click", function (event) {
    var node = event.target;
    if (!node || !node.closest) return;
    if (node.closest("#swm-close")) {
      event.preventDefault();
      closePanel();
      return;
    }
    /* A click on the dark area around the panel closes it too. */
    if (node.id === "swm-overlay") closePanel();
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var overlay = document.getElementById("swm-overlay");
    if (overlay && !overlay.classList.contains("hide")) closePanel();
  });

  /* ---------- Steam requests in the background ---------- */

  var gmRequest = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest :
    (typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function" ?
      function (details) { return GM.xmlHttpRequest(details); } : null);

  function steamGet(url) {
    return new Promise(function (resolve, reject) {
      if (!gmRequest) {
        reject(new Error("The browser add-on did not give this script network access. Install the script again and allow steamcommunity.com."));
        return;
      }
      try {
        gmRequest({
          method: "GET",
          url: url,
          timeout: 45000,
          headers: {
            "Accept": "application/json, text/plain, */*",
            "Cache-Control": "no-cache"
          },
          onload: function (reply) {
            resolve({ status: reply.status, text: reply.responseText || "", finalUrl: reply.finalUrl || "" });
          },
          onerror: function () {
            reject(new Error("No answer from Steam. Check the internet connection, then try again."));
          },
          ontimeout: function () {
            reject(new Error("Steam did not answer in time. Try again."));
          }
        });
      } catch (error) {
        reject(new Error("The request to Steam failed. " + (error && error.message ? error.message : "")));
      }
    });
  }

  /* ---------- read Steam from the inventory link ---------- */

  /* Why this way works: a request from the ASF page is made by the add-on,
     not by the page, so the browser adds your Steam cookies. Steam then
     answers with your normal inventory. */

  var LINK_KEY = "swm-inv-link-v1";
  var ACCOUNT_KEY = "swm-account-v1";

  function rememberLink(text) {
    try { localStorage.setItem(LINK_KEY, String(text || "")); } catch (error) { /* ignored */ }
  }

  function savedLink() {
    try { return localStorage.getItem(LINK_KEY) || ""; } catch (error) { return ""; }
  }

  function saveAccount(info) {
    try {
      if (!info || !info.steamid) localStorage.removeItem(ACCOUNT_KEY);
      else localStorage.setItem(ACCOUNT_KEY, JSON.stringify({
        steamid: String(info.steamid),
        name: String(info.name || ""),
        avatar: String(info.avatar || "")
      }));
    } catch (error) { /* ignored */ }
  }

  function savedAccount() {
    var raw = null;
    try { raw = localStorage.getItem(ACCOUNT_KEY); } catch (error) { raw = null; }
    if (!raw) return null;
    var data = null;
    try { data = JSON.parse(raw); } catch (error) { data = null; }
    if (!data || !/^\d{17}$/.test(String(data.steamid || ""))) return null;
    return { steamid: String(data.steamid), name: String(data.name || ""), avatar: String(data.avatar || "") };
  }

  /* These links work:
     https://steamcommunity.com/id/yourname/inventory/
     https://steamcommunity.com/profiles/7656119xxxxxxxxxx/inventory/#753_6 */
  function parseInventoryLink(text) {
    var raw = String(text || "").trim();
    if (!raw) return null;
    if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw.replace(/^\/+/, "");
    var link = null;
    try { link = new URL(raw); } catch (error) { return null; }
    if (!/(^|\.)steamcommunity\.com$/i.test(link.hostname)) return null;

    var parts = link.pathname.split("/").filter(function (part) { return part.length > 0; });
    var found = { steamid: "", vanity: "", appid: "753", contextid: "6" };
    if (parts[0] === "profiles" && /^\d{17}$/.test(parts[1] || "")) found.steamid = parts[1];
    else if (parts[0] === "id" && parts[1]) {
      try { found.vanity = decodeURIComponent(parts[1]); } catch (error) { return null; }
    }
    else if (/^\d{17}$/.test(parts[0] || "")) found.steamid = parts[0];
    if (!found.steamid && !found.vanity) return null;

    /* The hash of the inventory page holds the item group, for example 753_6. */
    var group = /(\d{1,10})_(\d{1,10})/.exec(link.hash || "");
    if (group) {
      found.appid = group[1];
      found.contextid = group[2];
    }
    return found;
  }

  function steamReason(status) {
    if (status === 429) return "Steam asks to slow down. Wait about a minute, then try again.";
    if (status === 502 || status === 503 || status === 504) return "Steam is busy right now. Try again in a moment.";
    if (status === 403) return "Steam did not allow the read. Set your inventory to public in your Steam privacy settings.";
    if (status === 404) return "Steam does not know that link. Check the link, then try again.";
    if (status === 500) return "Steam answered with error 500. Try again in a moment.";
    return "Steam answered with error " + status + ". Set your inventory to public, then try again.";
  }

  /* The profile page of the link gives the account number, the name and the picture. */
  function readProfile(idOrVanity) {
    var id = String(idOrVanity || "");
    var url = /^\d{17}$/.test(id)
      ? STEAM + "/profiles/" + id + "/?xml=1"
      : STEAM + "/id/" + encodeURIComponent(id) + "/?xml=1";

    return steamGet(url).then(function (reply) {
      if (reply.status !== 200) throw new Error(steamReason(reply.status));
      var text = reply.text || "";
      var idMatch = /<steamID64>(\d{17})<\/steamID64>/.exec(text);
      if (!idMatch) {
        if (/<error>/i.test(text)) throw new Error("Steam does not know that profile link. Check the link, then try again.");
        /* Some accounts send no profile XML. Read the normal profile page. */
        return readProfilePage(/^\d{17}$/.test(id) ? STEAM + "/profiles/" + id + "/"
          : STEAM + "/id/" + encodeURIComponent(id) + "/");
      }
      var name = /<steamID><!\[CDATA\[([\s\S]*?)\]\]><\/steamID>/.exec(text);
      var avatar = /<avatarFull><!\[CDATA\[([\s\S]*?)\]\]><\/avatarFull>/.exec(text);
      var vanity = /<customURL><!\[CDATA\[([\s\S]*?)\]\]><\/customURL>/.exec(text);
      return {
        steamid: idMatch[1],
        name: name ? name[1].trim() : "",
        avatar: avatar ? avatar[1].trim() : "",
        vanity: vanity ? vanity[1].trim() : ""
      };
    });
  }

  function readProfilePage(url) {
    return steamGet(url).then(function (reply) {
      if (reply.status !== 200) throw new Error(steamReason(reply.status));
      var text = reply.text || "";
      var idMatch = /"steamid"\s*:\s*"(\d{17})"/.exec(text);
      if (!idMatch) throw new Error("Steam did not send the profile. Set your profile to public, then try again.");
      var name = /"personaname"\s*:\s*"([^"]*)"/.exec(text);
      var avatar = /<meta\s+property="og:image"\s+content="([^"]+)"/i.exec(text);
      var vanity = /"customurl"\s*:\s*"([^"]*)"/.exec(text);
      if (!vanity) {
        var canon = /steamcommunity\.com\/id\/([^\/"'?]+)/i.exec(text);
        vanity = canon ? [null, canon[1]] : null;
      }
      var vanityValue = "";
      if (vanity && vanity[1]) {
        try { vanityValue = decodeURIComponent(vanity[1]).trim(); } catch (error) { vanityValue = String(vanity[1]).trim(); }
      }
      return {
        steamid: idMatch[1],
        name: name ? name[1].trim() : "",
        avatar: avatar ? avatar[1].replace(/&amp;/g, "&") : "",
        vanity: vanityValue
      };
    });
  }

  /* All the items of one group. Steam sends 2000 items at a time at the most.
     Steam also asks us to slow down when we ask for many pages fast. So we
     wait a little between pages, and we try a slow page again by itself. */
  var INV_PAGE_SIZE = 2000;
  var INV_MAX_PAGES = 40;
  var INV_PAGE_WAIT = 600;

  function waitMs(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function readInventory(steamid, appid, contextid, onProgress, options) {
    var assets = [];
    var descriptions = [];
    var seen = {};
    var pages = 0;
    var total = 0;
    var stopped = "";
    var fellBack = false;
    /* A caller can give page 1, so it is not read from Steam a second time. */
    var firstPage = (options && options.firstPage) || null;
    var firstUsed = false;
    var firstData = null;

    function result() {
      return {
        assets: assets,
        descriptions: descriptions,
        partial: stopped.length > 0,
        stopped: stopped,
        total: total,
        firstData: firstData
      };
    }

    /* Steam often answers 500 or "slow down" once. Ask again after a wait. */
    function getPage(url, tries) {
      var attempt = tries || 0;
      return steamGet(url).then(function (reply) {
        var again = reply.status === 429 || reply.status === 500 ||
          reply.status === 502 || reply.status === 503 || reply.status === 504;
        if (again && attempt < 3) {
          var pause = reply.status === 429 ? 5000 : 2000;
          return waitMs(pause * (attempt + 1)).then(function () {
            return getPage(url, attempt + 1);
          });
        }
        if (reply.status !== 200) throw new Error(steamReason(reply.status));
        var data = null;
        try { data = JSON.parse(reply.text); } catch (error) { data = null; }
        if (!data || !Array.isArray(data.assets) || !Array.isArray(data.descriptions)) {
          throw new Error("Steam sent no items. Set your inventory to public, then try again.");
        }
        return data;
      });
    }

    function addPage(data) {
      data.assets.forEach(function (asset) {
        var key = "a" + String(asset.assetid || "") + ":" + String(asset.appid) + ":" + String(asset.classid);
        if (seen[key]) return;
        seen[key] = true;
        assets.push(asset);
      });
      data.descriptions.forEach(function (description) {
        var key = "d" + String(description.appid) + ":" + String(description.classid);
        if (seen[key]) return;
        seen[key] = true;
        descriptions.push(description);
      });
    }

    function step(start) {
      if (pages >= INV_MAX_PAGES) {
        stopped = "pages";
        return Promise.resolve(result());
      }
      /* The Dupe finder first pass can give page 1 here. Use it, so a
         one-page inventory is not read from Steam a second time. */
      if (firstPage && !firstUsed) {
        firstUsed = true;
        firstData = firstPage;
        return Promise.resolve(handlePage(firstPage, start));
      }
      var url = STEAM + "/inventory/" + encodeURIComponent(steamid) + "/" + encodeURIComponent(appid) +
        "/" + encodeURIComponent(contextid) + "?l=english&count=" + INV_PAGE_SIZE;
      /* Steam takes the next page only with this name. With "start" it sends
         the first page again. */
      if (start) url += "&start_assetid=" + encodeURIComponent(start);

      return getPage(url, 0).then(function (data) {
        return handlePage(data, start);
      });
    }

    function handlePage(data, start) {
      var before = assets.length;
      addPage(data);
      pages++;
      if (typeof data.total_inventory_count === "number") total = data.total_inventory_count;
      /* A caller can stop early when the inventory is larger than its limit. */
      if (options && options.maxTotal && total > options.maxTotal) {
        stopped = "large";
        return result();
      }
      /* A caller can stop after the first page to check the inventory.
         Keep that page, so the full read can start from it. */
      if (options && options.probe) {
        firstData = data;
        stopped = "probe";
        return result();
      }
      if (onProgress) onProgress(assets.length, total);
      if (!data.more_items || !data.last_assetid) return result();
      if (assets.length === before) {
        /* The same items came again. Try the last item of that page once,
           then stop, so we never ask in a loop. */
        var ownLast = data.assets.length ? data.assets[data.assets.length - 1].assetid : "";
        if (ownLast && String(ownLast) !== String(start || "") && !fellBack) {
          fellBack = true;
          return waitMs(INV_PAGE_WAIT).then(function () { return step(ownLast); });
        }
        stopped = "same";
        return result();
      }
      return waitMs(INV_PAGE_WAIT).then(function () { return step(data.last_assetid); });
    }

    return step("");
  }

  /* ---------- the app ---------- */

  function runApp() {
    var el = {
      close: document.getElementById("swm-close"),
      settingsBtn: document.getElementById("swm-settings-btn"),
      settingsCard: document.getElementById("swm-settings"),
      settingsDone: document.getElementById("swm-settings-done"),
      tradesSettingsCard: document.getElementById("mb-trades-settings"),
      tradesSettingsDone: document.getElementById("mb-trades-settings-done"),
      setCards: document.getElementById("swm-set-cards"),
      setBackgrounds: document.getElementById("swm-set-backgrounds"),
      setEmoticons: document.getElementById("swm-set-emoticons"),
      setUntradable: document.getElementById("swm-set-untradable"),
      setWhitelistFirst: document.getElementById("swm-set-whitelist-first"),
      setWhitelistLast: document.getElementById("swm-set-whitelist-last"),
      setShowInventory: document.getElementById("swm-set-show-inventory"),
      setOrder: document.getElementById("swm-set-order"),
      setPage: document.getElementById("swm-set-page"),
      fileState: document.getElementById("swm-file-state"),
      filePath: document.getElementById("swm-file-path"),
      fileHelp: document.getElementById("swm-file-help"),
      connect: document.getElementById("swm-connect"),
      download: document.getElementById("swm-download"),
      account: document.getElementById("swm-account"),
      signOut: document.getElementById("swm-signout"),
      avatar: document.getElementById("swm-avatar"),
      name: document.getElementById("swm-name"),
      accountId: document.getElementById("swm-account-id"),
      loadForm: document.getElementById("swm-load-form"),
      invUrl: document.getElementById("swm-inv-url"),
      loadError: document.getElementById("swm-load-error"),
      loadNote: document.getElementById("swm-load-note"),
      count: document.getElementById("swm-count"),
      loadBtn: document.getElementById("swm-load-btn"),
      loadFile: document.getElementById("swm-load-file"),
      backupDownload: document.getElementById("swm-backup-download"),
      backupLoad: document.getElementById("swm-backup-load"),
      backupFile: document.getElementById("swm-backup-file"),
      copy: document.getElementById("swm-copy"),
      clear: document.getElementById("swm-clear"),
      fileError: document.getElementById("swm-file-error"),
      status: document.getElementById("swm-status")
    };

    var picker = {
      wrap: document.getElementById("swm-picker"),
      grid: document.getElementById("swm-picker-grid"),
      count: document.getElementById("swm-picker-count"),
      type: document.getElementById("swm-picker-type"),
      sort: document.getElementById("swm-picker-sort"),
      listed: document.getElementById("swm-set-listed"),
      pager: document.getElementById("swm-picker-pager"),
      all: document.getElementById("swm-pick-all"),
      none: document.getElementById("swm-pick-none"),
      add: document.getElementById("swm-pick-add"),
      empty: document.getElementById("swm-picker-empty")
    };

    var entries = [];
    var icons = {};
    var appNames = {};
    var loaded = [];
    var tickedKeys = {};
    var removeKeys = {};
    var shownItems = [];
    var page = 1;
    var listedOnly = false;
    var steamid = "";
    var accountid = "";
    var botNames = [];
    var guardBots = {};
    var guardCodes = {};
    var guardErrors = {};
    var guardRows = [];
    var guardPeriod = 0;
    var guardVisible = false;
    var guardFetching = false;
    var guardTimer = null;
    var watchNotifications = [];
    var notificationPollInProgress = false;
    var notificationCommandUnsupported = false;
    var ipcAuthenticationRejected = false;
    var ipcPasswordInput = document.getElementById("mb-ipc-password");

    function readUrlPassword() {
      try {
        return new URLSearchParams(location.search).get("password") || "";
      } catch (error) {
        return "";
      }
    }

    function storeSessionPassword(password) {
      try {
        if (password) sessionStorage.setItem(IPC_PASSWORD_SESSION_KEY, password);
        else sessionStorage.removeItem(IPC_PASSWORD_SESSION_KEY);
      } catch (error) {
        /* The panel still works without tab storage. */
      }
    }

    function readSessionPassword() {
      try {
        return sessionStorage.getItem(IPC_PASSWORD_SESSION_KEY) || "";
      } catch (error) {
        return "";
      }
    }

    var urlPassword = readUrlPassword();
    if (urlPassword) ipcPasswordInput.value = urlPassword;
    else {
      var sessionPassword = readSessionPassword();
      if (sessionPassword) ipcPasswordInput.value = sessionPassword;
    }

    ipcPasswordInput.addEventListener("input", function () {
      ipcAuthenticationRejected = false;
      storeSessionPassword(ipcPasswordInput.value);
    });
    ipcPasswordInput.addEventListener("change", function () {
      ipcAuthenticationRejected = false;
      storeSessionPassword(ipcPasswordInput.value);
    });
    var seenNotificationIds = [];
    var notificationStorageKey = "mb-notification-seen-v1";

    try {
      var storedSeenIds = JSON.parse(localStorage.getItem(notificationStorageKey) || "[]");
      if (Array.isArray(storedSeenIds)) seenNotificationIds = storedSeenIds.filter(function (id) { return typeof id === "string"; }).slice(-100);
    } catch (error) {
      seenNotificationIds = [];
    }

    function apiPath(endpoint) {
      var path = location.pathname.replace(/\/+$/, "");
      var prefix = path.slice(0, path.length - COMMANDS_PATH.length);
      return prefix.replace(/\/+$/, "") + "/Api/" + endpoint;
    }

    function encodeBase64Text(text) {
      var bytes = new TextEncoder().encode(String(text || ""));
      var binary = "";
      for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      return window.btoa(binary);
    }

    function decodeBase64Text(value) {
      var binary = window.atob(value);
      var bytes = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return typeof TextDecoder === "function"
        ? new TextDecoder().decode(bytes)
        : decodeURIComponent(Array.prototype.map.call(bytes, function (byte) {
          return "%" + byte.toString(16).padStart(2, "0");
        }).join(""));
    }

    function apiRequest(endpoint, method, body) {
      var headers = { "Accept": "application/json" };
      var password = ipcPasswordInput.value;
      if (ipcAuthenticationRejected) {
        return Promise.reject(new Error("ASF rejected the last IPC password. Update the password above before retrying."));
      }
      if (password) headers.Authentication = password;
      if (body !== undefined) headers["Content-Type"] = "application/json";
      return fetch(apiPath(endpoint), {
        method: method,
        credentials: "same-origin",
        headers: headers,
        body: body === undefined ? undefined : JSON.stringify(body)
      }).then(function (response) {
        return response.text().then(function (text) {
          var data = null;
          try { data = text ? JSON.parse(text) : null; } catch (error) { data = null; }
          if (!response.ok) {
            var message = data && (data.Message || data.message);
            if (response.status === 401) {
              if (!password) {
                var missingPassword = new Error("Please, enter the IPC password first.");
                missingPassword.ipcPasswordMissing = true;
                throw missingPassword;
              }
              ipcAuthenticationRejected = true;
              storeSessionPassword("");
              throw new Error("ASF rejected the IPC password. Use the original password (not a stored hash), from the current ASF page URL or the field above. Check it before retrying; repeated failures can temporarily block this IP.");
            }
            if (response.status === 403) throw new Error("ASF denied the request. Check the IPC password and ASF network access settings.");
            throw new Error(message || ("ASF returned HTTP " + response.status + "."));
          }
          if (!data || data.Success === false || data.success === false) {
            throw new Error((data && (data.Message || data.message)) || "ASF could not complete the request.");
          }
          storeSessionPassword(password);
          return data.Result !== undefined ? data.Result : data.result;
        });
      }).catch(function (error) {
        if (error instanceof TypeError) {
          throw new Error("Could not reach the ASF IPC API. Check the ASF page connection and try again.");
        }
        throw error;
      });
    }

    function setApiStatus(message, isError) {
      var status = document.getElementById("mb-api-status");
      status.textContent = message || "";
      status.classList.toggle("error", Boolean(isError));
      status.classList.toggle("muted", !isError);
    }

    function showCommandOutput(node, message, isError) {
      node.textContent = message || "";
      node.classList.remove("hide");
      node.classList.toggle("error", Boolean(isError));
      node.classList.toggle("ok", !isError);
    }

    function loadBots() {
      setApiStatus("Loading ASF bots...", false);
      return apiRequest("Bot/%40ALL", "GET").then(function (result) {
        var bots = result && typeof result === "object" ? Object.keys(result).sort() : [];
        if (!bots.length) throw new Error("ASF returned no bots.");
        botNames = bots;
        guardBots = {};
        bots.forEach(function (name) {
          var info = (result && result[name]) || {};
          guardBots[name] = {
            avatarHash: info.AvatarHash || info.avatarHash || "",
            steamId: info.SteamID || info.SteamId || ""
          };
        });
        ["mb-transfer-source", "mb-transfer-target", "mb-maxed-source", "mb-maxed-target", "mb-boost-bot", "mb-watch-bot"].forEach(function (id) {
          var select = document.getElementById(id);
          var previous = select.value;
          select.textContent = "";
          var placeholder = document.createElement("option");
          placeholder.value = "";
          placeholder.textContent = "Choose a bot";
          select.appendChild(placeholder);
          bots.forEach(function (name) {
            var option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            select.appendChild(option);
          });
          if (bots.indexOf(previous) >= 0) select.value = previous;
        });
        setApiStatus("Loaded " + bots.length + " ASF bot(s).");
        refreshPluginConfiguration();
        loadWhitelistFromPlugin();
        loadPanelDataFromPlugin();
        refreshAutoRefreshSetting();
        refreshMaxedInfo();
        pollWatchNotifications();
        if (guardVisible) {
          renderGuardRows();
          fetchGuardCodes();
        }
      }).catch(function (error) {
        if (error && error.ipcPasswordMissing) {
          setApiStatus(error.message, false);
          return;
        }
        setApiStatus(error.message || "Failed to load ASF bots.", true);
      });
    }

    /* ASF runs /Api/Command on its default bot. Do not put a bot name in front of the command. */
    var UNKNOWN_COMMAND_PATTERN = /unknown command|not recognized|unsupported command|sconosciuto|inconnu|unbekannt|desconocid|неизвестн|onbekend|nieznan|ismeretlen|neznám|tuntematon|okänd|ukjent|ukendt|άγνωστ|bilinmeyen/i;

    function isUnknownCommandText(text) {
      return UNKNOWN_COMMAND_PATTERN.test(String(text || ""));
    }

    function callPluginCommand(requestingBot, command) {
      if (!requestingBot) return Promise.reject(new Error("Load ASF bots before using plugin commands."));
      if (/[\r\n]/.test(command)) return Promise.reject(new Error("Commands cannot contain line breaks."));
      return apiRequest("Command", "POST", { Command: command }).then(function (result) {
        return typeof result === "string" ? result : JSON.stringify(result, null, 2);
      });
    }

    function executePluginCommand(requestingBot, command, output, button) {
      if (button) button.disabled = true;
      showCommandOutput(output, "Sending command to ASF...", false);
      return callPluginCommand(requestingBot, command).then(function (result) {
        showCommandOutput(output, result, false);
        return result;
      }).catch(function (error) {
        showCommandOutput(output, error.message || "ASF command failed.", true);
        return null;
      }).then(function () {
        if (button) button.disabled = false;
      });
    }

    function refreshPluginConfiguration() {
      if (!botNames.length) return;
      var requestingBot = botNames[0];
      callPluginCommand(requestingBot, "mktaliaslist").then(function (result) {
        showCommandOutput(document.getElementById("mb-aliases-output"), result, false);
      }).catch(function (error) {
        showCommandOutput(document.getElementById("mb-aliases-output"), error.message, true);
      });
      callPluginCommand(requestingBot, "monkeywatchlist").then(function (result) {
        showCommandOutput(document.getElementById("mb-watches-output"), result, false);
      }).catch(function (error) {
        showCommandOutput(document.getElementById("mb-watches-output"), error.message, true);
      });
    }

    function markNotificationsSeen() {
      if (!watchNotifications.length) {
        updateNotificationButton();
        return;
      }
      seenNotificationIds = watchNotifications.map(function (item) { return item.Id; }).filter(Boolean).slice(-100);
      try { localStorage.setItem(notificationStorageKey, JSON.stringify(seenNotificationIds)); } catch (error) { /* ignored */ }
      updateNotificationButton();
    }

    function updateNotificationButton() {
      var badge = document.getElementById("mb-button-badge");
      var button = document.getElementById("swm-launch");
      if (!badge || !button) return;
      var unread = watchNotifications.filter(function (item) {
        return item.Id && seenNotificationIds.indexOf(item.Id) < 0;
      });
      badge.textContent = unread.length > 99 ? "99+" : String(unread.length);
      badge.style.display = unread.length ? "block" : "none";
      button.title = unread.length
        ? unread.length + " new Monkey Business notification(s). Open the panel, then select Message watches."
        : "Open Monkey Business";
      button.setAttribute("aria-label", unread.length
        ? "Monkey Business, " + unread.length + " new notification(s)"
        : "Monkey Business");
    }

    function watchesTabVisible() {
      var overlay = document.getElementById("swm-overlay");
      var panel = document.getElementById("mb-panel-watches");
      return Boolean(overlay && !overlay.classList.contains("hide") && panel && !panel.classList.contains("hide"));
    }

    function hasUnreadNotifications() {
      return watchNotifications.some(function (item) {
        return item.Id && seenNotificationIds.indexOf(item.Id) < 0;
      });
    }

    function renderNotifications() {
      var target = document.getElementById("mb-watch-notifications");
      if (!target) return;
      if (!watchNotifications.length) {
        target.textContent = "No panel notifications yet.";
        updateNotificationButton();
        return;
      }
      target.textContent = watchNotifications.slice().reverse().slice(0, 10).map(function (item) {
        var date = item.CreatedAt ? new Date(item.CreatedAt).toLocaleString() : "";
        return "[" + date + "] " + item.BotName + " | " + item.SenderSteamID + " | Watch " +
          item.WatchId + "\n" + item.Message;
      }).join("\n\n");
      updateNotificationButton();
      /* The user is looking at the list, so new items are already seen. */
      if (watchesTabVisible() && hasUnreadNotifications()) markNotificationsSeen();
    }

    function pollWatchNotifications() {
      if (!isCommandsPage() || !botNames.length || notificationPollInProgress ||
          notificationCommandUnsupported || ipcAuthenticationRejected) return Promise.resolve();
      notificationPollInProgress = true;
      return callPluginCommand(botNames[0], "monkeywatchnotifications").then(function (result) {
        var match = /MBNOTIFICATIONS:\s*([A-Za-z0-9+/=]+)/i.exec(result);
        if (!match) {
          var responseText = String(result || "").replace(/\s+/g, " ").trim();
          if (isUnknownCommandText(responseText)) {
            notificationCommandUnsupported = true;
            var target = document.getElementById("mb-watch-notifications");
            if (target) {
              target.textContent = "Panel notifications are unavailable because the installed MonkeyBusinessPlugin does not support monkeywatchnotifications. Update the plugin DLL and restart ASF; the userscript alone cannot add this command.";
            }
            updateNotificationButton();
            return;
          }
          var detail = responseText ? responseText.slice(0, 240) : "(empty response)";
          throw new Error("Could not read the message-watch notification response from ASF: " + detail + ".");
        }
        var decoded = decodeBase64Text(match[1]);
        var events;
        try {
          events = JSON.parse(decoded);
        } catch (error) {
          throw new Error("ASF returned malformed panel notifications. Check that the plugin is up to date.");
        }
        if (!Array.isArray(events)) throw new Error("ASF returned an invalid message-watch notification list.");
        watchNotifications = events.filter(function (item) {
          return item && typeof item.Id === "string" && item.Id && typeof item.Message === "string";
        });
        renderNotifications();
      }).catch(function (error) {
        if (ipcAuthenticationRejected || (error && error.ipcPasswordMissing)) return;
        setApiStatus(error.message || "Failed to load message-watch notifications.", true);
      }).then(function () {
        notificationPollInProgress = false;
      });
    }

    function selectedBot(selectId) {
      return document.getElementById(selectId).value;
    }

    var maxedInfoSeq = 0;

    function refreshMaxedInfo() {
      var info = document.getElementById("mb-maxed-info");
      var count = document.getElementById("mb-maxed-count");
      var source = selectedBot("mb-maxed-source");
      if (!info || !count) return Promise.resolve();
      if (!source || !botNames.length) {
        info.textContent = "Choose a source bot to see maxed badges and ready cards.";
        count.textContent = "0 cards";
        return Promise.resolve();
      }
      var seq = ++maxedInfoSeq;
      var ignoreEvents = document.getElementById("mb-maxed-ignore-events");
      var eventsFlag = ignoreEvents && !ignoreEvents.checked ? " --include-events" : " --ignore-events";
      info.textContent = "Reading maxed badges for " + source + "...";
      return callPluginCommand(botNames[0], "mktmaxedinfo " + source + eventsFlag).then(function (result) {
        if (seq !== maxedInfoSeq) return;
        var match = /MBMAXEDINFO:\s*([A-Za-z0-9+/=]+)/i.exec(String(result || ""));
        if (!match) {
          var text = String(result || "").replace(/\s+/g, " ").trim();
          if (isUnknownCommandText(text)) {
            info.textContent = "Update the plugin DLL and restart ASF to see maxed badge counts.";
            return;
          }
          info.textContent = text ? text.slice(0, 240) : "Could not read maxed badge counts.";
          return;
        }
        var data;
        try {
          data = JSON.parse(decodeBase64Text(match[1]));
        } catch (error) {
          info.textContent = "ASF returned malformed maxed badge data.";
          return;
        }
        var cards = Number(data.Cards) || 0;
        var badges = Number(data.MaxedBadges) || 0;
        var limit = Number(data.BatchLimit) || 256;
        var ignored = Number(data.IgnoredEventCards) || 0;
        count.textContent = cards + (cards === 1 ? " card" : " cards");
        info.textContent = badges + (badges === 1 ? " maxed badge" : " maxed badges") + " on " + (data.BotName || source) +
          ". " + cards + (cards === 1 ? " tradable card is ready to send" : " tradable cards are ready to send") +
          " (up to " + limit + " per trade)." +
          (ignored > 0 ? " Ignored " + ignored + (ignored === 1 ? " event card." : " event cards.") : "");
      }).catch(function (error) {
        if (seq !== maxedInfoSeq) return;
        info.textContent = error.message || "Could not read maxed badge counts.";
      });
    }

    var boosterState = { seq: 0, bot: "", data: null };

    function formatGemCount(value) {
      return Number(value || 0).toLocaleString("en-US");
    }

    function formatBoosterTime(unix) {
      var date = new Date(Number(unix) * 1000);
      if (isNaN(date.getTime())) return "";
      return date.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    function renderBoosterPacks() {
      var packs = document.getElementById("mb-boost-packs");
      var data = boosterState.data;
      packs.textContent = "";
      var owned = data && Array.isArray(data.Boosters) ? data.Boosters : [];
      if (!owned.length) {
        var empty = document.createElement("p");
        empty.className = "muted note";
        empty.textContent = "No booster packs in this bot inventory.";
        packs.appendChild(empty);
        return;
      }
      owned.forEach(function (pack) {
        var row = document.createElement("div");
        row.className = "mb-boost-pack-row";
        var name = document.createElement("span");
        name.className = "mb-boost-name";
        name.textContent = pack.Name || ("App " + pack.AppID);
        name.title = (pack.Name || "") + " (app " + pack.AppID + ")";
        row.appendChild(name);
        var count = document.createElement("span");
        count.className = "pill";
        count.textContent = "x" + Number(pack.Count || 0);
        row.appendChild(count);
        var trade = document.createElement("span");
        trade.className = "pill";
        trade.textContent = pack.Tradable ? "Tradable" : "Not tradable";
        row.appendChild(trade);
        if (pack.Marketable) {
          var market = document.createElement("span");
          market.className = "pill";
          market.textContent = "Marketable";
          row.appendChild(market);
        }
        packs.appendChild(row);
      });
    }

    function renderBoosterList() {
      var list = document.getElementById("mb-boost-list");
      var data = boosterState.data;
      var filterNode = document.getElementById("mb-boost-filter");
      var filter = filterNode ? filterNode.value.trim().toLowerCase() : "";
      list.textContent = "";
      if (!data) return;
      var entries = Array.isArray(data.Entries) ? data.Entries.slice() : [];
      entries.sort(function (a, b) {
        var aOff = a.Unavailable ? 1 : 0;
        var bOff = b.Unavailable ? 1 : 0;
        if (aOff !== bOff) return aOff - bOff;
        return String(a.Name || "").localeCompare(String(b.Name || ""));
      });
      if (filter) {
        entries = entries.filter(function (entry) {
          return String(entry.Name || "").toLowerCase().indexOf(filter) >= 0 || String(entry.AppID) === filter;
        });
      }
      var autoApps = {};
      if (Array.isArray(data.AutoRules)) {
        data.AutoRules.forEach(function (rule) { autoApps[String(rule.AppID)] = true; });
      }
      if (!entries.length) {
        var empty = document.createElement("p");
        empty.className = "muted note";
        empty.textContent = filter ? "No games match the filter." : "No booster packs can be crafted on this bot right now.";
        list.appendChild(empty);
        return;
      }
      entries.forEach(function (entry) {
        var row = document.createElement("div");
        row.className = "mb-boost-row" + (entry.Unavailable ? " unavailable" : "");
        var name = document.createElement("span");
        name.className = "mb-boost-name";
        name.textContent = entry.Name || ("App " + entry.AppID);
        name.title = (entry.Name || "") + " (app " + entry.AppID + ")";
        row.appendChild(name);
        if (entry.Unavailable) {
          var status = document.createElement("span");
          status.className = "mb-boost-status";
          status.textContent = entry.AvailableAt ? "Available again " + entry.AvailableAt : "Not available now";
          row.appendChild(status);
        } else {
          var price = document.createElement("span");
          price.className = "pill";
          price.textContent = formatGemCount(entry.Price) + " gems";
          row.appendChild(price);
          var count = document.createElement("input");
          count.type = "number";
          count.min = "1";
          count.max = "100";
          count.step = "1";
          count.value = "1";
          count.setAttribute("aria-label", "Pack count for " + (entry.Name || entry.AppID));
          row.appendChild(count);
          var button = document.createElement("button");
          button.type = "button";
          button.className = "primary";
          button.textContent = "Craft";
          button.setAttribute("data-boost-craft", String(entry.AppID));
          button.setAttribute("data-boost-name", entry.Name || ("App " + entry.AppID));
          button.setAttribute("data-boost-price", String(Number(entry.Price) || 0));
          row.appendChild(button);
          var inAuto = Boolean(autoApps[String(entry.AppID)]);
          var autoButton = document.createElement("button");
          autoButton.type = "button";
          autoButton.textContent = inAuto ? "In auto" : "Auto";
          autoButton.disabled = inAuto;
          autoButton.title = inAuto ? "This game is in the auto-craft queue" : "Add this game to the auto-craft queue";
          autoButton.setAttribute("data-boost-auto-add", String(entry.AppID));
          row.appendChild(autoButton);
        }
        list.appendChild(row);
      });
    }

    function renderBoosterAuto() {
      var data = boosterState.data;
      var toggle = document.getElementById("mb-boost-auto-on");
      var list = document.getElementById("mb-boost-auto-list");
      var rules = data && Array.isArray(data.AutoRules) ? data.AutoRules.slice() : [];
      rules.sort(function (a, b) {
        return String(a.Name || "").localeCompare(String(b.Name || ""));
      });
      toggle.checked = Boolean(data && data.AutoEnabled);
      toggle.disabled = !data || (!rules.length && !toggle.checked);
      list.textContent = "";
      if (!rules.length) {
        var empty = document.createElement("p");
        empty.className = "muted note";
        empty.textContent = "No games in the queue. Click Auto on a game above.";
        list.appendChild(empty);
        return;
      }
      rules.forEach(function (rule) {
        var row = document.createElement("div");
        row.className = "mb-boost-row";
        var name = document.createElement("span");
        name.className = "mb-boost-name";
        name.textContent = rule.Name || ("App " + rule.AppID);
        name.title = (rule.Name || "") + " (app " + rule.AppID + ")";
        row.appendChild(name);
        var status = document.createElement("span");
        status.className = "mb-boost-status";
        var cooldown = Number(rule.CooldownUntil) || 0;
        var cooling = cooldown > 0 && cooldown * 1000 > Date.now();
        if (cooling) {
          status.textContent = "Available again " + formatBoosterTime(cooldown);
          status.title = rule.LastResult || "";
        } else {
          status.textContent = rule.LastResult || "Waiting for the next check.";
        }
        row.appendChild(status);
        if (Number(rule.CraftedCount) > 0) {
          var crafted = document.createElement("span");
          crafted.className = "pill";
          crafted.textContent = "Crafted " + Number(rule.CraftedCount);
          row.appendChild(crafted);
        }
        var remove = document.createElement("button");
        remove.type = "button";
        remove.className = "danger";
        remove.textContent = "Remove";
        remove.setAttribute("data-boost-auto-remove", String(rule.AppID));
        remove.setAttribute("data-boost-name", rule.Name || ("App " + rule.AppID));
        row.appendChild(remove);
        list.appendChild(row);
      });
    }

    function renderBoosterData(source) {
      var data = boosterState.data;
      var summary = document.getElementById("mb-boost-summary");
      var results = document.getElementById("mb-boost-results");
      var shareBox = document.getElementById("mb-boost-share-gems");
      if (shareBox) {
        shareBox.disabled = !data;
        shareBox.checked = Boolean(data && data.GemSharingEnabled);
      }
      if (!data) {
        summary.textContent = "";
        results.classList.add("hide");
        document.getElementById("mb-boost-list").textContent = "";
        document.getElementById("mb-boost-packs").textContent = "";
        renderBoosterAuto();
        return;
      }
      var sacks = Number(data.Sacks) || 0;
      var tradableSacks = Number(data.TradableSacks) || 0;
      summary.textContent = (data.BotName || source) + ": " + formatGemCount(data.Gems) + " gems (tradable " +
        formatGemCount(data.TradableGems) + ", untradable " + formatGemCount(data.UntradableGems) + "), " +
        sacks + (sacks === 1 ? " sack" : " sacks") +
        (sacks ? " (" + tradableSacks + " tradable)" : "") + ".";
      results.classList.remove("hide");
      renderBoosterList();
      renderBoosterPacks();
      renderBoosterAuto();
    }

    function refreshBoosterInfo() {
      var info = document.getElementById("mb-boost-info");
      var readBtn = document.getElementById("mb-boost-read");
      var source = selectedBot("mb-boost-bot");
      if (!info) return Promise.resolve();
      if (!source || !botNames.length) {
        boosterState.seq++;
        boosterState.data = null;
        boosterState.bot = "";
        renderBoosterData("");
        info.textContent = "Choose a bot to read gems, booster packs and craftable packs.";
        return Promise.resolve();
      }
      var seq = ++boosterState.seq;
      boosterState.bot = source;
      boosterState.data = null;
      renderBoosterData(source);
      readBtn.disabled = true;
      info.textContent = "Reading boosters for " + source + "...";
      return callPluginCommand(botNames[0], "mktboosterinfo " + source).then(function (result) {
        if (seq !== boosterState.seq) return;
        readBtn.disabled = false;
        var match = /MBBOOSTER:\s*([A-Za-z0-9+/=]+)/i.exec(String(result || ""));
        if (!match) {
          var text = String(result || "").replace(/\s+/g, " ").trim();
          info.textContent = isUnknownCommandText(text)
            ? "Update the plugin DLL and restart ASF to use the booster manager."
            : (text ? text.slice(0, 300) : "Could not read boosters for " + source + ".");
          return;
        }
        var data;
        try {
          data = JSON.parse(decodeBase64Text(match[1]));
        } catch (error) {
          info.textContent = "ASF returned malformed booster data.";
          return;
        }
        boosterState.data = data;
        renderBoosterData(source);
        info.textContent = "Read boosters for " + (data.BotName || source) + ".";
      }).catch(function (error) {
        if (seq !== boosterState.seq) return;
        readBtn.disabled = false;
        info.textContent = error.message || "Could not read boosters.";
      });
    }

    function runBoosterAction(command, button) {
      var output = document.getElementById("mb-boost-output");
      if (!botNames.length) return;
      executePluginCommand(botNames[0], command, output, button).then(function () {
        if (boosterState.bot) refreshBoosterInfo();
      });
    }

    function itemLabel(count) {
      return count === 1 ? "1 item" : count + " items";
    }

    function isDigits(value) {
      return /^\d+$/.test(String(value).trim());
    }

    function numeric(value) {
      var text = String(value).trim();
      return isDigits(text) ? Number(text) : text;
    }

    function keyOf(appid, classid) {
      return appid + ":" + classid;
    }

    function entryKey(entry) {
      return String(entry.RealAppID) + ":" + String(entry.Type) + ":" + String(entry.ClassID);
    }

    function itemKey(item) {
      return String(item.RealAppID || item.AppID) + ":" + String(item.Type) + ":" + String(item.ClassID);
    }

    function validEntry(entry) {
      return entry && entry.Type && isDigits(entry.RealAppID) && isDigits(entry.ClassID);
    }

    function iconUrl(raw) {
      var text = String(raw || "").trim();
      if (!text) return "";
      if (/^https?:\/\//i.test(text)) return text;
      return "https://community.cloudflare.steamstatic.com/economy/image/" + text + "/96fx96f";
    }

    /* ---------- local storage (mirror of the file) ---------- */

    function saveLocal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        localStorage.setItem(ICONS_KEY, JSON.stringify(icons));
      } catch (error) {
        /* storage full or blocked: the file still works */
      }
    }

    function save() {
      saveLocal();
      if (pluginWhitelistAvailable) schedulePluginSave();
      else scheduleSave();
    }

    function restore() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) entries = parsed.filter(validEntry);
        }
      } catch (error) {
        entries = [];
      }
      try {
        var rawIcons = localStorage.getItem(ICONS_KEY);
        if (rawIcons) {
          var parsedIcons = JSON.parse(rawIcons);
          if (parsedIcons && typeof parsedIcons === "object") icons = parsedIcons;
        }
      } catch (error) {
        icons = {};
      }
      try {
        var rawNames = localStorage.getItem(NAMES_KEY);
        if (rawNames) {
          var parsedNames = JSON.parse(rawNames);
          if (parsedNames && typeof parsedNames === "object") appNames = parsedNames;
        }
      } catch (error) {
        appNames = {};
      }
    }

    function saveNames() {
      try {
        localStorage.setItem(NAMES_KEY, JSON.stringify(appNames));
      } catch (error) {
        /* ignored */
      }
      schedulePanelSave();
    }

    /* Write IDs as exact JSON integers, so large class IDs do not lose digits. */
    function jsonInteger(value) {
      var text = String(value == null ? "" : value).trim();
      if (!/^\d+$/.test(text)) return null;
      return text.replace(/^0+(?=\d)/, "");
    }

    function buildJson() {
      if (!entries.length) return "{\n  \"entries\": []\n}";
      var rows = entries.map(function (entry) {
        var realAppID = jsonInteger(entry.RealAppID);
        var classID = jsonInteger(entry.ClassID);
        if (realAppID === null || classID === null) return null;
        var fields = [
          "      \"realAppID\": " + realAppID,
          "      \"type\": " + JSON.stringify(entry.Type),
          "      \"classID\": " + classID
        ];
        if (entry.Name) fields.push("      \"name\": " + JSON.stringify(entry.Name));
        return "    {\n" + fields.join(",\n") + "\n    }";
      }).filter(Boolean);
      return "{\n  \"entries\": [\n" + rows.join(",\n") + "\n  ]\n}";
    }

    function parseWhitelist(text) {
      var data;
      try {
        data = JSON.parse(text);
      } catch (error) {
        return { error: "That file is not valid JSON." };
      }
      var list = Array.isArray(data) ? data : data && (data.entries || data.Entries);
      if (!Array.isArray(list)) {
        return { error: 'The file needs a top-level "entries" array.' };
      }
      var parsed = [];
      for (var i = 0; i < list.length; i++) {
        var raw = list[i] || {};
        var entry = {
          RealAppID: String(raw.realAppID == null ? (raw.RealAppID == null ? "" : raw.RealAppID) : raw.realAppID).trim(),
          Type: String(raw.type == null ? (raw.Type == null ? "" : raw.Type) : raw.type).trim(),
          ClassID: String(raw.classID == null ? (raw.ClassID == null ? "" : raw.ClassID) : raw.classID).trim(),
          Name: String(raw.name == null ? (raw.Name == null ? "" : raw.Name) : raw.name).trim()
        };
        if (!validEntry(entry)) {
          return { error: "Entry " + (i + 1) + " is incomplete. Each entry needs realAppID, type and classID." };
        }
        if (!parsed.some(function (other) {
          return entryKey(other) === entryKey(entry);
        })) {
          parsed.push(entry);
        }
      }
      return { entries: parsed };
    }

    /* One backup file holds the whitelist and all settings: the Whitelist
       settings, the Card trades settings and rules, and saved game names.
       Load it on another PC to copy all of them at once. */
    function buildBackupJson() {
      return JSON.stringify({
        format: "monkey-business-backup",
        version: 1,
        whitelist: entries.map(function (entry) {
          return {
            realAppID: entry.RealAppID,
            type: entry.Type,
            classID: entry.ClassID,
            name: entry.Name || ""
          };
        }),
        settings: settings,
        trades: {
          rules: { excludeEvents: tradeRules.excludeEvents, perfectMatches: tradeRules.perfectMatches },
          settings: readTradesSettings()
        },
        appNames: appNames
      }, null, 2);
    }

    function parseBackup(text) {
      var data;
      try {
        data = JSON.parse(text);
      } catch (error) {
        return { error: "That backup file is not valid JSON." };
      }
      if (!data || typeof data !== "object" || data.format !== "monkey-business-backup") {
        return { error: "That file is not a Monkey Business backup. Use Download backup to make one." };
      }
      if (!Array.isArray(data.whitelist)) {
        return { error: "The backup file has no whitelist list." };
      }
      var parsed = parseWhitelist(JSON.stringify({ entries: data.whitelist }));
      if (parsed.error) return { error: parsed.error };
      return {
        entries: parsed.entries,
        settings: data.settings,
        trades: data.trades,
        appNames: data.appNames
      };
    }

    /* ---------- small helpers ---------- */

    function showStatus(message) {
      el.status.textContent = message;
      el.status.classList.remove("hide");
      clearTimeout(showStatus.timer);
      showStatus.timer = setTimeout(function () {
        el.status.classList.add("hide");
      }, 6000);
    }

    function showError(node, message) {
      node.textContent = message;
      node.classList.remove("hide");
    }

    function hideError(node) {
      node.textContent = "";
      node.classList.add("hide");
    }

    function addEntry(entry) {
      var exists = entries.some(function (other) {
        return entryKey(other) === entryKey(entry);
      });
      if (exists) return false;
      entries.push(entry);
      return true;
    }

    function inWhitelist(item) {
      return entries.some(function (entry) { return entryKey(entry) === itemKey(item); });
    }

    /* ---------- the item-whitelist.json file ---------- */

    var fsSupported = typeof window.showSaveFilePicker === "function";
    var fileHandle = null;
    var autoSave = false;
    var saveTimer = null;
    var pluginWhitelistAvailable = null;
    var pluginSaveTimer = null;
    var pluginPanelAvailable = null;
    var panelSaveTimer = null;

    function idbOpen() {
      return new Promise(function (resolve, reject) {
        var request = indexedDB.open("swm-store", 1);
        request.onupgradeneeded = function () {
          if (!request.result.objectStoreNames.contains("handles")) {
            request.result.createObjectStore("handles");
          }
        };
        request.onsuccess = function () { resolve(request.result); };
        request.onerror = function () { reject(request.error); };
      });
    }

    function idbGet(key) {
      return idbOpen().then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction("handles", "readonly");
          var get = tx.objectStore("handles").get(key);
          get.onsuccess = function () { resolve(get.result || null); };
          get.onerror = function () { resolve(null); };
        });
      }).catch(function () { return null; });
    }

    function idbSet(key, value) {
      return idbOpen().then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction("handles", "readwrite");
          tx.objectStore("handles").put(value, key);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        });
      }).catch(function () { return false; });
    }

    function setFileState(text) {
      el.fileState.textContent = text;
    }

    function scheduleSave() {
      if (!fileHandle || !autoSave) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { writeNow(false); }, 700);
    }

    /* The plugin owns item-whitelist.json in the ASF plugin folder. */
    function schedulePluginSave() {
      clearTimeout(pluginSaveTimer);
      pluginSaveTimer = setTimeout(saveWhitelistToPlugin, 400);
    }

    function saveWhitelistToPlugin() {
      if (!pluginWhitelistAvailable || !botNames.length) return Promise.resolve(false);
      var payload = encodeBase64Text(buildJson());
      return callPluginCommand(botNames[0], "mktwhitelistsave " + payload).then(function (result) {
        var reply = String(result || "").replace(/\s+/g, " ").trim();
        if (!/Whitelist saved with \d+ entries/i.test(reply)) {
          throw new Error(reply ? reply.slice(0, 200) : "ASF gave an empty response.");
        }
        setFileState("item-whitelist.json saved");
        hideError(el.fileError);
        return true;
      }).catch(function (error) {
        setFileState("item-whitelist.json not saved");
        showError(el.fileError, "Could not save item-whitelist.json in the ASF plugin folder: " + (error.message || "ASF error"));
        return false;
      });
    }

    function loadWhitelistFromPlugin() {
      if (!botNames.length) return Promise.resolve(false);
      return callPluginCommand(botNames[0], "mktwhitelist").then(function (result) {
        var match = /MBWHITELIST:\s*([A-Za-z0-9+/=]+)/i.exec(String(result || ""));
        if (!match) {
          var text = String(result || "").replace(/\s+/g, " ").trim();
          if (isUnknownCommandText(text)) {
            pluginWhitelistAvailable = false;
            setFileState("item-whitelist.json not connected");
            return false;
          }
          throw new Error(text ? text.slice(0, 200) : "ASF gave an empty response.");
        }
        var parsed = parseWhitelist(decodeBase64Text(match[1]));
        if (parsed.error) throw new Error(parsed.error);
        pluginWhitelistAvailable = true;
        autoSave = false;
        fileHandle = null;
        clearTimeout(saveTimer);
        clearTimeout(pluginSaveTimer);
        el.connect.classList.add("hide");
        setFileState("item-whitelist.json managed by ASF");
        el.fileHelp.textContent = "item-whitelist.json is loaded and saved by the plugin. Download and Load remain as backup.";
        entries = parsed.entries;
        saveLocal();
        render();
        focusWhitelisted();
        return true;
      }).catch(function (error) {
        if (pluginWhitelistAvailable === null) pluginWhitelistAvailable = false;
        setFileState("item-whitelist.json not loaded from ASF");
        showError(el.fileError, "Could not load item-whitelist.json from the ASF plugin folder: " + (error.message || "ASF error"));
        return false;
      });
    }

    /* The panel saves its settings, game names and last inventory with the
       plugin in the ASF plugin folder (panel-data.json). The browser copy
       stays as a backup. Secrets (passwords, API keys, trade tokens) are
       never part of this data. */
    function panelDataSnapshot() {
      return {
        version: 1,
        settings: settings,
        trades: {
          rules: { excludeEvents: tradeRules.excludeEvents, perfectMatches: tradeRules.perfectMatches },
          settings: readTradesSettings()
        },
        appNames: appNames,
        inventory: {
          link: savedLink(),
          account: signedOutHere ? null : savedAccount(),
          items: loaded
        }
      };
    }

    function schedulePanelSave() {
      clearTimeout(panelSaveTimer);
      panelSaveTimer = setTimeout(savePanelDataToPlugin, 600);
    }

    panelSaveRequest = schedulePanelSave;

    function savePanelDataToPlugin() {
      if (pluginPanelAvailable !== true || !botNames.length) return Promise.resolve(false);
      var payload;
      try {
        payload = encodeBase64Text(JSON.stringify(panelDataSnapshot()));
      } catch (error) {
        return Promise.resolve(false);
      }
      return callPluginCommand(botNames[0], "mktpanelsave " + payload).then(function (result) {
        var reply = String(result || "").replace(/\s+/g, " ").trim();
        return /Panel data saved/i.test(reply);
      }).catch(function () {
        return false;
      });
    }

    function applyPanelData(data) {
      if (!data || typeof data !== "object") return;
      if (data.settings && typeof data.settings === "object") {
        applySettingsData(data.settings);
        saveSettings();
        fillSettingsBoxes();
      }
      if (data.trades && typeof data.trades === "object") {
        if (data.trades.rules) applyTradeRulesData(data.trades.rules);
        if (data.trades.settings) applyTradesSettingsData(data.trades.settings);
      }
      if (data.appNames && typeof data.appNames === "object") {
        Object.keys(data.appNames).forEach(function (id) {
          if (/^\d+$/.test(id) && typeof data.appNames[id] === "string" && data.appNames[id]) {
            appNames[id] = data.appNames[id];
          }
        });
        try { localStorage.setItem(NAMES_KEY, JSON.stringify(appNames)); } catch (error) { /* ignored */ }
      }
      var inv = data.inventory;
      if (!loaded.length && inv && typeof inv === "object" && Array.isArray(inv.items) && inv.items.length) {
        var items = inv.items.filter(function (item) {
          return item && isDigits(String(item.AppID || "")) && isDigits(String(item.ClassID || "")) && item.Name;
        });
        if (!items.length) return;
        if (typeof inv.link === "string" && inv.link) {
          rememberLink(inv.link);
          el.invUrl.value = inv.link;
        }
        if (inv.account && /^\d{17}$/.test(String(inv.account.steamid || "")) && !signedOutHere) {
          showAccount(inv.account);
          saveAccount(inv.account);
        }
        loaded = items;
        loaded.forEach(function (item) {
          if (!item.AppName) item.AppName = appNames[item.AppID] || "";
        });
        fillTypeFilter();
        sortItems(loaded);
        page = 1;
        renderPicker();
        focusWhitelisted();
        el.loadNote.textContent = "Loaded " + itemLabel(loaded.length) + " items from the copy saved in the ASF plugin folder. Press Load my inventory to read Steam again.";
        el.loadNote.classList.remove("hide");
      }
    }

    function loadPanelDataFromPlugin() {
      if (!botNames.length) return Promise.resolve(false);
      return callPluginCommand(botNames[0], "mktpanelload").then(function (result) {
        var match = /MBPANEL:\s*([A-Za-z0-9+/=]+)/i.exec(String(result || ""));
        if (!match) {
          var text = String(result || "").replace(/\s+/g, " ").trim();
          if (isUnknownCommandText(text)) {
            pluginPanelAvailable = false;
            return false;
          }
          throw new Error(text ? text.slice(0, 200) : "ASF gave an empty response.");
        }
        pluginPanelAvailable = true;
        var data = null;
        try { data = JSON.parse(decodeBase64Text(match[1])); } catch (error) { data = null; }
        if (!data || typeof data !== "object") throw new Error("The saved panel data is not valid.");
        applyPanelData(data);
        return true;
      }).catch(function (error) {
        if (pluginPanelAvailable === null) pluginPanelAvailable = false;
        setApiStatus("Could not load panel data from the ASF plugin folder: " + (error.message || "ASF error"), true);
        return false;
      });
    }

    function writeNow(manual) {
      if (!fileHandle) {
        if (manual) showError(el.fileError, "Press Connect Whitelist first.");
        return Promise.resolve(false);
      }
      var text = buildJson();
      return fileHandle.createWritable()
        .then(function (stream) {
          return stream.write(text).then(function () { return stream.close(); });
        })
        .then(function () {
          setFileState("item-whitelist.json saved");
          hideError(el.fileError);
          if (manual) showStatus("Saved " + itemLabel(entries.length) + " to item-whitelist.json.");
          return true;
        })
        .catch(function (error) {
          autoSave = false;
          setFileState("item-whitelist.json not saved");
          showError(el.fileError, "Could not write item-whitelist.json. Press Connect Whitelist again. (" +
            ((error && error.name) || "error") + ")");
          return false;
        });
    }

    function readHandle(handle) {
      return handle.getFile().then(function (file) { return file.text(); });
    }

    /* Read the file. It wins over the copy in this browser. */
    function applyFileText(text) {
      if (pluginWhitelistAvailable) return { skipped: true };
      var clean = String(text || "").trim();
      if (!clean) return { empty: true };
      var result = parseWhitelist(clean);
      if (result.error) return { error: result.error };
      entries = result.entries;
      saveLocal();
      render();
      focusWhitelisted();
      return { entries: result.entries };
    }

    function startAuto(readIt) {
      if (pluginWhitelistAvailable) return Promise.resolve();
      autoSave = true;
      setFileState("item-whitelist.json connected");
      if (!readIt) return Promise.resolve();
      return readHandle(fileHandle)
        .then(function (text) {
          var result = applyFileText(text);
          if (result.empty) {
            var text2 = buildJson();
            return fileHandle.createWritable().then(function (stream) {
              return stream.write(text2).then(function () { return stream.close(); });
            });
          }
          if (result.error) {
            autoSave = false;
            setFileState("item-whitelist.json not read");
            showError(el.fileError, result.error + " Nothing was written to the file.");
          }
        })
        .catch(function () {
          autoSave = false;
          setFileState("item-whitelist.json not read");
        });
    }

    function connectFile() {
      if (pluginWhitelistAvailable) return;
      if (!fsSupported) {
        showError(el.fileError, "This browser cannot write a file by itself. Use Download and Load instead.");
        return;
      }
      hideError(el.fileError);
      var pick = window.showSaveFilePicker({
        suggestedName: "item-whitelist.json",
        types: [{ description: "JSON file", accept: { "application/json": [".json"] } }]
      });
      pick.then(function (handle) {
        fileHandle = handle;
        return idbSet("whitelist", handle).then(function () { return readHandle(handle); });
      }).then(function (text) {
        var clean = String(text || "").trim();
        if (!clean) {
          autoSave = true;
          return writeNow(false).then(function (ok) {
            setFileState("item-whitelist.json connected");
            if (ok) showStatus("Created item-whitelist.json with " + itemLabel(entries.length) + ". It saves by itself now.");
          });
        }
        var result = applyFileText(clean);
        if (result.error) {
          autoSave = false;
          setFileState("item-whitelist.json not read");
          showError(el.fileError, result.error + " Nothing was written to the file.");
          return;
        }
        if (result.empty) {
          autoSave = true;
          return writeNow(false).then(function () {
            setFileState("item-whitelist.json connected");
            showStatus("item-whitelist.json is empty. Saved your " + itemLabel(entries.length) + ".");
          });
        }
        autoSave = true;
        setFileState("item-whitelist.json connected");
        showStatus("Loaded " + itemLabel(entries.length) + " from item-whitelist.json. It saves by itself now.");
      }).catch(function (error) {
        if (error && error.name === "AbortError") return;
        showError(el.fileError, "Could not open the file. " + ((error && error.message) || ""));
      });
    }

    function initFile() {
      if (!fsSupported) {
        setFileState("no automatic file");
        el.fileHelp.textContent = "This browser cannot save a file by itself. Use Download and Load instead.";
        el.connect.disabled = true;
        el.filePath.textContent = "";
        return;
      }
      el.filePath.textContent = "ASF folder: plugins/item-whitelist.json";
      idbGet("whitelist").then(function (handle) {
        if (!handle || pluginWhitelistAvailable) return;
        fileHandle = handle;
        return handle.queryPermission({ mode: "readwrite" }).then(function (permission) {
          if (permission === "granted") return startAuto(true);
          setFileState("press Connect Whitelist");
        });
      }).catch(function () {
        /* the manual buttons still work */
      });
    }

    /* ---------- the whitelist table ---------- */

    function render() {
      el.count.textContent = itemLabel(entries.length);
      sortItems(loaded);
      renderPicker();
    }

    /* ---------- loaded inventory ---------- */

    /* Read each item type from the Steam tags first, then from the text. */
    function mapSteamType(description) {
      var tags = Array.isArray(description.tags) ? description.tags : [];
      var exact = [];
      var words = [];
      for (var i = 0; i < tags.length; i++) {
        exact.push(String(tags[i].internal_name || "").toLowerCase());
        exact.push(String(tags[i].localized_tag_name || "").toLowerCase());
        words.push(tags[i].localized_tag_name || "", tags[i].internal_name || "", tags[i].name || "");
      }

      if (exact.indexOf("emoticon") >= 0) return "Emoticon";
      if (exact.indexOf("background") >= 0 || exact.indexOf("profilebackground") >= 0) return "ProfileBackground";

      words.push(description.type || "", description.market_name || "", description.market_hash_name || "");
      var raw = words.join(" ").toLowerCase();

      if (raw.indexOf("emoticon") >= 0) return "Emoticon";
      if (raw.indexOf("background") >= 0) return "ProfileBackground";
      if (raw.indexOf("foil") >= 0) return "FoilTradingCard";
      if (exact.indexOf("tradingcard") >= 0) return "TradingCard";
      if (raw.indexOf("card") >= 0) return "TradingCard";
      return "Other";
    }

    /* The real app ID is the game the item comes from. Steam sends it as
       market_fee_app, or in a tag named app_<number>. */
    function realAppId(description) {
      var fee = String(description.market_fee_app == null ? "" : description.market_fee_app);
      if (isDigits(fee) && Number(fee) > 0) return fee;
      var tags = Array.isArray(description.tags) ? description.tags : [];
      for (var i = 0; i < tags.length; i++) {
        var found = /^app_(\d+)$/.exec(String(tags[i].internal_name || ""));
        if (found) return found[1];
      }
      var own = String(description.appid == null ? "" : description.appid);
      return isDigits(own) ? own : "";
    }

    /* Steam marks sale and award cards with an Event tag, for example
       Winter Sale 2026 cards. */
    function isEventDescription(description) {
      var tags = Array.isArray(description.tags) ? description.tags : [];
      for (var i = 0; i < tags.length; i++) {
        if (String(tags[i].internal_name || "").trim().toLowerCase() === "event") return true;
      }
      return false;
    }

    /* Steam marks each item as tradable or not. Missing information counts as tradable. */
    function tradableFlag(description) {
      var raw = description.tradable;
      if (raw === undefined || raw === null || raw === "") return true;
      return String(raw) === "1" || raw === true || String(raw).toLowerCase() === "true";
    }

    function gameLabel(item) {      return item.AppName || "App " + item.AppID;
    }

    function byName(a, b) {
      var an = a.Name.toLowerCase();
      var bn = b.Name.toLowerCase();
      if (an === bn) return 0;
      return an < bn ? -1 : 1;
    }

    function byType(a, b) {
      if (a.Type === b.Type) return 0;
      return a.Type < b.Type ? -1 : 1;
    }

    /* The group you chose to show first comes before the rest. */
    function sortItems(items) {
      var mode = picker.sort.value;
      items.sort(function (a, b) {
        var listedA = inWhitelist(a) ? 1 : 0;
        var listedB = inWhitelist(b) ? 1 : 0;
        if (settings.whitelistFirst && listedA !== listedB) return listedB - listedA;
        if (settings.whitelistLast && listedA !== listedB) return listedA - listedB;
        var place = groupRank(a.Group) - groupRank(b.Group);
        if (place !== 0) return place;
        if (mode === "name") return byName(a, b);
        if (mode === "type") return byType(a, b) || byName(a, b);
        var ga = gameLabel(a).toLowerCase();
        var gb = gameLabel(b).toLowerCase();
        if (ga !== gb) return ga < gb ? -1 : 1;
        return byType(a, b) || byName(a, b);
      });
    }

    function normalizeInventory(data) {
      var counts = {};
      (data.assets || []).forEach(function (asset) {
        var key = keyOf(String(asset.appid), String(asset.classid));
        counts[key] = (counts[key] || 0) + 1;
      });

      var seen = {};
      var items = [];
      (data.descriptions || []).forEach(function (description) {
        var appid = String(description.appid == null ? "" : description.appid);
        var classid = String(description.classid == null ? "" : description.classid);
        var name = String(description.name || description.market_hash_name || "").trim();
        if (!isDigits(appid) || !isDigits(classid) || !name) return;
        var key = keyOf(appid, classid);
        if (seen[key]) return;
        seen[key] = true;
        var type = mapSteamType(description);
        items.push({
          AppID: appid,
          RealAppID: realAppId(description) || appid,
          ClassID: classid,
          Name: name,
          Type: type,
          Group: GROUP_OF_TYPE[type] || "",
          Icon: iconUrl(description.icon_url),
          AppName: appNames[appid] || "",
          Count: counts[key] || 0,
          Tradable: tradableFlag(description)
        });
      });

      sortItems(items);
      return items;
    }

    /* Game names come from the Steam store. They are cached in this browser. */
    function loadAppNames(items) {
      var ids = [];
      items.forEach(function (item) {
        if (ids.indexOf(item.AppID) < 0) ids.push(item.AppID);
      });
      var missing = ids.filter(function (id) {
        return !appNames[id];
      }).slice(0, 30);

      if (appNames["753"] === undefined) {
        appNames["753"] = "Steam";
        saveNames();
      }

      function apply() {
        items.forEach(function (item) {
          item.AppName = appNames[item.AppID] || "";
        });
      }

      if (!missing.length) {
        apply();
        return Promise.resolve();
      }

      var jobs = missing.map(function (id) {
        return steamGet(STORE + "/api/appdetails?appids=" + encodeURIComponent(id) + "&l=english&filters=basic")
          .then(function (reply) {
            var data = null;
            try { data = JSON.parse(reply.text); } catch (error) { data = null; }
            var row = data && data[String(id)];
            if (row && row.success && row.data && row.data.name) {
              appNames[id] = id === "753" ? "Steam" : String(row.data.name);
            } else {
              appNames[id] = "";
            }
          })
          .catch(function () { appNames[id] = ""; });
      });

      return Promise.all(jobs).then(function () {
        saveNames();
        apply();
      });
    }

    /* ---------- picker ---------- */

    function groupCounts() {
      var counts = {};
      loaded.forEach(function (item) {
        if (!item.Group || !groupEnabled(item.Group)) return;
        counts[item.Group] = (counts[item.Group] || 0) + 1;
      });
      return counts;
    }

    /* The list shows only the three types that can go on the whitelist. */
    function fillTypeFilter() {
      var counts = groupCounts();
      var order = groupOrder();
      var current = picker.type.value;
      picker.type.textContent = "";

      var all = document.createElement("option");
      all.value = "";
      all.textContent = "All types";
      picker.type.appendChild(all);

      order.forEach(function (group) {
        if (!counts[group]) return;
        var option = document.createElement("option");
        option.value = group;
        option.textContent = GROUP_LABEL[group] + " (" + counts[group] + ")";
        picker.type.appendChild(option);
      });

      var keep = false;
      for (var i = 0; i < picker.type.options.length; i++) {
        if (picker.type.options[i].value === current) keep = true;
      }
      picker.type.value = keep ? current : "";
    }

    function updatePickCount() {
      var adds = 0;
      loaded.forEach(function (item) {
        var key = itemKey(item);
        if (tickedKeys[key] && !inWhitelist(item)) adds++;
      });
      var removes = Object.keys(removeKeys).length;
      if (!adds && !removes) {
        picker.add.title = "There is no change to save.";
        picker.add.disabled = true;
        return;
      }
      picker.add.disabled = false;
      var parts = [];
      if (adds) parts.push("add " + itemLabel(adds));
      if (removes) parts.push("remove " + itemLabel(removes));
      picker.add.title = "Save: " + parts.join(", ") + ".";
    }

    function renderPicker() {
      if (!loaded.length) {
        picker.wrap.classList.add("hide");
        return;
      }
      if (!settings.showInventory) {
        picker.wrap.classList.add("hide");
        picker.grid.textContent = "";
        picker.pager.classList.add("hide");
        picker.pager.textContent = "";
        return;
      }
      picker.wrap.classList.remove("hide");

      var type = picker.type.value;
      var size = settings.pageSize;
      var matches = loaded.filter(function (item) {
        if (!item.Group) return false;                 /* not a card, background or emoticon */
        if (!groupEnabled(item.Group)) return false;   /* hidden by Settings */
        if (!settings.showUntradable && item.Tradable === false) return false;
        if (type && item.Group !== type) return false;
        if (listedOnly && !inWhitelist(item)) return false;
        return true;
      });

      var pages = Math.max(1, Math.ceil(matches.length / size));
      if (page > pages) page = pages;
      if (page < 1) page = 1;
      shownItems = matches.slice((page - 1) * size, page * size);

      picker.grid.textContent = "";
      shownItems.forEach(function (item) {
        var key = itemKey(item);
        var already = inWhitelist(item);

        var card = document.createElement("label");
        card.className = "item-card" + (already ? " in-list" : "");
        card.title = item.Name + " | App ID " + item.AppID + " | Class ID " + item.ClassID;

        var box = document.createElement("input");
        box.type = "checkbox";
        box.checked = already ? !removeKeys[key] : !!tickedKeys[key];
        box.addEventListener("change", function () {
          if (already) {
            if (box.checked) delete removeKeys[key];
            else removeKeys[key] = true;
          } else if (box.checked) {
            tickedKeys[key] = true;
          } else {
            delete tickedKeys[key];
          }
          card.classList.toggle("in-list", already ? !removeKeys[key] : inWhitelist(item));
          updatePickCount();
        });
        card.appendChild(box);

        var thumb = document.createElement("div");
        thumb.className = "thumb";
        if (item.Icon) {
          var image = document.createElement("img");
          image.src = item.Icon;
          image.alt = "";
          image.loading = "lazy";
          image.addEventListener("error", function () { image.remove(); });
          thumb.appendChild(image);
        }
        card.appendChild(thumb);

        var name = document.createElement("div");
        name.className = "item-name";
        name.textContent = item.Name;
        card.appendChild(name);

        var meta = document.createElement("div");
        meta.className = "item-meta";
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = TYPE_LABEL[item.Type] || item.Type;
        meta.appendChild(tag);
        var game = document.createElement("span");
        game.className = "game";
        game.textContent = gameLabel(item);
        meta.appendChild(game);
        if (item.Count > 1) {
          var count = document.createElement("span");
          count.textContent = "x" + item.Count;
          meta.appendChild(count);
        }
        if (item.Tradable === false) {
          var noTrade = document.createElement("span");
          noTrade.textContent = "not tradable";
          meta.appendChild(noTrade);
        }
        if (already) {
          var mark = document.createElement("span");
          mark.style.color = "#7ad17a";
          mark.textContent = "in whitelist";
          meta.appendChild(mark);
        }
        card.appendChild(meta);

        picker.grid.appendChild(card);
      });

      picker.empty.classList.toggle("hide", matches.length > 0);
      picker.count.textContent = itemLabel(matches.length);
      renderPager(pages);
      updatePickCount();
    }

    function renderPager(pages) {
      picker.pager.textContent = "";
      if (pages <= 1) {
        picker.pager.classList.add("hide");
        return;
      }
      picker.pager.classList.remove("hide");

      var label = document.createElement("span");
      label.className = "page-label";
      label.textContent = "Page " + page + " of " + pages;
      picker.pager.appendChild(label);

      function addButton(text, target, disabled, current) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.disabled = disabled;
        if (current) button.className = "current";
        button.addEventListener("click", function () {
          page = target;
          renderPicker();
          picker.wrap.scrollIntoView({ block: "start" });
        });
        picker.pager.appendChild(button);
      }

      addButton("First", 1, page === 1, false);
      addButton("Prev", page - 1, page === 1, false);

      var start = Math.max(1, page - 2);
      var end = Math.min(pages, start + 4);
      start = Math.max(1, end - 4);
      for (var i = start; i <= end; i++) addButton(String(i), i, i === page, i === page);

      addButton("Next", page + 1, page === pages, false);
      addButton("Last", pages, page === pages, false);
    }

    /* Whitelist and inventory together: show the whitelisted items ticked. */
    function focusWhitelisted() {
      if (!loaded.length) return 0;
      var found = loaded.filter(inWhitelist).length;
      page = 1;
      renderPicker();
      if (!settings.showInventory) return 0;
      if (found) {
        var note = found === 1
          ? "Your 1 whitelisted item is ticked in the inventory."
          : "Your " + found + " whitelisted items are ticked in the inventory.";
        note += " Untick one, then press Save to remove it.";
        var missing = entries.length - found;
        if (missing > 0) note += " " + itemLabel(missing) + " of the whitelist are not in this list (not in this inventory, or hidden by Settings).";
        el.loadNote.textContent = note;
        el.loadNote.classList.remove("hide");
      }
      return found;
    }

    /* ---------- your Steam account ---------- */

    /* The name and the picture come from the profile page of the link. */
    function showAccount(info) {
      steamid = String(info.steamid || "");
      var number = Number(steamid) - 76561197960265728;
      accountid = number > 0 ? String(number) : "";
      el.account.classList.remove("hide");
      el.accountId.textContent = "Account " + steamid;
      el.name.textContent = info.name ? String(info.name) : "";
      if (info.avatar) {
        el.avatar.src = String(info.avatar);
        el.avatar.alt = el.name.textContent;
        el.avatar.style.visibility = "visible";
      } else {
        el.avatar.removeAttribute("src");
        el.avatar.alt = "";
        el.avatar.style.visibility = "hidden";
      }
    }

    function showSignedOut() {
      steamid = "";
      accountid = "";
      el.account.classList.add("hide");
      saveAccount(null);
    }

    /* Sign out of this tool only. The Steam sign-in in this browser stays. */
    function signOutHere() {
      signedOutHere = true;
      saveSignedOut();
      showSignedOut();
      loaded = [];
      shownItems = [];
      tickedKeys = {};
      removeKeys = {};
      page = 1;
      picker.wrap.classList.add("hide");
      picker.grid.textContent = "";
      picker.pager.classList.add("hide");
      hideError(el.loadError);
      /* The link belongs to the account we just left, so it goes too. */
      el.invUrl.value = "";
      rememberLink("");
      schedulePanelSave();
      el.loadNote.textContent = "Signed out of this tool. Your Steam sign-in in this browser did not change. The whitelist stays.";
      el.loadNote.classList.remove("hide");
      showStatus("Signed out of this tool.");
    }

    /* A short report: what the list shows, and what Settings hides. */
    function loadSummary() {
      var counts = { cards: 0, backgrounds: 0, emoticons: 0 };
      var other = 0;
      loaded.forEach(function (item) {
        if (item.Group) counts[item.Group]++;
        else other++;
      });
      var shown = [];
      var hidden = [];
      groupOrder().forEach(function (group) {
        if (!counts[group]) return;
        var text = counts[group] + " " + GROUP_LABEL[group].toLowerCase();
        if (groupEnabled(group)) shown.push(text);
        else hidden.push(text);
      });
      if (other) hidden.push(other + " other items");
      if (!settings.showInventory) hidden.push("inventory");
      if (!settings.showUntradable) {
        var noTrade = 0;
        loaded.forEach(function (item) {
          if (item.Group && groupEnabled(item.Group) && item.Tradable === false) noTrade++;
        });
        if (noTrade) hidden.push(noTrade + " not tradable");
      }
      if (!shown.length) {
        return "Loaded " + itemLabel(loaded.length) + " from Steam. Settings turns all three types off, so the list is empty. Turn on a type in Settings.";
      }
      var note = "Loaded " + shown.join(", ") + " from Steam.";
      if (hidden.length) note += " Hidden by Settings: " + hidden.join(", ") + ".";
      if (!settings.showInventory) return note + " Turn on Show inventory in Settings to see the list.";
      return note + " Tick what you want, then press Save.";
    }

    function loadMyInventory() {
      hideError(el.loadError);
      el.loadNote.classList.add("hide");

      var link = parseInventoryLink(el.invUrl.value);
      if (!link) {
        return showError(el.loadError, "Paste your Steam inventory link first. Example: https://steamcommunity.com/id/yourname/inventory/");
      }

      var appid = link.appid;
      var contextid = link.contextid;

      var button = el.loadForm.querySelector('button[type="submit"]');
      var buttonText = button.textContent;
      button.disabled = true;
      button.textContent = "Loading...";
      el.loadNote.textContent = "Reading your inventory from Steam...";
      el.loadNote.classList.remove("hide");
      rememberLink(el.invUrl.value.trim());

      readProfile(link.steamid || link.vanity)
        .catch(function (error) {
          /* The account number in the link is enough to read the items. */
          if (link.steamid) return { steamid: link.steamid, name: "", avatar: "" };
          throw error;
        })
        .then(function (who) {
          signedOutHere = false;
          saveSignedOut();
          showAccount(who);
          saveAccount(who);
          return readInventory(who.steamid, appid, contextid, function (count, all) {
            el.loadNote.textContent = "Reading items from Steam... " + count + " so far" +
              (all ? " of " + all : "") + ". Steam needs a short pause between pages.";
          });
        })
        .then(function (result) {
          tickedKeys = {};
          page = 1;
          loaded = normalizeInventory(result);
          if (loaded.length) schedulePanelSave();
          fillTypeFilter();

          if (!loaded.length) {
            picker.wrap.classList.add("hide");
            showError(el.loadError, "This inventory has no items for App ID " + appid + " and context ID " + contextid + ".");
            return;
          }

          renderPicker();
          var shown = focusWhitelisted();

          loadAppNames(loaded).then(function () {
            sortItems(loaded);
            renderPicker();
          });

          if (!shown) {
            el.loadNote.textContent = loadSummary();
          }
          if (result.partial) {
            var gotCount = result.assets.length;
            var allCount = result.total || 0;
            el.loadNote.textContent = "Steam sent only " + gotCount + " items" +
              (allCount ? " of " + allCount : "") +
              " and then stopped. It asks the tool to slow down. Wait about a minute, then press Load again.";
          }
          el.loadNote.classList.remove("hide");
        })
        .catch(function (error) {
          showError(el.loadError, error.message || "The load failed. Try again.");
        })
        .then(function () {
          button.disabled = false;
          button.textContent = buttonText;
        });
    }

    /* ---------- settings ---------- */

    function fillSettingsBoxes() {
      el.setCards.checked = settings.cards;
      el.setBackgrounds.checked = settings.backgrounds;
      el.setEmoticons.checked = settings.emoticons;
      el.setUntradable.checked = settings.showUntradable;
      el.setWhitelistFirst.checked = settings.whitelistFirst;
      el.setWhitelistLast.checked = settings.whitelistLast;
      el.setShowInventory.checked = settings.showInventory;
      picker.listed.checked = listedOnly;
      el.setOrder.value = settings.order;
      el.setPage.value = String(settings.pageSize);
    }

    function applySettings() {
      saveSettings();
      schedulePanelSave();
      fillSettingsBoxes();
      fillTypeFilter();
      sortItems(loaded);
      page = 1;
      renderPicker();
      /* Tell the user again what the new choice hides. */
      if (loaded.length && !picker.listed.checked) el.loadNote.textContent = loadSummary();
    }

    function toggleSettings(show) {
      var open = show === undefined ? el.settingsCard.classList.contains("hide") : show;
      el.settingsCard.classList.toggle("hide", !open);
      el.settingsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        fillSettingsBoxes();
        el.settingsCard.scrollIntoView({ block: "start" });
      }
    }

    function toggleTradesSettings(show) {
      var open = show === undefined ? el.tradesSettingsCard.classList.contains("hide") : show;
      el.tradesSettingsCard.classList.toggle("hide", !open);
      el.settingsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) el.tradesSettingsCard.scrollIntoView({ block: "start" });
    }

    /* The top-bar Settings button works only on tabs with a settings card. */
    function syncSettingsButton(tabId) {
      var card = tabId === "mb-tab-whitelist" ? el.settingsCard : tabId === "mb-tab-trades" ? el.tradesSettingsCard : null;
      if (card) {
        el.settingsBtn.removeAttribute("aria-disabled");
        el.settingsBtn.title = "Settings";
        el.settingsBtn.setAttribute("aria-label", "Settings");
        el.settingsBtn.setAttribute("aria-expanded", card.classList.contains("hide") ? "false" : "true");
      } else {
        el.settingsBtn.setAttribute("aria-disabled", "true");
        el.settingsBtn.title = "No settings for this tab";
        el.settingsBtn.setAttribute("aria-label", "No settings for this tab");
        el.settingsBtn.setAttribute("aria-expanded", "false");
      }
    }

    /* ---------- Steam Guard codes (ASF 2FA) ---------- */
    var GUARD_DEFAULT_AVATAR = "fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb";
    var GUARD_ORDER_KEY = "swm-guard-order-v1";
    var guardDrag = null;

    function readGuardOrder() {
      try {
        var saved = JSON.parse(localStorage.getItem(GUARD_ORDER_KEY) || "[]");
        if (!Array.isArray(saved)) return [];
        return saved.filter(function (name) { return typeof name === "string"; });
      } catch (error) {
        return [];
      }
    }

    function saveGuardOrder(names) {
      try { localStorage.setItem(GUARD_ORDER_KEY, JSON.stringify(names)); } catch (error) { /* ignored */ }
    }

    /* Saved order first, then new bots in the order ASF returned them. */
    function orderedGuardNames() {
      var saved = readGuardOrder();
      var byLower = {};
      botNames.forEach(function (name) { byLower[name.toLowerCase()] = name; });
      var used = {};
      var result = [];
      saved.forEach(function (raw) {
        var name = byLower[String(raw || "").toLowerCase()];
        if (!name || used[name]) return;
        used[name] = true;
        result.push(name);
      });
      botNames.forEach(function (name) {
        if (!used[name]) result.push(name);
      });
      return result;
    }

    function moveGuardDrag(event) {
      if (!guardDrag) return;
      var drag = guardDrag;
      drag.row.style.left = (event.clientX - drag.offsetX) + "px";
      drag.row.style.top = (event.clientY - drag.offsetY) + "px";
      var rows = drag.list.querySelectorAll(".guard-row");
      var best = null;
      var bestDist = Infinity;
      for (var i = 0; i < rows.length; i++) {
        var el = rows[i];
        if (el === drag.row) continue;
        var rect = el.getBoundingClientRect();
        var dx = event.clientX - (rect.left + rect.width / 2);
        var dy = event.clientY - (rect.top + rect.height / 2);
        var dist = dx * dx + dy * dy;
        if (dist < bestDist) {
          bestDist = dist;
          best = { el: el, rect: rect };
        }
      }
      if (!best) return;
      var before;
      if (event.clientY < best.rect.top) before = true;
      else if (event.clientY > best.rect.bottom) before = false;
      else before = event.clientX < best.rect.left + best.rect.width / 2;
      if (before) drag.list.insertBefore(drag.placeholder, best.el);
      else drag.list.insertBefore(drag.placeholder, best.el.nextSibling);
    }

    function saveGuardOrderFromDom() {
      var list = document.getElementById("mb-guard-list");
      if (!list) return;
      var rows = list.querySelectorAll(".guard-row");
      var names = [];
      for (var i = 0; i < rows.length; i++) {
        var name = rows[i].getAttribute("data-name");
        if (name) names.push(name);
      }
      saveGuardOrder(names);
      if (guardRows.length > 1) {
        var byName = {};
        guardRows.forEach(function (row) { byName[row.name] = row; });
        var ordered = [];
        names.forEach(function (name) {
          if (!byName[name]) return;
          ordered.push(byName[name]);
          delete byName[name];
        });
        guardRows.forEach(function (row) {
          if (byName[row.name]) {
            ordered.push(row);
            delete byName[row.name];
          }
        });
        guardRows = ordered;
      }
    }

    function endGuardDrag() {
      if (!guardDrag) return;
      var drag = guardDrag;
      guardDrag = null;
      document.removeEventListener("pointermove", moveGuardDrag);
      document.removeEventListener("pointerup", endGuardDrag);
      document.removeEventListener("pointercancel", endGuardDrag);
      drag.row.classList.remove("guard-dragging");
      drag.row.style.width = "";
      drag.row.style.left = "";
      drag.row.style.top = "";
      if (drag.placeholder.parentElement === drag.list) {
        drag.list.insertBefore(drag.row, drag.placeholder);
      } else {
        drag.list.appendChild(drag.row);
      }
      drag.placeholder.remove();
      saveGuardOrderFromDom();
    }

    function startGuardDrag(event, row, grip) {
      if (guardDrag) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      var rect = row.getBoundingClientRect();
      var list = row.parentElement;
      var placeholder = document.createElement("div");
      placeholder.className = "guard-placeholder";
      placeholder.style.height = rect.height + "px";
      list.insertBefore(placeholder, row);
      row.style.width = rect.width + "px";
      row.style.left = rect.left + "px";
      row.style.top = rect.top + "px";
      row.classList.add("guard-dragging");
      guardDrag = {
        row: row,
        grip: grip,
        list: list,
        placeholder: placeholder,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
      };
      document.addEventListener("pointermove", moveGuardDrag);
      document.addEventListener("pointerup", endGuardDrag);
      document.addEventListener("pointercancel", endGuardDrag);
    }

    function guardBotName(raw) {
      var name = String(raw || "");
      for (var i = 0; i < botNames.length; i++) {
        if (botNames[i].toLowerCase() === name.toLowerCase()) return botNames[i];
      }
      return "";
    }

    function setGuardInfo(message, isError) {
      var info = document.getElementById("mb-guard-info");
      info.textContent = message || "";
      info.classList.toggle("error", Boolean(isError));
      info.classList.toggle("muted", !isError);
    }

    var guardClearTimer = null;

    /* Clear the clipboard when the copied code expires (at the next 30-second step). */
    function clearGuardClipboard(text) {
      if (guardClearTimer) window.clearTimeout(guardClearTimer);
      var wait = 30000 - (Date.now() % 30000);
      guardClearTimer = window.setTimeout(function () {
        guardClearTimer = null;
        function wipe() {
          try {
            var result = navigator.clipboard && navigator.clipboard.writeText("");
            if (result && result.catch) result.catch(function () {});
          } catch (error) { /* Clipboard is not available. */ }
        }
        if (navigator.clipboard && navigator.clipboard.readText) {
          navigator.clipboard.readText().then(function (current) {
            if (current === text) wipe();
          }, wipe);
        } else {
          wipe();
        }
      }, wait + 300);
    }

    function copyGuardCode(text, button) {
      function done() {
        clearGuardClipboard(text);
        var old = button.textContent;
        button.textContent = "Copied";
        window.setTimeout(function () {
          if (button.textContent === "Copied") button.textContent = old || "Copy";
        }, 1200);
      }
      function fallback() {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); }
        catch (error) { button.textContent = "Copy failed"; }
        area.remove();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    }

    function renderGuardRows() {
      var list = document.getElementById("mb-guard-list");
      list.textContent = "";
      guardRows = [];
      if (!botNames.length) {
        setGuardInfo("Load bots first to see their Steam Guard codes.", false);
        return;
      }
      orderedGuardNames().forEach(function (name) {
        var bot = guardBots[name] || {};
        var row = document.createElement("div");
        row.className = "guard-row";
        row.setAttribute("data-name", name);
        var avatar = document.createElement("div");
        avatar.className = "guard-avatar";
        var img = document.createElement("img");
        img.alt = "";
        img.src = "https://avatars.steamstatic.com/" + (bot.avatarHash || GUARD_DEFAULT_AVATAR) + "_medium.jpg";
        avatar.appendChild(img);
        var who = document.createElement("div");
        who.className = "guard-who";
        var label = document.createElement("div");
        label.className = "guard-name";
        label.textContent = name;
        var timer = document.createElement("div");
        timer.className = "guard-timer";
        var bar = document.createElement("span");
        timer.appendChild(bar);
        var msg = document.createElement("div");
        msg.className = "guard-msg hide";
        who.appendChild(label);
        who.appendChild(timer);
        who.appendChild(msg);
        var code = document.createElement("div");
        code.className = "guard-code";
        code.textContent = "\u2026";
        var copy = document.createElement("button");
        copy.type = "button";
        copy.className = "guard-copy";
        copy.textContent = "Copy";
        copy.title = "Copy this Steam Guard code";
        copy.disabled = true;
        copy.addEventListener("click", function () {
          var text = (code.textContent || "").trim();
          if (!/^[A-Za-z0-9]{4,}$/.test(text)) return;
          copyGuardCode(text, copy);
        });
        var left = document.createElement("div");
        left.className = "guard-left";
        var grip = document.createElement("span");
        grip.className = "guard-grip";
        grip.title = "Drag to move this card";
        grip.setAttribute("aria-hidden", "true");
        grip.addEventListener("pointerdown", function (event) {
          startGuardDrag(event, row, grip);
        });
        row.appendChild(avatar);
        row.appendChild(who);
        row.appendChild(code);
        row.appendChild(copy);
        row.appendChild(left);
        row.appendChild(grip);
        list.appendChild(row);
        guardRows.push({ name: name, code: code, bar: bar, left: left, msg: msg, timer: timer, copy: copy, period: 0 });
      });
      updateGuardClocks();
    }

    function updateGuardClocks() {
      var now = Date.now();
      var period = Math.floor(now / 30000);
      var remaining = 30 - ((now / 1000) % 30);
      var pct = Math.max(0, Math.min(100, (remaining / 30) * 100));
      guardRows.forEach(function (row) {
        if (guardErrors[row.name]) {
          row.code.textContent = "\u2014";
          row.code.classList.add("guard-off");
          row.timer.classList.add("hide");
          row.msg.textContent = guardErrors[row.name];
          row.msg.classList.remove("hide");
          row.left.textContent = "";
          if (row.copy) row.copy.disabled = true;
          return;
        }
        row.code.classList.remove("guard-off");
        row.timer.classList.remove("hide");
        row.msg.classList.add("hide");
        if (guardCodes[row.name] && row.period === period) {
          row.code.textContent = guardCodes[row.name];
          row.left.textContent = Math.ceil(remaining) + "s";
          row.bar.style.width = pct.toFixed(1) + "%";
          if (row.copy) row.copy.disabled = false;
        } else {
          row.code.textContent = "\u2026";
          row.left.textContent = "";
          row.bar.style.width = "0%";
          if (row.copy) row.copy.disabled = true;
        }
      });
    }

    function fetchGuardCodes() {
      if (guardFetching || !botNames.length) return Promise.resolve();
      var requestPeriod = Math.floor(Date.now() / 30000);
      guardFetching = true;
      setGuardInfo("Reading Steam Guard codes from ASF...", false);
      return callPluginCommand(botNames[0], "2fa " + botNames.join(",")).then(function (text) {
        guardFetching = false;
        guardPeriod = requestPeriod;
        guardCodes = {};
        guardErrors = {};
        var found = 0;
        String(text || "").split(/\r?\n/).forEach(function (line) {
          var match = /^<([^>]+)>\s*(.*)$/.exec(line.trim());
          if (!match) return;
          var name = guardBotName(match[1]);
          if (!name) return;
          var token = /2FA Token:\s*([A-Za-z0-9]+)/i.exec(match[2]);
          if (token) {
            guardCodes[name] = token[1].toUpperCase();
            found++;
          } else {
            guardErrors[name] = match[2].replace(/\s+/g, " ").trim() || "ASF did not return a code.";
          }
        });
        guardRows.forEach(function (row) { row.period = guardPeriod; });
        if (guardVisible) updateGuardClocks();
        if (found) {
          setGuardInfo("Showing " + found + " Steam Guard code" + (found === 1 ? "" : "s") + ". Codes change every 30 seconds.", false);
        } else {
          setGuardInfo("ASF returned no Steam Guard codes. Check that ASF 2FA is active on at least one bot.", true);
        }
      }).catch(function (error) {
        guardFetching = false;
        setGuardInfo(error && error.message ? error.message : "Could not read Steam Guard codes.", true);
      });
    }

    function guardTick() {
      if (!guardVisible) return;
      if (Math.floor(Date.now() / 30000) !== guardPeriod && !guardFetching) fetchGuardCodes();
      updateGuardClocks();
    }

    function openGuardTab() {
      guardVisible = true;
      renderGuardRows();
      if (!guardTimer) guardTimer = window.setInterval(guardTick, 250);
      fetchGuardCodes();
    }

    function closeGuardTab() {
      guardVisible = false;
      if (guardTimer) {
        window.clearInterval(guardTimer);
        guardTimer = null;
      }
    }

    /* ---------- Card finder ---------- */
    var STEAM_ACCOUNT_OFFSET = "76561197960265728";
    var cardState = { me: "", meName: "", partner: null, needs: {}, targets: [], give: [] };
    var cardScanSeq = 0;

    function normalizeCardName(text) {
      return String(text || "").replace(/\s+/g, " ").trim().toLowerCase();
    }

    function steamIdFromAccount(accountId) {
      return (BigInt(STEAM_ACCOUNT_OFFSET) + BigInt(String(accountId))).toString();
    }

    function accountIdFromSteamId(id) {
      return (BigInt(String(id)) - BigInt(STEAM_ACCOUNT_OFFSET)).toString();
    }

    /* All ID forms of one account: SteamID64, account ID, Steam3, Steam2, vanity. */
    function steamIdForms(steamid, vanity) {
      if (!/^\d{17}$/.test(String(steamid || ""))) return null;
      var account = accountIdFromSteamId(steamid);
      var number = BigInt(account);
      return {
        steamid: String(steamid),
        account: account,
        steam3: "[U:1:" + account + "]",
        steam2: "STEAM_0:" + (number % BigInt(2)).toString() + ":" + (number / BigInt(2)).toString(),
        vanity: String(vanity || "")
      };
    }

    function partnerIdText(partner) {
      var ids = partner ? steamIdForms(partner.steamid, partner.vanity) : null;
      if (!ids) return "";
      var profile = ids.vanity
        ? "https://steamcommunity.com/id/" + encodeURIComponent(ids.vanity) + "/"
        : "https://steamcommunity.com/profiles/" + ids.steamid + "/";
      return "SteamID64: " + ids.steamid +
        " | Account ID: " + ids.account +
        " | Steam3: " + ids.steam3 +
        " | Steam2: " + ids.steam2 +
        " | Vanity ID: " + (ids.vanity || "none set") +
        " | Profile: " + profile;
    }

    /* Your Steam name from your saved account, when it belongs to this ID. */
    function accountNameFor(steamid) {
      var acc = signedOutHere ? null : savedAccount();
      if (acc && acc.steamid === String(steamid) && acc.name) return acc.name;
      return "";
    }

    /* Your Steam name from the saved account or from your profile. */
    function myNameReady(me) {
      var known = accountNameFor(me);
      if (known) return Promise.resolve(known);
      return readProfile(me).then(function (p) {
        return (p && p.name) ? p.name : "";
      }).catch(function () { return ""; });
    }

    function setCardsInfo(message, isError) {
      var info = document.getElementById("mb-cards-info");
      info.textContent = message || "";
      info.classList.toggle("error", Boolean(isError));
      info.classList.toggle("muted", !isError);
    }

    /* The key page shows the key as "Key: <32 hex letters and digits>" in the
       page text. The exact HTML around it can change, so read the label first,
       then any 32-hex value on the page. Steam sends no other 32-hex value. */
    function findCardApiKey(html) {
      var text = String(html || "");
      var labeled = /Key:(?:&nbsp;|\s|<[^>]*>)*([0-9A-Fa-f]{32})\b/i.exec(text);
      if (labeled) return labeled[1];
      var inValue = /(?:value|data-[a-z-]+)\s*=\s*["']([0-9A-Fa-f]{32})["']/i.exec(text);
      if (inValue) return inValue[1];
      var any = /\b[0-9A-Fa-f]{32}\b/.exec(text);
      return any ? any[0] : "";
    }

    function getCardApiKey() {
      var button = document.getElementById("mb-cards-getkey");
      var input = document.getElementById("mb-cards-key");
      if (button.disabled) return;
      button.disabled = true;
      setCardsInfo("Reading your API key from Steam...", false);
      steamGet("https://steamcommunity.com/dev/apikey?l=english").then(function (reply) {
        var html = reply.text || "";
        if (reply.status !== 200) throw new Error("Steam answered with error " + reply.status + ". Sign in to steamcommunity.com in this browser, then try again.");
        var key = findCardApiKey(html);
        if (key) {
          input.value = key;
          storeCardApiKey(key);
          setCardsInfo("API key loaded from your Steam account.", false);
          return;
        }
        if (/Access Denied/i.test(html)) {
          throw new Error("Steam denied access to the API key page. Use an account that can use the Steam Web API (it must have spent at least $5 USD on Steam).");
        }
        if (/Register for a new Steam Web API Key|dev\/registerkey|name=["']domain["']/i.test(html)) {
          setCardsInfo("No Steam Web API key on this account yet. Open steamcommunity.com/dev/apikey, register one, then press Get key again.", false);
          return;
        }
        if (/\/login\b/i.test(reply.finalUrl || "") || /id=["']login_form["']|mainLoginForm/i.test(html)) {
          throw new Error("This browser is not signed in to steamcommunity.com. Sign in at steamcommunity.com, then try again.");
        }
        throw new Error("Steam did not show an API key. Open steamcommunity.com/dev/apikey in this browser to check your account, then try again.");
      }).catch(function (error) {
        setCardsInfo(error && error.message ? error.message : "Could not read the API key from Steam.", true);
      }).then(function () {
        button.disabled = false;
      });
    }

    function parseCardPartner(text) {
      var value = String(text || "").trim();
      if (!value) return { error: "Paste their profile link, inventory link, trade link, SteamID64, account ID, or vanity ID." };
      var trade = /tradeoffer\/new\/?(?:\?|#)[^#]*?partner=(\d{1,12})(?:&(?:amp;)?token=([A-Za-z0-9_-]+))?/i.exec(value);
      if (trade) return { steamid: steamIdFromAccount(trade[1]), vanity: "", token: trade[2] || "" };
      var steam3 = /^\[U:1:(\d{1,12})\]$/i.exec(value);
      if (steam3) return { steamid: steamIdFromAccount(steam3[1]), vanity: "", token: "" };
      var steam2 = /^STEAM_[01]:(\d):(\d{1,12})$/i.exec(value);
      if (steam2) {
        var account = (BigInt(steam2[2]) * BigInt(2) + BigInt(steam2[1])).toString();
        return { steamid: steamIdFromAccount(account), vanity: "", token: "" };
      }
      if (/^\d{17}$/.test(value)) return { steamid: value, vanity: "", token: "" };
      if (/^\d{5,12}$/.test(value)) return { steamid: steamIdFromAccount(value), vanity: "", token: "" };
      var link = parseInventoryLink(value);
      if (link) return { steamid: link.steamid || "", vanity: link.vanity || "", token: "" };
      var vanityName = value.replace(/^https?:\/\/(?:www\.)?steamcommunity\.com\/id\//i, "").replace(/\/+$/, "");
      if (/^[A-Za-z0-9_-]{2,32}$/.test(vanityName)) return { steamid: "", vanity: vanityName, token: "" };
      if (value.indexOf("/") >= 0 || value.indexOf(" ") >= 0) {
        return { error: "Use their profile link, inventory link, trade link, SteamID64, account ID, or vanity ID." };
      }
      return { steamid: "", vanity: value, token: "" };
    }

    function getMySteamId() {
      if (/^\d{17}$/.test(steamid)) return Promise.resolve(steamid);
      var link = savedLink();
      var parsed = link ? parseInventoryLink(link) : null;
      if (!parsed || (!parsed.steamid && !parsed.vanity)) {
        return Promise.reject(new Error("Open the Whitelist tab and press Load my inventory one time, so the panel knows your Steam account."));
      }
      return readProfile(parsed.steamid || parsed.vanity).then(function (profile) {
        if (!profile || !profile.steamid) throw new Error("Could not read your Steam profile. Check your saved inventory link.");
        steamid = profile.steamid;
        return steamid;
      });
    }

    function readBadges(apiKey, me) {
      var url = "https://api.steampowered.com/IPlayerService/GetBadges/v1/?key=" + encodeURIComponent(apiKey) +
        "&steamid=" + encodeURIComponent(me) + "&format=json";
      return steamGet(url).then(function (reply) {
        if (reply.status === 403) throw new Error("Steam rejected the API key. Check the key from steamcommunity.com/dev/apikey.");
        if (reply.status !== 200) throw new Error("Steam badges request failed with error " + reply.status + ".");
        var data = null;
        try { data = JSON.parse(reply.text || "{}"); } catch (error) { data = null; }
        return (data && data.response && Array.isArray(data.response.badges)) ? data.response.badges : [];
      });
    }

    /* One badge set page. Wait and try again when Steam says "slow down" or fails. */
    function readBadgeSetPage(steamid, appid, attempt) {
      var url = STEAM + "/profiles/" + encodeURIComponent(steamid) + "/gamecards/" +
        encodeURIComponent(appid) + "/?l=english";
      return steamGet(url).then(function (reply) {
        if ((reply.status === 429 || reply.status >= 500) && attempt < 3) {
          return waitMs(1000 * (attempt + 1)).then(function () {
            return readBadgeSetPage(steamid, appid, attempt + 1);
          });
        }
        return reply;
      });
    }

    /* Games to check for one user: their incomplete badges and the games where
       they own cards, but only when the other user has a tradable card there. */
    function missingSetCandidates(ownedMap, badges, otherHas) {
      var maxed = {};
      var candidates = [];
      (badges || []).forEach(function (b) {
        if (Number(b.appid) > 0 && Number(b.border_color || 0) === 0 && Number(b.level || 0) >= 5) maxed[String(b.appid)] = true;
      });
      function add(id) {
        if (id && otherHas[id] && !maxed[id] && candidates.indexOf(id) < 0) candidates.push(id);
      }
      Object.keys(ownedMap).sort().forEach(add);
      (badges || []).forEach(function (b) {
        if (Number(b.appid) > 0 && Number(b.border_color || 0) === 0 && Number(b.level || 0) < 5) add(String(b.appid));
      });
      return candidates;
    }

    /* Parsed badge card set pages kept in this browser tab for 30 minutes,
       so a new scan of the same user does not read them again. */
    var CARD_SET_CACHE_MS = 30 * 60 * 1000;
    var cardSetCache = {};

    /* The missing cards of one set page, for a given owned-cards map. */
    function missingFromSet(set, ownedMap) {
      if (set.unowned.length) return set.unowned;
      return set.all.filter(function (name) { return !ownedMap[normalizeCardName(name)]; });
    }

    /* Read card set pages 5 at a time and return the missing cards for each app. */
    function readMissingSets(steamid, candidates, ownedMap, onDone) {
      var needs = {};
      var total = candidates.length;
      var nextIndex = 0;
      function useSet(appid, set) {
        var missing = missingFromSet(set, ownedMap[appid] || {});
        if (missing.length) needs[appid] = { appid: appid, appName: set.appName, missing: missing };
      }
      function readCardSet() {
        if (nextIndex >= total) return Promise.resolve();
        var appid = candidates[nextIndex++];
        var key = steamid + "|" + appid;
        var cached = cardSetCache[key];
        var fresh = Boolean(cached) && Date.now() - cached.time < CARD_SET_CACHE_MS;
        var load = fresh ? Promise.resolve(cached.set) : readBadgeSetPage(steamid, appid, 0).then(function (reply) {
          if (!reply || reply.status !== 200) return null;
          return parseBadgeSet(reply.text, appid);
        }).catch(function () { return null; }).then(function (set) {
          if (set) cardSetCache[key] = { time: Date.now(), set: set };
          return set;
        });
        return load.then(function (set) {
          if (set) useSet(appid, set);
          if (onDone) onDone();
          return waitMs(fresh ? 0 : 80).then(readCardSet);
        });
      }
      var workers = [];
      for (var w = 0; w < Math.min(5, total); w++) workers.push(readCardSet());
      return Promise.all(workers).then(function () { return needs; });
    }

    function collectCardAssets(data) {
      var descriptions = {};
      (data.descriptions || []).forEach(function (d) {
        descriptions[String(d.classid) + "_" + String(d.instanceid || "0")] = d;
      });
      var assets = [];
      var owned = {};
      (data.assets || []).forEach(function (a) {
        var d = descriptions[String(a.classid) + "_" + String(a.instanceid || "0")];
        if (!d) return;
        if (mapSteamType(d) !== "TradingCard") return;
        var name = String(d.market_hash_name || d.name || "").replace(/\s+/g, " ").trim();
        if (!name) return;
        var real = realAppId(d);
        if (!real || real === "753") return;
        owned[real] = owned[real] || {};
        owned[real][normalizeCardName(name)] = true;
        assets.push({ assetid: String(a.assetid), appid: String(a.appid || "753"), name: name, realAppId: real, tradable: tradableFlag(d), event: isEventDescription(d), icon: iconUrl(d.icon_url) });
      });
      return { assets: assets, owned: owned };
    }

    /* Card assets from one plugin inventory answer (mbinvread), in the same
       shape as collectCardAssets. */
    function collectPluginCardAssets(assets) {
      var owned = {};
      var cards = [];
      pluginAssets(assets).forEach(function (a) {
        if (!a.name || !a.realAppId || a.realAppId === "753") return;
        if (a.type !== "TradingCard") return;
        owned[a.realAppId] = owned[a.realAppId] || {};
        owned[a.realAppId][a.norm] = true;
        cards.push({ assetid: a.assetid, appid: "753", name: a.name, realAppId: a.realAppId, tradable: a.tradable, event: a.event, icon: a.icon });
      });
      return { assets: cards, owned: owned };
    }

    /* One inventory for the Card finder scan. It uses the ASF bot read and its
       saved copy when the plugin has the mbinvread command, so the scan does
       not wait for many browser pages. The browser read stays as a fallback. */
    function readCardInventory(steamid) {
      function browser() {
        return readInventory(steamid, "753", "6").then(collectCardAssets);
      }
      if (!pluginInventoryUsable()) return browser();
      return pluginReadInventory(steamid, 0, 3600).then(function (data) {
        var status = String(data.status || "error");
        if (status === "ok") return collectPluginCardAssets(data.assets);
        /* No logged-on bot, a very large inventory, or one the bot cannot see:
           use the browser read. */
        if (status === "nobot" || status === "large" || status === "private") return browser();
        throw new Error(data.message || "The plugin could not read the inventory.");
      }).catch(function (error) {
        if (error && error.message === "PLUGIN_UNSUPPORTED") return browser();
        throw error;
      });
    }

    function parseBadgeSet(html, appid) {
      var doc = new DOMParser().parseFromString(String(html || ""), "text/html");
      var cards = doc.querySelectorAll(".badge_card_set_card");
      var all = [];
      var unowned = [];
      for (var i = 0; i < cards.length; i++) {
        var textNode = cards[i].querySelector(".badge_card_set_text") || cards[i];
        /* The page also shows the amount you own, for example "(x1)". Remove
           that box from a copy, so the card name matches the inventory name. */
        var cleanNode = textNode.cloneNode(true);
        var amounts = cleanNode.querySelectorAll(".badge_card_set_text_qty");
        for (var q = 0; q < amounts.length; q++) {
          if (amounts[q].parentNode) amounts[q].parentNode.removeChild(amounts[q]);
        }
        var titleNode = cleanNode.querySelector(".badge_card_set_title") || cleanNode;
        var name = String(titleNode.textContent || "").replace(/\s+/g, " ").trim();
        if (!name) continue;
        all.push(name);
        if (cards[i].classList.contains("unowned")) unowned.push(name);
      }
      if (!all.length) return null;
      var appName = String(doc.title || "").split("::").pop().trim();
      return { appid: appid, appName: appName || ("App " + appid), all: all, unowned: unowned };
    }

    function cardTile(name, appName, icon, checked, suggested) {
      var label = document.createElement("label");
      label.className = "mb-card-tile" + (suggested ? " suggested" : "");
      label.title = appName ? (name + " | " + appName) : name;
      var box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(checked);
      label.appendChild(box);
      var thumb = document.createElement("div");
      thumb.className = "thumb";
      if (icon) {
        var image = document.createElement("img");
        image.src = icon;
        image.alt = "";
        image.loading = "lazy";
        image.addEventListener("error", function () { image.remove(); });
        thumb.appendChild(image);
      }
      label.appendChild(thumb);
      var text = document.createElement("div");
      text.className = "item-name";
      text.textContent = name;
      label.appendChild(text);
      return label;
    }

    /* Add the cards as one group per game, with a title and a grid of tiles. */
    function appendCardGroups(container, items, options) {
      var games = {};
      items.forEach(function (item) {
        var title = item.appName || ("App " + item.appid);
        (games[title] = games[title] || []).push(item);
      });
      Object.keys(games).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; }).forEach(function (title) {
        var list = games[title];
        var group = document.createElement("div");
        group.className = "mb-card-group";
        var head = document.createElement("div");
        head.className = "mb-card-group-title";
        var titleText = document.createElement("span");
        titleText.textContent = title;
        var count = document.createElement("span");
        count.className = "pill";
        count.textContent = String(list.length);
        head.appendChild(titleText);
        head.appendChild(count);
        group.appendChild(head);
        var grid = document.createElement("div");
        grid.className = "mb-card-grid";
        list.slice().sort(function (a, b) {
          var an = a.name.toLowerCase(), bn = b.name.toLowerCase();
          return an < bn ? -1 : (an > bn ? 1 : 0);
        }).forEach(function (item) {
          var tile = cardTile(item.name, title, item.icon, options.checked(item), options.suggested && options.suggested(item));
          tile.dataset.name = normalizeCardName(item.name);
          var input = tile.querySelector("input");
          input.dataset.assetid = item.assetid;
          input.dataset.name = item.name;
          if (item.appid) input.dataset.appid = item.appid;
          grid.appendChild(tile);
        });
        group.appendChild(grid);
        container.appendChild(group);
      });
    }

    /* Remember which boxes the user ticked in two item lists, so a redraw keeps them. */
    function listTicks(needSelector, giveSelector) {
      var ticks = { need: {}, give: {} };
      document.querySelectorAll(needSelector + " input[type='checkbox']").forEach(function (box) {
        if (box.checked && box.dataset.assetid) ticks.need[box.dataset.assetid] = true;
      });
      document.querySelectorAll(giveSelector + " input[type='checkbox']").forEach(function (box) {
        if (box.dataset.assetid) ticks.give[box.dataset.assetid] = box.checked;
      });
      return ticks;
    }

    function applyListTicks(needSelector, giveSelector, ticks) {
      document.querySelectorAll(needSelector + " input[type='checkbox']").forEach(function (box) {
        if (box.dataset.assetid && ticks.need[box.dataset.assetid]) box.checked = true;
      });
      document.querySelectorAll(giveSelector + " input[type='checkbox']").forEach(function (box) {
        if (box.dataset.assetid && Object.prototype.hasOwnProperty.call(ticks.give, box.dataset.assetid)) {
          box.checked = ticks.give[box.dataset.assetid];
        }
      });
    }

    function cardTicks() {
      return listTicks("#mb-cards-need", "#mb-cards-give");
    }

    function applyCardTicks(ticks) {
      applyListTicks("#mb-cards-need", "#mb-cards-give", ticks);
    }

    /* Apply the trade rules to the One user results. Used after a scan and
       again right away when the rules change. */
    function applyCardRules() {
      var excludeEvents = tradeRules.excludeEvents;
      var setNames = cardState.setNames || {};
      cardState.targets = (cardState.allTargets || []).filter(function (item) {
        return !(excludeEvents && item.event);
      });
      var taken = {};
      cardState.give = (cardState.giveAll || []).filter(function (a) {
        return !(excludeEvents && a.event);
      }).map(function (a) {
        var gameName = setNames[a.realAppId] || appNames[a.realAppId] || "";
        var copy = {
          assetid: a.assetid, name: a.name, appid: a.realAppId,
          appName: gameName,
          icon: a.icon || "", suggested: false
        };
        var key = a.realAppId + "|" + normalizeCardName(a.name);
        if (cardState.theirLookup && cardState.theirLookup[key] && !taken[key]) {
          copy.suggested = true;
          taken[key] = true;
        }
        return copy;
      });
    }

    /* Redraw the One user results after a trade rule change. */
    function refreshCardResultsForRules() {
      var box = document.getElementById("mb-cards-results");
      if (!box || box.classList.contains("hide")) return;
      var ticks = cardTicks();
      applyCardRules();
      renderCardResults();
      applyCardTicks(ticks);
    }

    function renderCardResults() {
      var box = document.getElementById("mb-cards-results");
      var needList = document.getElementById("mb-cards-need");
      var giveList = document.getElementById("mb-cards-give");
      var needInfo = document.getElementById("mb-cards-need-info");
      var giveInfo = document.getElementById("mb-cards-give-info");
      needList.textContent = "";
      giveList.textContent = "";
      document.getElementById("mb-cards-output").classList.add("hide");
      box.classList.remove("hide");
      var gameCount = Object.keys(cardState.needs).length;
      var partnerName = (cardState.partner && cardState.partner.name) ? cardState.partner.name : (cardState.partner ? cardState.partner.steamid : "");
      var myName = cardState.meName || accountNameFor(cardState.me) || "Your account";
      document.getElementById("mb-cards-give-title").textContent = myName + " (you give)";
      document.getElementById("mb-cards-need-title").textContent = (partnerName || "The other user") + " (you need)";
      document.getElementById("mb-cards-partner-info").textContent = partnerIdText(cardState.partner);
      if (!cardState.targets.length) {
        needInfo.textContent = "No tradable cards you need were found in " + partnerName + "'s inventory. Checked " + gameCount + " badge set(s) in progress.";
        var empty = document.createElement("div");
        empty.className = "mb-card-empty";
        empty.textContent = "No matching cards found.";
        needList.appendChild(empty);
      } else {
        var games = {};
        cardState.targets.forEach(function (t) { games[t.appName] = true; });
        needInfo.textContent = cardState.targets.length + " card(s) found in " + partnerName + "'s inventory from " + Object.keys(games).length + " game(s). Untick any card you do not want.";
        appendCardGroups(needList, cardState.targets, { checked: function () { return true; } });
      }
      if (!cardState.give.length) {
        giveInfo.textContent = "";
        var none = document.createElement("div");
        none.className = "mb-card-empty";
        none.textContent = "You have no tradable trading cards to give.";
        giveList.appendChild(none);
      } else {
        var suggested = 0;
        cardState.give.forEach(function (a) { if (a.suggested) suggested++; });
        if (!cardState.theirNeedsKnown) {
          giveInfo.textContent = "Could not read the badges of " + partnerName + " (the profile or badges are private). Tick any cards you want to give.";
        } else if (suggested) {
          giveInfo.textContent = suggested + " card(s) in your inventory match what " + partnerName + " needs. They are ticked for you. Untick any card you do not want to give.";
        } else {
          giveInfo.textContent = "No card in your inventory matches what " + partnerName + " needs. Tick any cards you want to give.";
        }
        appendCardGroups(giveList, cardState.give, {
          checked: function (item) { return Boolean(item.suggested); },
          suggested: function (item) { return Boolean(item.suggested); }
        });
      }
      filterCardGive();
    }

    function filterCardGive() {
      var q = normalizeCardName(document.getElementById("mb-cards-give-filter").value);
      var groups = document.getElementById("mb-cards-give").querySelectorAll(".mb-card-group");
      for (var i = 0; i < groups.length; i++) {
        var tiles = groups[i].querySelectorAll(".mb-card-tile");
        var shown = 0;
        for (var j = 0; j < tiles.length; j++) {
          var hide = Boolean(q) && tiles[j].dataset.name.indexOf(q) < 0;
          tiles[j].classList.toggle("hide", hide);
          if (!hide) shown++;
        }
        groups[i].classList.toggle("hide", shown === 0);
      }
    }

    /* Game name from the page title "Steam Community :: Game". */
    function appNameFromPageTitle(html) {
      var found = /<title>\s*Steam Community\s*::\s*([^<]+?)\s*<\/title>/i.exec(String(html || ""));
      if (!found) return "";
      var name = found[1].replace(/\s+/g, " ").trim();
      if (!name || /^App \d+$/i.test(name)) return "";
      return name;
    }

    /* Read many game names in one request from the Steam store catalog API.
       Returns an object of the names found. Wait and try again when Steam is
       busy or fails. */
    function readCardAppNameBatch(ids, attempt) {
      var input = {
        ids: ids.map(function (id) { return { appid: Number(id) }; }),
        context: { language: "english", country_code: "US" },
        data_request: { include_basic_info: false }
      };
      var url = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=" +
        encodeURIComponent(JSON.stringify(input));
      return steamGet(url).then(function (reply) {
        if ((reply.status === 429 || reply.status >= 500 || reply.status === 0) && attempt < 2) {
          return waitMs(1500 * (attempt + 1)).then(function () { return readCardAppNameBatch(ids, attempt + 1); });
        }
        var found = {};
        if (reply.status === 200) {
          var data = null;
          try { data = JSON.parse(reply.text); } catch (error) { data = null; }
          var items = (data && data.response && Array.isArray(data.response.store_items)) ? data.response.store_items : [];
          items.forEach(function (item) {
            if (item && item.success === 1 && item.name && item.appid) {
              found[String(item.appid)] = String(item.name).trim();
            }
          });
        }
        return found;
      }).catch(function () {
        if (attempt < 2) {
          return waitMs(1500 * (attempt + 1)).then(function () { return readCardAppNameBatch(ids, attempt + 1); });
        }
        return {};
      });
    }

    /* Ask the Steam store for one game name. If the store has no name,
       read the game's Steam Community page instead. Wait and try again
       when Steam fails. */
    function readCardAppName(id, attempt) {
      var url = STORE + "/api/appdetails?appids=" + encodeURIComponent(id) + "&l=english&filters=basic";
      return steamGet(url).then(function (reply) {
        if ((reply.status === 429 || reply.status >= 500 || reply.status === 0) && attempt < 2) {
          return waitMs(1500 * (attempt + 1)).then(function () { return readCardAppName(id, attempt + 1); });
        }
        if (reply.status === 200) {
          var data = null;
          try { data = JSON.parse(reply.text); } catch (error) { data = null; }
          var row = data && data[String(id)];
          if (row && row.success && row.data && row.data.name) return String(row.data.name);
        }
        return steamGet(STEAM + "/app/" + encodeURIComponent(id) + "/?l=english").then(function (page) {
          return page.status === 200 ? appNameFromPageTitle(page.text) : "";
        }).catch(function () { return ""; });
      }).catch(function () {
        if (attempt < 2) {
          return waitMs(1500 * (attempt + 1)).then(function () { return readCardAppName(id, attempt + 1); });
        }
        return "";
      });
    }

    /* How many game IDs go in one catalog request. */
    var CARD_NAME_BATCH = 50;

    /* Make sure every game ID has a name. Use the names cached in this browser,
       then read the missing ones from Steam in batches. */
    function fillCardAppNames(ids, onProgress) {
      var missing = [];
      ids.forEach(function (id) {
        if (!id || !/^\d+$/.test(String(id)) || appNames[id] || missing.indexOf(id) >= 0) return;
        missing.push(id);
      });
      if (!missing.length) return Promise.resolve();
      var total = missing.length;
      var done = 0;
      function report() { if (onProgress) onProgress(done, total); }
      function runBatches() {
        var batches = [];
        for (var i = 0; i < missing.length; i += CARD_NAME_BATCH) batches.push(missing.slice(i, i + CARD_NAME_BATCH));
        var next = 0;
        var left = [];
        function worker() {
          if (next >= batches.length) return Promise.resolve();
          var batch = batches[next++];
          return readCardAppNameBatch(batch, 0).then(function (found) {
            batch.forEach(function (id) {
              if (found[id]) {
                appNames[id] = found[id];
                done++;
              } else {
                left.push(id);
              }
            });
            saveNames();
            report();
            return worker();
          });
        }
        var jobs = [];
        for (var w = 0; w < Math.min(2, batches.length); w++) jobs.push(worker());
        return Promise.all(jobs).then(function () { return left; });
      }
      return runBatches().then(function (left) {
        if (!left.length) return;
        var next = 0;
        function worker() {
          if (next >= left.length) return Promise.resolve();
          var id = left[next++];
          return readCardAppName(id, 0).then(function (name) {
            if (name && String(name).trim()) appNames[id] = String(name).trim();
          }).then(function () {
            done++;
            report();
            return waitMs(100).then(worker);
          });
        }
        var jobs = [];
        for (var w = 0; w < Math.min(4, left.length); w++) jobs.push(worker());
        return Promise.all(jobs);
      }).then(function () { saveNames(); });
    }

    /* One Scan button: scan one user when the box has a profile or trade
       link, else run Find dupes with the sources from the Settings card. */
    function runTradeScan(event) {
      event.preventDefault();
      if (document.getElementById("mb-cards-scan").disabled) return;
      var partnerBox = document.getElementById("mb-cards-partner");
      if (String(partnerBox.value || "").trim()) return runCardScan(event);
      return runDupeScan(event);
    }

    function runCardScan(event) {
      event.preventDefault();
      var seq = ++cardScanSeq;
      var keyInput = document.getElementById("mb-cards-key");
      var key = keyInput.value.trim();
      if (!key) return setCardsInfo("Paste your Steam Web API key first.", true);
      if (/\s/.test(key)) return setCardsInfo("The Steam Web API key must not contain spaces.", true);
      storeCardApiKey(key);
      var parsed = parseCardPartner(document.getElementById("mb-cards-partner").value);
      if (parsed.error) return setCardsInfo(parsed.error, true);
      if (parsed.token) {
        /* Replace the trade link with the plain ID, so the token does not stay in the box. */
        document.getElementById("mb-cards-partner").value = parsed.steamid || parsed.vanity || "";
      }
      var button = document.getElementById("mb-cards-scan");
      button.disabled = true;
      setDupesInfo("", false);
      document.getElementById("mb-cards-results").classList.add("hide");
      document.getElementById("mb-dupes-results").classList.add("hide");
      setCardsInfo("Reading your account and inventory...", false);
      var partnerResolve = readProfile(parsed.steamid || parsed.vanity).then(function (p) {
        if (!p || !p.steamid) throw new Error("Could not read the Steam profile of that ID. Check the ID, then try again.");
        return { steamid: p.steamid, token: parsed.token, name: p.name || "", vanity: p.vanity || parsed.vanity || "" };
      });
      var myId = "";
      getMySteamId().then(function (me) {
        myId = me;
        return partnerResolve.then(function (partner) {
          cardState = { me: me, meName: "", partner: partner, needs: {}, targets: [], give: [], giveAll: [], allTargets: [], theirLookup: {}, setNames: {}, theirNeedsKnown: false };
          setCardsInfo("Reading both inventories and your badge levels...", false);
          return Promise.all([
            readCardInventory(me),
            readCardInventory(partner.steamid),
            readBadges(key, me),
            partner.name ? Promise.resolve({ name: partner.name, vanity: partner.vanity || "" })
              : readProfile(partner.steamid).catch(function () { return { name: "", vanity: partner.vanity || "" }; }),
            readBadges(key, partner.steamid).catch(function () { return null; }),
            myNameReady(me)
          ]);
        });
      }).then(function (all) {
        if (!all) return null;
        var mine = all[0];
        var theirs = all[1];
        var badges = all[2];
        var theirProfile = all[3];
        var theirBadges = all[4];
        cardState.meName = all[5] || accountNameFor(cardState.me) || "";
        cardState.theirsAssets = theirs.assets;
        cardState.giveAll = mine.assets.filter(function (a) { return a.tradable; });
        if (!cardState.partner.name && theirProfile && theirProfile.name) cardState.partner.name = theirProfile.name;
        if (!cardState.partner.vanity && theirProfile && theirProfile.vanity) cardState.partner.vanity = theirProfile.vanity;
        /* Check your sets only where they have a tradable card, and their sets
           only where you have a tradable card to give. */
        var partnerHas = {};
        theirs.assets.forEach(function (a) {
          if (a.tradable) partnerHas[a.realAppId] = true;
        });
        var mineHas = {};
        cardState.giveAll.forEach(function (a) { mineHas[a.realAppId] = true; });
        var myCandidates = missingSetCandidates(mine.owned, badges, partnerHas);
        var theirCandidates = theirBadges ? missingSetCandidates(theirs.owned, theirBadges, mineHas) : [];
        if (!myCandidates.length && !theirCandidates.length) {
          setCardsInfo("No card sets to check. No incomplete badge matches a tradable card in the other inventory.", true);
          return null;
        }
        var total = myCandidates.length + theirCandidates.length;
        var done = 0;
        function onSetDone() {
          done++;
          setCardsInfo("Reading badge card sets... " + done + " of " + total, false);
        }
        return Promise.all([
          readMissingSets(myId, myCandidates, mine.owned, onSetDone),
          theirBadges && theirCandidates.length
            ? readMissingSets(cardState.partner.steamid, theirCandidates, theirs.owned, onSetDone)
            : Promise.resolve(null)
        ]).then(function (res) {
          return { myNeeds: res[0] || {}, theirNeeds: res[1], theirBadges: theirBadges };
        });
      }).then(function (result) {
        if (!result) return;
        var needs = result.myNeeds || {};
        var theirNeeds = result.theirNeeds || {};
        cardState.needs = needs;
        var setNames = {};
        var namesChanged = false;
        [needs, theirNeeds].forEach(function (sets) {
          Object.keys(sets).forEach(function (appid) {
            var fromSet = sets[appid].appName;
            if (!fromSet) return;
            setNames[appid] = fromSet;
            if (!appNames[appid] && !/^App \d+$/i.test(fromSet)) {
              appNames[appid] = fromSet;
              namesChanged = true;
            }
          });
        });
        if (namesChanged) saveNames();
        var lookup = {};
        Object.keys(needs).forEach(function (appid) {
          needs[appid].missing.forEach(function (name) {
            lookup[appid + "|" + normalizeCardName(name)] = { appid: appid, appName: needs[appid].appName, name: name };
          });
        });
        var seen = {};
        var targets = [];
        (cardState.theirsAssets || []).forEach(function (asset) {
          if (!asset.tradable) return;
          var key = asset.realAppId + "|" + normalizeCardName(asset.name);
          var need = lookup[key];
          if (!need || seen[key]) return;
          seen[key] = true;
          targets.push({ assetid: asset.assetid, name: need.name, appid: need.appid, appName: need.appName, icon: asset.icon || "", event: Boolean(asset.event) });
        });
        /* Keep all matches and the lookups, so a trade rule change can redraw
           the results without a new scan. */
        cardState.allTargets = targets;
        cardState.setNames = setNames;
        /* Tick your cards that match a card the other user still needs. */
        var theirLookup = {};
        Object.keys(theirNeeds).forEach(function (appid) {
          theirNeeds[appid].missing.forEach(function (name) {
            theirLookup[appid + "|" + normalizeCardName(name)] = true;
          });
        });
        cardState.theirLookup = theirLookup;
        cardState.theirNeedsKnown = Boolean(result.theirBadges && result.theirBadges.length);
        applyCardRules();
        var giveIds = [];
        /* Show the cards first. Then read the missing game names in the
           background and redraw. A slow name lookup must not hide the cards. */
        cardState.give.forEach(function (item) {
          if (!item.appName) item.appName = appNames[item.appid] || "";
          if (!item.appName && giveIds.indexOf(item.appid) < 0) giveIds.push(item.appid);
        });
        renderCardResults();
        if (!giveIds.length) {
          setCardsInfo("Scan complete.", false);
          return;
        }
        setCardsInfo("Reading game names...", false);
        return fillCardAppNames(giveIds, function (done, total) {
          if (seq === cardScanSeq) setCardsInfo("Reading game names... " + done + " of " + total, false);
        }).then(function () {
          if (seq !== cardScanSeq) return;
          var ticks = cardTicks();
          cardState.give.forEach(function (item) {
            if (!item.appName) item.appName = appNames[item.appid] || "";
          });
          renderCardResults();
          applyCardTicks(ticks);
          setCardsInfo("Scan complete.", false);
        }).catch(function () {
          if (seq === cardScanSeq) setCardsInfo("Scan complete. Some game names could not be read.", false);
        });
      }).catch(function (error) {
        setCardsInfo(error && error.message ? error.message : "The scan failed.", true);
      }).then(function () {
        button.disabled = false;
      });
    }

    function steamPostForm(url, fields, referer) {
      return new Promise(function (resolve, reject) {
        if (!gmRequest) {
          reject(new Error("The browser add-on did not give this script network access. Install the script again and allow steamcommunity.com."));
          return;
        }
        var body = Object.keys(fields).map(function (key) {
          return encodeURIComponent(key) + "=" + encodeURIComponent(fields[key] == null ? "" : String(fields[key]));
        }).join("&");
        try {
          gmRequest({
            method: "POST",
            url: url,
            timeout: 45000,
            data: body,
            headers: {
              "Accept": "application/json, text/javascript, */*; q=0.01",
              "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
              "Referer": referer || (STEAM + "/"),
              "Origin": STEAM
            },
            onload: function (reply) { resolve({ status: reply.status, text: reply.responseText || "" }); },
            onerror: function () { reject(new Error("No answer from Steam. Check the internet connection, then try again.")); },
            ontimeout: function () { reject(new Error("Steam did not answer in time. Try again.")); }
          });
        } catch (error) {
          reject(new Error("The request to Steam failed. " + (error && error.message ? error.message : "")));
        }
      });
    }

    function tickedOfferItems(selector) {
      var boxes = document.querySelectorAll(selector + " input:checked");
      var out = [];
      for (var i = 0; i < boxes.length; i++) {
        out.push({ assetid: boxes[i].dataset.assetid, name: boxes[i].dataset.name, appid: boxes[i].dataset.appid });
      }
      return out;
    }

    /* Send one trade offer through the browser's Steam session. Used by the
       Card finder and the Dupe finder. */
    function submitCardOffer(partner, me, targets, give, message, output, button) {
      var partnerName = partner.name || partner.steamid;
      function names(list) {
        var first = list.slice(0, 8).map(function (x) { return "- " + x.name; });
        if (list.length > 8) first.push("- and " + (list.length - 8) + " more");
        return first.join("\n");
      }
      var text = "Send this trade offer to " + partnerName + "?\n\n" +
        "You receive (" + targets.length + "):\n" + names(targets) + "\n\n" +
        "You give (" + give.length + "):\n" + (give.length ? names(give) : "- nothing") + "\n\n" +
        "Steam will ask you to confirm the offer in your Steam Guard app.";
      if (!window.confirm(text)) return;
      button.disabled = true;
      showCommandOutput(output, "Sending trade offer to Steam...", false);
      var accountid = accountIdFromSteamId(partner.steamid);
      var referer = STEAM + "/tradeoffer/new/?partner=" + encodeURIComponent(accountid) +
        (partner.token ? "&token=" + encodeURIComponent(partner.token) : "");
      var sessionId = encodeBase64Text(me);
      steamGet(referer).then(function (reply) {
        var found = /g_sessionID\s*=\s*"([^"]+)"/.exec(reply.text || "");
        if (found) sessionId = found[1];
      }).catch(function () { /* use the computed value */ }).then(function () {
        var offer = {
          newversion: true,
          version: 4,
          me: {
            assets: give.map(function (a) { return { appid: 753, contextid: "6", amount: 1, assetid: a.assetid }; }),
            currency: [],
            ready: false
          },
          them: {
            assets: targets.map(function (a) { return { appid: 753, contextid: "6", amount: 1, assetid: a.assetid }; }),
            currency: [],
            ready: false
          }
        };
        return steamPostForm(STEAM + "/tradeoffer/new/send", {
          sessionid: sessionId,
          serverid: "1",
          partner: partner.steamid,
          tradeoffermessage: message,
          json_tradeoffer: JSON.stringify(offer),
          captcha: "",
          trade_offer_create_params: partner.token ? JSON.stringify({ trade_offer_access_token: partner.token }) : "{}",
          tradeofferid_countered: ""
        }, referer);
      }).then(function (reply) {
        var data = null;
        try { data = JSON.parse(reply.text || "{}"); } catch (error) { data = null; }
        if (reply.status !== 200) {
          throw new Error((data && (data.strError || data.message)) || ("Steam refused the offer with error " + reply.status + ". Check that you are signed in to steamcommunity.com in this browser."));
        }
        if (!data) throw new Error("Steam sent an invalid answer. Check your sent trade offers on Steam.");
        if (data.strError) throw new Error(data.strError);
        if (!data.tradeofferid) throw new Error("Steam did not return a trade offer ID. Check your sent trade offers on Steam.");
        var lines = [
          "Trade offer sent to " + partnerName + ".",
          "Offer ID: " + data.tradeofferid,
          "Offer link: https://steamcommunity.com/tradeoffer/" + data.tradeofferid + "/"
        ];
        if (data.needs_mobile_confirmation || data.needs_email_confirmation) {
          lines.push("Steam asks you to confirm this offer in your Steam Guard app.");
        } else {
          lines.push("If Steam asks for confirmation, confirm the offer in your Steam Guard app.");
        }
        showCommandOutput(output, lines.join("\n"), false);
      }).catch(function (error) {
        showCommandOutput(output, error && error.message ? error.message : "Could not send the trade offer.", true);
      }).then(function () {
        button.disabled = false;
      });
    }

    function sendCardOffer(event) {
      event.preventDefault();
      var output = document.getElementById("mb-cards-output");
      if (!cardState.partner || !cardState.partner.steamid) {
        return showCommandOutput(output, "Run a scan first, so the panel knows who to send the offer to.", true);
      }
      var targets = tickedOfferItems("#mb-cards-need");
      if (!targets.length) return showCommandOutput(output, "Tick at least one card you want from the other user.", true);
      var give = tickedOfferItems("#mb-cards-give");
      var message = document.getElementById("mb-cards-message").value.replace(/\s+/g, " ").trim();
      submitCardOffer(cardState.partner, cardState.me, targets, give, message, output, document.getElementById("mb-cards-send"));
    }

    /* ---------- Dupe finder ---------- */

    /* ASF publishes its STM bots at this address. Each entry has a trade token,
       the item types the bot matches and item counts, but no inventory items. */
    var ASF_BOT_LIST_URL = "https://asf.justarchi.net/Api/Listing/Bots";
    var DUPE_WORKERS = 6;
    var DUPE_OFFER_MAX = 256;
    var DUPE_CACHE_MS = 5 * 60 * 1000;
    /* Scanned inventories are kept on disk in this browser for 1 hour. Every
       tab of this panel shares the same copy. */
    var DUPE_INV_CACHE_MS = 60 * 60 * 1000;
    var DUPE_INV_KEEP_MS = 7 * 24 * 60 * 60 * 1000;
    var DUPE_INV_STORE = "inventories";
    /* Profile skim results are kept in this browser for 30 minutes. */
    var PROFILE_CACHE_KEY = "mb-profile-skim-v1";
    var PROFILE_CACHE_MS = 30 * 60 * 1000;
    var PLUGIN_SCAN_PAUSE_MS = 120;
    var PROFILES_PER_CALL = 25;
    var pluginInventorySupport = null;
    /* Item type numbers from the ASF bot list (ASF item type values). */
    var DUPE_ASF_TYPES = { cards: 5, foils: 3, backgrounds: 4, emoticons: 2 };
    var dupeState = { scanning: false, stop: false, seq: 0, me: "", meName: "", candidates: [], allCandidates: [], current: null };
    var dupeOwnCache = null;
    var dupeNeedsCache = null;

    function setDupesInfo(message, isError) {
      var info = document.getElementById("mb-dupes-info");
      info.textContent = message || "";
      info.classList.toggle("error", Boolean(isError));
      info.classList.toggle("muted", !isError);
    }

    function pluginPayload(result, marker) {
      var text = String(result || "");
      var match = new RegExp(marker + ":\\s*([A-Za-z0-9+/=]+)").exec(text);
      if (!match) {
        if (isUnknownCommandText(text)) return { unsupported: true };
        return null;
      }
      try { return JSON.parse(decodeBase64Text(match[1])); } catch (error) { return null; }
    }

    function pluginInventoryUsable() {
      return Boolean(botNames.length && !ipcAuthenticationRejected && pluginInventorySupport !== false);
    }

    function profileCacheLoad() {
      try {
        var raw = JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY) || "{}");
        return raw && typeof raw === "object" ? raw : {};
      } catch (error) { return {}; }
    }

    function profileCacheSave(map) {
      try { localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(map)); } catch (error) { /* ignored */ }
    }

    function profileCacheEntry(map, id, now) {
      var entry = map && map[id];
      if (!entry || typeof entry.time !== "number" || !entry.info) return null;
      if (now - entry.time > PROFILE_CACHE_MS) return null;
      return entry;
    }

    function profileSkipReason(entry) {
      if (!entry) return "";
      var info = entry.info || {};
      var bans = entry.bans || {};
      var privacy = String(info.privacy || "").toLowerCase();
      if (privacy && privacy !== "public") return "profilePrivate";
      var tradeBan = String(info.tradeBan || "").toLowerCase();
      if (tradeBan && tradeBan !== "none" && tradeBan !== "false") return "tradeBanned";
      if (Number(info.limited) === 1) return "limited";
      if (bans.CommunityBanned === true) return "banned";
      var economy = String(bans.EconomyBan || "none").toLowerCase();
      if (economy && economy !== "none") return "banned";
      return "";
    }

    /* Steam Web API bans in batches of 100. VAC bans do not block card trades. */
    function readPlayerBans(apiKey, ids) {
      var out = {};
      var queue = ids.slice();
      function batch() {
        if (!queue.length || !apiKey || dupeState.stop) return Promise.resolve(out);
        var chunk = queue.splice(0, 100);
        var url = "https://api.steampowered.com/ISteamUser/GetPlayerBans/v1/?key=" + encodeURIComponent(apiKey) +
          "&steamids=" + chunk.join(",");
        return steamGet(url).then(function (reply) {
          if (reply.status === 200) {
            var data = null;
            try { data = JSON.parse(reply.text); } catch (error) { data = null; }
            ((data && data.players) || []).forEach(function (player) {
              if (player && player.SteamId) out[String(player.SteamId)] = player;
            });
          }
          return waitMs(150).then(batch);
        }).catch(function () { return batch(); });
      }
      return batch();
    }

    /* Profile XML through the ASF plugin, 25 IDs per call. */
    function readPluginProfiles(ids) {
      var out = {};
      var queue = ids.slice();
      function batch() {
        if (!queue.length || dupeState.stop) return Promise.resolve(out);
        var chunk = queue.splice(0, PROFILES_PER_CALL);
        return callPluginCommand(botNames[0], "mbprofiles " + chunk.join(",")).then(function (result) {
          var data = pluginPayload(result, "MBPROFILES");
          if (data && data.unsupported) { pluginInventorySupport = false; return out; }
          if (data && typeof data === "object") {
            Object.keys(data).forEach(function (id) { out[id] = data[id]; });
          }
          return waitMs(120).then(batch);
        }).catch(function (error) {
          if (pluginInventorySupport === false) throw error;
          return out;
        });
      }
      return batch();
    }

    function pluginReadInventory(steamid, itemMax, maxAge) {
      return callPluginCommand(botNames[0], "mbinvread " + steamid + " " + itemMax + " " + maxAge).then(function (result) {
        var data = pluginPayload(result, "MBINV");
        if (data && data.unsupported) {
          pluginInventorySupport = false;
          throw new Error("PLUGIN_UNSUPPORTED");
        }
        if (!data || typeof data !== "object") throw new Error("The plugin gave a bad inventory answer.");
        return data;
      });
    }

    function pluginAssets(assets) {
      return (Array.isArray(assets) ? assets : []).map(function (a) {
        var name = String(a.name || "");
        return {
          assetid: String(a.id || ""), appid: "753", name: name, norm: normalizeCardName(name),
          type: String(a.type || ""), realAppId: String(a.realAppId || ""),
          tradable: Boolean(a.tradable), event: Boolean(a.event), icon: String(a.icon || "")
        };
      });
    }

    function refreshAutoRefreshSetting() {
      var box = document.getElementById("mb-dupes-auto");
      if (!box || !botNames.length) return Promise.resolve();
      return callPluginCommand(botNames[0], "mbinvauto").then(function (result) {
        var data = pluginPayload(result, "MBAUTO");
        if (!data) {
          if (isUnknownCommandText(String(result || ""))) {
            box.disabled = true;
            box.checked = false;
            box.title = "Needs the plugin DLL with the mbinvauto command. Restart ASF after a plugin update.";
          }
          return;
        }
        box.disabled = false;
        box.checked = Boolean(data.auto);
        box.title = "";
      }).catch(function () { /* ignored */ });
    }

    function dupeNumber(value, min, max, fallback) {
      var n = Number(value);
      if (!isFinite(n) || n < min) return fallback;
      if (n > max) return max;
      return Math.round(n);
    }

    function dupeTypeOn(type, types) {
      if (type === "TradingCard") return types.cards;
      if (type === "FoilTradingCard") return types.foils;
      if (type === "ProfileBackground") return types.backgrounds;
      if (type === "Emoticon") return types.emoticons;
      return false;
    }

    function dupeKey(asset) {
      return asset.type + "||" + asset.realAppId + "||" + asset.norm;
    }

    /* All tradable items of one inventory that the Dupe finder can match:
       cards, foil cards, backgrounds and emoticons. */
    function collectMatchableAssets(data) {
      var descriptions = {};
      (data && Array.isArray(data.descriptions) ? data.descriptions : []).forEach(function (d) {
        descriptions[String(d.classid) + "_" + String(d.instanceid || "0")] = d;
      });
      var assets = [];
      var owned = {};
      (data && Array.isArray(data.assets) ? data.assets : []).forEach(function (a) {
        var d = descriptions[String(a.classid) + "_" + String(a.instanceid || "0")];
        if (!d) return;
        var type = mapSteamType(d);
        if (type !== "TradingCard" && type !== "FoilTradingCard" && type !== "ProfileBackground" && type !== "Emoticon") return;
        var name = String(d.market_hash_name || d.name || "").replace(/\s+/g, " ").trim();
        if (!name) return;
        var real = realAppId(d);
        if (!real || real === "753") return;
        var norm = normalizeCardName(name);
        assets.push({
          assetid: String(a.assetid),
          appid: String(a.appid || "753"),
          name: name,
          norm: norm,
          type: type,
          realAppId: real,
          tradable: tradableFlag(d),
          event: isEventDescription(d),
          icon: iconUrl(d.icon_url)
        });
        if (type === "TradingCard") {
          owned[real] = owned[real] || {};
          owned[real][norm] = true;
        }
      });
      return { assets: assets, owned: owned };
    }

    /* Tradable copy count per item, and one asset to ask for each item. */
    function matchableIndex(parsed) {
      var counts = {};
      var pick = {};
      parsed.assets.forEach(function (a) {
        if (!a.tradable) return;
        var key = dupeKey(a);
        counts[key] = (counts[key] || 0) + 1;
        if (!pick[key]) pick[key] = a;
      });
      return { counts: counts, pick: pick };
    }

    /* Saved inventories live in their own database, separate from the
       whitelist file handle. All tabs of this panel share this database. */
    function dupeCacheOpen() {
      return new Promise(function (resolve, reject) {
        var request = indexedDB.open("swm-dupe-cache", 1);
        request.onupgradeneeded = function () {
          if (!request.result.objectStoreNames.contains(DUPE_INV_STORE)) {
            request.result.createObjectStore(DUPE_INV_STORE);
          }
        };
        request.onsuccess = function () { resolve(request.result); };
        request.onerror = function () { reject(request.error); };
        request.onblocked = function () { reject(new Error("The inventory cache is blocked.")); };
      });
    }

    /* A saved inventory from the cache, only when the shape is valid. */
    function dupeCacheEntry(cache, steamid) {
      var entry = cache && cache[steamid];
      if (!entry || typeof entry.time !== "number" || !Array.isArray(entry.assets)) return null;
      return entry;
    }

    function dupeCacheFresh(entry, now) {
      return Boolean(entry) && now - entry.time < DUPE_INV_CACHE_MS;
    }

    /* Read saved inventories for the given SteamIDs in one transaction. */
    function dupeCacheGetMany(ids) {
      return new Promise(function (resolve) {
        if (!ids.length || typeof indexedDB === "undefined") { resolve({}); return; }
        dupeCacheOpen().then(function (db) {
          var map = {};
          var tx = db.transaction(DUPE_INV_STORE, "readonly");
          var store = tx.objectStore(DUPE_INV_STORE);
          ids.forEach(function (id) {
            var request = store.get(id);
            request.onsuccess = function () { if (request.result) map[id] = request.result; };
          });
          tx.oncomplete = function () {
            try { db.close(); } catch (error) { /* ignored */ }
            resolve(map);
          };
          tx.onerror = function () { resolve(map); };
          tx.onabort = function () { resolve(map); };
        }).catch(function () { resolve({}); });
      });
    }

    function dupeCachePut(steamid, assets, total) {
      return new Promise(function (resolve) {
        if (typeof indexedDB === "undefined") { resolve(false); return; }
        dupeCacheOpen().then(function (db) {
          try {
            var tx = db.transaction(DUPE_INV_STORE, "readwrite");
            tx.objectStore(DUPE_INV_STORE).put({
              steamid: steamid,
              time: Date.now(),
              total: Number(total) || 0,
              assets: assets
            }, steamid);
            tx.oncomplete = function () {
              try { db.close(); } catch (error) { /* ignored */ }
              resolve(true);
            };
            tx.onerror = function () { resolve(false); };
            tx.onabort = function () { resolve(false); };
          } catch (error) { resolve(false); }
        }).catch(function () { resolve(false); });
      });
    }

    /* Drop saved inventories that were not read for 7 days. */
    function dupeCacheClean() {
      return new Promise(function (resolve) {
        if (typeof indexedDB === "undefined") { resolve(false); return; }
        dupeCacheOpen().then(function (db) {
          try {
            var tx = db.transaction(DUPE_INV_STORE, "readwrite");
            var store = tx.objectStore(DUPE_INV_STORE);
            var cutoff = Date.now() - DUPE_INV_KEEP_MS;
            var request = store.openCursor();
            request.onsuccess = function () {
              var cursor = request.result;
              if (!cursor) return;
              var value = cursor.value;
              if (!value || typeof value.time !== "number" || value.time < cutoff) cursor.delete();
              cursor.continue();
            };
            tx.oncomplete = function () {
              try { db.close(); } catch (error) { /* ignored */ }
              resolve(true);
            };
            tx.onerror = function () { resolve(false); };
            tx.onabort = function () { resolve(false); };
          } catch (error) { resolve(false); }
        }).catch(function () { resolve(false); });
      });
    }

    /* A trade that helps both sides:
       - cards and foils: a card you miss for a badge, or a card the other user
         has 2 or more tradable copies of and you have none;
       - backgrounds and emoticons: 2 or more tradable copies on both sides;
       - you only give duplicate cards (2 or more copies) that the other user
         has none of.
       Foil cards never match normal cards, because the type is part of the key. */
    function matchDupeInventory(mineIndex, myMissing, theirsIndex, types, rules) {
      var excludeEvents = Boolean(rules && rules.excludeEvents);
      var receive = [];
      var give = [];
      Object.keys(theirsIndex.counts).forEach(function (key) {
        var a = theirsIndex.pick[key];
        if (!dupeTypeOn(a.type, types)) return;
        if (excludeEvents && a.event) return;
        var theirsCount = theirsIndex.counts[key];
        var mineCount = mineIndex.counts[key] || 0;
        var hit = false;
        if (a.type === "TradingCard" || a.type === "FoilTradingCard") {
          if (a.type === "TradingCard" && myMissing[a.realAppId + "|" + a.norm]) hit = true;
          else if (theirsCount >= 2 && mineCount === 0) hit = true;
        } else if (theirsCount >= 2 && mineCount >= 2) {
          hit = true;
        }
        if (hit) receive.push({ assetid: a.assetid, name: a.name, appid: a.realAppId, appName: appNames[a.realAppId] || "", icon: a.icon, foil: a.type === "FoilTradingCard", event: Boolean(a.event) });
      });
      Object.keys(mineIndex.counts).forEach(function (key) {
        var a = mineIndex.pick[key];
        if (!dupeTypeOn(a.type, types)) return;
        if (excludeEvents && a.event) return;
        var mineCount = mineIndex.counts[key];
        var theirsCount = theirsIndex.counts[key] || 0;
        var hit = false;
        if (a.type === "TradingCard" || a.type === "FoilTradingCard") hit = mineCount >= 2 && theirsCount === 0;
        else hit = mineCount >= 2 && theirsCount >= 2;
        if (hit) give.push({ assetid: a.assetid, name: a.name, appid: a.realAppId, appName: appNames[a.realAppId] || "", icon: a.icon, foil: a.type === "FoilTradingCard", event: Boolean(a.event) });
      });
      if (rules && rules.perfectMatches) {
        var paired = pairSameGame(receive, give);
        receive = paired.receive;
        give = paired.give;
      }
      return { receive: receive, give: give };
    }

    /* Keep only same-game pairs: one card you give for one card you receive
       of the same game. Foil cards pair only with foil cards. */
    function pairSameGame(receive, give) {
      function group(list) {
        var map = {};
        list.forEach(function (item) {
          var key = item.appid + "|" + (item.foil ? "foil" : "card");
          (map[key] = map[key] || []).push(item);
        });
        return map;
      }
      var recvBy = group(receive);
      var giveBy = group(give);
      var outReceive = [];
      var outGive = [];
      Object.keys(recvBy).forEach(function (key) {
        var r = recvBy[key];
        var g = giveBy[key] || [];
        var n = Math.min(r.length, g.length);
        for (var i = 0; i < n; i++) {
          outReceive.push(r[i]);
          outGive.push(g[i]);
        }
      });
      return { receive: outReceive, give: outGive };
    }

    function buildMissingLookup(needs) {
      var lookup = {};
      Object.keys(needs || {}).forEach(function (appid) {
        (needs[appid].missing || []).forEach(function (name) {
          lookup[appid + "|" + normalizeCardName(name)] = true;
        });
      });
      return lookup;
    }

    /* Read the badge card sets of games where you already own cards and the
       badge is not complete. Returns the cards that are still missing. */
    function readMyMissingSets(key, me, mine, onProgress) {
      return readBadges(key, me).then(function (badges) {
        var apps = [];
        (badges || []).forEach(function (b) {
          var id = String(b.appid || "");
          if (!/^\d+$/.test(id) || !mine.owned[id]) return;
          if (Number(b.border_color || 0) !== 0) return;
          if (Number(b.level || 0) >= 5) return;
          if (apps.indexOf(id) < 0) apps.push(id);
        });
        if (!apps.length) return {};
        var total = apps.length;
        var done = 0;
        return readMissingSets(me, apps, mine.owned, function () {
          done++;
          if (onProgress) onProgress(done, total);
        });
      });
    }

    /* Your own inventory and badge needs. Kept in this browser tab for 5 minutes,
       so a second scan does not read them again. */
    function getDupeBase(key, me, readNeeds, onStatus) {
      var now = Date.now();
      var ownReady = (dupeOwnCache && dupeOwnCache.me === me && now - dupeOwnCache.time < DUPE_CACHE_MS)
        ? Promise.resolve(dupeOwnCache.parsed)
        : readInventory(me, "753", "6").then(function (data) {
          var parsed = collectMatchableAssets(data);
          dupeOwnCache = { me: me, time: Date.now(), parsed: parsed };
          return parsed;
        });
      var needsReady = (dupeNeedsCache && dupeNeedsCache.me === me && now - dupeNeedsCache.time < DUPE_CACHE_MS)
        ? Promise.resolve(dupeNeedsCache.lookup)
        : ownReady.then(function (mine) {
          if (!readNeeds) return {};
          if (onStatus) onStatus("Reading your badge card sets...");
          return readMyMissingSets(key, me, mine, function (done, total) {
            if (onStatus) onStatus("Reading your badge card sets... " + done + " of " + total);
          }).then(function (needs) {
            var lookup = buildMissingLookup(needs);
            dupeNeedsCache = { me: me, time: Date.now(), lookup: lookup };
            return lookup;
          });
        });
      return Promise.all([ownReady, needsReady]);
    }

    /* The ASF STM bot list. SteamIDText keeps all 17 digits as text. */
    function readAsfBots() {
      return steamGet(ASF_BOT_LIST_URL).then(function (reply) {
        if (reply.status !== 200) throw new Error("The ASF bot list answered with error " + reply.status + ". Try again in a moment.");
        var data = null;
        try { data = JSON.parse(reply.text || "{}"); } catch (error) { data = null; }
        var list = data && Array.isArray(data.Result) ? data.Result : [];
        if (!list.length) throw new Error("The ASF bot list has no bots right now.");
        return list.map(function (b) {
          return {
            steamid: String(b.SteamIDText || ""),
            name: String(b.Nickname || ""),
            token: String(b.TradeToken || ""),
            matchable: Array.isArray(b.MatchableTypes) ? b.MatchableTypes.map(Number) : [],
            matchEverything: Boolean(b.MatchEverything),
            items: Number(b.TotalItemsCount || b.TotalInventoryCount || 0) || 0
          };
        }).filter(function (b) { return /^\d{17}$/.test(b.steamid); });
      }).catch(function (error) {
        throw new Error("Could not read the ASF bot list. " + (error && error.message ? error.message : ""));
      });
    }

    /* A Steam group link, group name (as in steamcommunity.com/groups/NAME),
       or group ID. A group ID is an 18-digit SteamID64. */
    var GROUP_ID_PATTERN = /^\d{17,20}$/;

    function parseSteamGroup(value) {
      var text = String(value || "").trim();
      if (!text) return null;
      var link = null;
      if (/^https?:\/\//i.test(text)) {
        try { link = new URL(text); } catch (error) { return null; }
      }
      if (link) {
        if (!/(^|\.)steamcommunity\.com$/i.test(link.hostname)) return null;
        var parts = link.pathname.split("/").filter(function (p) { return p.length > 0; });
        if (parts[0] === "groups" && parts[1]) {
          try { return { name: decodeURIComponent(parts[1]) }; } catch (error) { return null; }
        }
        if (parts[0] === "gid" && GROUP_ID_PATTERN.test(parts[1] || "")) return { id: parts[1] };
        return null;
      }
      var fromGid = /steamcommunity\.com\/gid\/(\d{17,20})/i.exec(text);
      if (fromGid) return { id: fromGid[1] };
      var fromName = /steamcommunity\.com\/groups\/([A-Za-z0-9_-]{2,64})/i.exec(text);
      if (fromName) return { name: fromName[1] };
      if (GROUP_ID_PATTERN.test(text)) return { id: text };
      if (/^[A-Za-z0-9_-]{2,64}$/.test(text)) return { name: text };
      return null;
    }

    function parseGroupXml(xml) {
      var text = String(xml || "");
      var id = /<groupID64>(\d{17,20})<\/groupID64>/.exec(text);
      var name = /<groupName><!\[CDATA\[([\s\S]*?)\]\]><\/groupName>/.exec(text);
      var count = /<memberCount>(\d+)<\/memberCount>/.exec(text);
      var pages = /<totalPages>(\d+)<\/totalPages>/.exec(text);
      var members = [];
      var re = /<steamID64>(\d{17})<\/steamID64>/g;
      var m = null;
      while ((m = re.exec(text)) !== null) {
        if (members.indexOf(m[1]) < 0) members.push(m[1]);
      }
      return {
        groupId: id ? id[1] : "",
        groupName: name ? name[1].trim() : "",
        memberCount: count ? Number(count[1]) : members.length,
        totalPages: pages ? Number(pages[1]) : 1,
        members: members
      };
    }

    /* Steam sends group members as XML, up to 1000 members per page. */
    function readGroupPage(url, attempt) {
      return steamGet(url).then(function (reply) {
        if ((reply.status === 429 || reply.status >= 500 || reply.status === 0) && attempt < 3) {
          return waitMs(3000 * (attempt + 1)).then(function () { return readGroupPage(url, attempt + 1); });
        }
        if (reply.status !== 200) {
          throw new Error("Steam did not send the group member list (error " + reply.status + "). Check the group link or name.");
        }
        return reply.text || "";
      });
    }

    function readSteamGroupMembers(group, max, onStatus) {
      var first = group.id
        ? STEAM + "/gid/" + encodeURIComponent(group.id) + "/memberslistxml/?xml=1"
        : STEAM + "/groups/" + encodeURIComponent(group.name) + "/memberslistxml/?xml=1";
      return readGroupPage(first, 0).then(function (xml) {
        var found = parseGroupXml(xml);
        if (!found.groupId || !found.members.length) {
          throw new Error("Steam did not send a member list for that group. Check the group link or name.");
        }
        var members = found.members.slice(0, max);
        var limit = Math.min(Math.max(1, found.totalPages), Math.ceil(max / 1000) || 1);
        var page = 1;
        function next() {
          if (members.length >= max || page >= limit) {
            return {
              groupId: found.groupId,
              groupName: found.groupName,
              memberCount: found.memberCount,
              members: members.slice(0, max)
            };
          }
          page++;
          if (onStatus) onStatus("Reading group members... page " + page + " of " + limit);
          var url = STEAM + "/gid/" + encodeURIComponent(found.groupId) + "/memberslistxml/?xml=1&p=" + page;
          return readGroupPage(url, 0).then(function (more) {
            parseGroupXml(more).members.forEach(function (id) {
              if (members.length < max && members.indexOf(id) < 0) members.push(id);
            });
            return waitMs(200).then(next);
          });
        }
        return next();
      });
    }

    /* Your own Steam friends list, from the Steam Web API. The API key must
       belong to the signed-in account, and the friend list must be public.
       Steam sends only SteamID64 values, with no names or trade tokens. */
    function readSteamFriends(key, me, max, onStatus) {
      if (onStatus) onStatus("Reading your Steam friends list...");
      var url = "https://api.steampowered.com/ISteamUser/GetFriendList/v1/?key=" + encodeURIComponent(key) +
        "&steamid=" + encodeURIComponent(me) + "&relationship=friend&format=json";
      return steamGet(url).then(function (reply) {
        if (reply.status === 403) throw new Error("Steam rejected the API key. Check the key from steamcommunity.com/dev/apikey.");
        if (reply.status === 401) throw new Error("Steam did not send your friends list. Set your friends list to public in the Steam Privacy Settings.");
        if (reply.status !== 200) throw new Error("Steam friends list request failed with error " + reply.status + ".");
        var data = null;
        try { data = JSON.parse(reply.text || "{}"); } catch (error) { data = null; }
        var friends = (data && data.friendslist && Array.isArray(data.friendslist.friends)) ? data.friendslist.friends : [];
        var ids = [];
        friends.forEach(function (f) {
          var id = String((f && f.steamid) || "");
          if (/^\d{17}$/.test(id) && ids.indexOf(id) < 0) ids.push(id);
        });
        return { total: ids.length, members: ids.slice(0, max) };
      });
    }

    function dupeTypesFromForm() {
      var types = { cards: false, foils: false, backgrounds: false, emoticons: false };
      document.querySelectorAll("input[name='mb-dupe-type']:checked").forEach(function (box) {
        if (Object.prototype.hasOwnProperty.call(types, box.value)) types[box.value] = true;
      });
      return types;
    }

    function renderDupeList() {
      var list = document.getElementById("mb-dupes-list");
      document.getElementById("mb-dupes-results").classList.remove("hide");
      list.textContent = "";
      if (!dupeState.candidates.length) {
        var empty = document.createElement("div");
        empty.className = "mb-card-empty";
        empty.textContent = dupeState.scanning ? "No possible trade found yet." : "No possible trade found in the inventories that were read.";
        list.appendChild(empty);
        return;
      }
      dupeState.candidates.forEach(function (c) {
        var row = document.createElement("div");
        row.className = "mb-dupe-row" + (dupeState.current === c ? " current" : "");
        var who = document.createElement("span");
        who.className = "mb-dupe-who";
        who.textContent = (c.name || c.steamid) + " (" + (c.source || "user") + ")";
        who.title = c.steamid;
        row.appendChild(who);
        var getPill = document.createElement("span");
        getPill.className = "pill";
        getPill.textContent = "you get " + c.receive.length;
        row.appendChild(getPill);
        var givePill = document.createElement("span");
        givePill.className = "pill";
        givePill.textContent = "you give " + c.give.length;
        row.appendChild(givePill);
        if (!c.token) {
          var tokenPill = document.createElement("span");
          tokenPill.className = "pill";
          tokenPill.textContent = "needs trade link";
          row.appendChild(tokenPill);
        }
        var show = document.createElement("button");
        show.type = "button";
        show.textContent = "Show";
        show.addEventListener("click", function () { selectDupeCandidate(c); });
        row.appendChild(show);
        list.appendChild(row);
      });
    }

    function dupeOfferCounts() {
      return {
        need: document.querySelectorAll("#mb-dupes-need input:checked").length,
        give: document.querySelectorAll("#mb-dupes-give input:checked").length
      };
    }

    function updateDupeOfferInfo() {
      var n = dupeOfferCounts();
      var info = document.getElementById("mb-dupes-offer-info");
      info.textContent = n.need + " to receive, " + n.give + " to give.";
      info.classList.toggle("error", n.need > DUPE_OFFER_MAX || n.give > DUPE_OFFER_MAX);
    }

    function selectDupeCandidate(c, keepTicks) {
      dupeState.current = c;
      var myName = dupeState.meName || accountNameFor(dupeState.me) || "Your account";
      document.getElementById("mb-dupes-give-title").textContent = myName + " (you give)";
      document.getElementById("mb-dupes-need-title").textContent = (c.name || c.steamid) + " (you receive)";
      document.getElementById("mb-dupes-detail").classList.remove("hide");
      var ticks = keepTicks ? listTicks("#mb-dupes-need", "#mb-dupes-give") : null;
      var needList = document.getElementById("mb-dupes-need");
      var giveList = document.getElementById("mb-dupes-give");
      needList.textContent = "";
      giveList.textContent = "";
      document.getElementById("mb-dupes-output").classList.add("hide");
      document.getElementById("mb-dupes-who").textContent = (c.name ? c.name + " | " : "") +
        "SteamID64: " + c.steamid + " | Source: " + (c.source || "user") +
        (c.token ? " | trade token available" : " | no trade token; paste their trade link below") +
        " | " + c.receive.length + " item(s) to receive, " + c.give.length + " to give.";
      var tickedNeed = {};
      c.receive.slice(0, DUPE_OFFER_MAX).forEach(function (item) { tickedNeed[item.assetid] = true; });
      var tickedGive = {};
      c.give.slice(0, DUPE_OFFER_MAX).forEach(function (item) { tickedGive[item.assetid] = true; });
      document.getElementById("mb-dupes-need-info").textContent = c.receive.length + " item(s) you can receive. " +
        Math.min(c.receive.length, DUPE_OFFER_MAX) + " ticked for the offer (Steam allows 256 items per side).";
      document.getElementById("mb-dupes-give-info").textContent = c.give.length + " item(s) you can give. " +
        Math.min(c.give.length, DUPE_OFFER_MAX) + " ticked for the offer.";
      appendCardGroups(needList, c.receive, {
        checked: function (item) {
          return ticks ? Boolean(ticks.need[item.assetid]) : Boolean(tickedNeed[item.assetid]);
        }
      });
      appendCardGroups(giveList, c.give, {
        checked: function (item) {
          if (ticks && Object.prototype.hasOwnProperty.call(ticks.give, item.assetid)) return Boolean(ticks.give[item.assetid]);
          return Boolean(tickedGive[item.assetid]);
        }
      });
      document.getElementById("mb-dupes-token").value = "";
      updateDupeOfferInfo();
      renderDupeList();
      if (!keepTicks) document.getElementById("mb-dupes-detail").scrollIntoView({ block: "nearest" });
    }

    function stopDupeScan() {
      if (!dupeState.scanning) return;
      dupeState.stop = true;
      setDupesInfo("Stopping after the requests in progress...", false);
      document.getElementById("mb-dupes-stop").disabled = true;
    }

    /* Apply the trade rules to one stored match. Used during the scan and
       again right away when the rules change. */
    function applyDupeRulesToMatch(c) {
      var receive = c.fullReceive || [];
      var give = c.fullGive || [];
      if (tradeRules.excludeEvents) {
        receive = receive.filter(function (item) { return !item.event; });
        give = give.filter(function (item) { return !item.event; });
      }
      if (tradeRules.perfectMatches) {
        var paired = pairSameGame(receive, give);
        receive = paired.receive;
        give = paired.give;
      }
      c.receive = receive;
      c.give = give;
    }

    function sortDupeCandidates(list) {
      list.sort(function (a, b) {
        return (b.receive.length + b.give.length) - (a.receive.length + a.give.length);
      });
      return list;
    }

    /* Redraw the Find dupes results after a trade rule change. */
    function refreshDupeResultsForRules() {
      var results = document.getElementById("mb-dupes-results");
      if (!results || results.classList.contains("hide") || !dupeState.allCandidates.length) return;
      var oldCurrent = dupeState.current;
      dupeState.candidates = [];
      dupeState.allCandidates.forEach(function (c) {
        applyDupeRulesToMatch(c);
        if (c.receive.length && c.give.length) dupeState.candidates.push(c);
      });
      sortDupeCandidates(dupeState.candidates);
      if (oldCurrent && dupeState.candidates.indexOf(oldCurrent) < 0) dupeState.current = null;
      if (!dupeState.current && dupeState.candidates.length) dupeState.current = dupeState.candidates[0];
      if (dupeState.current) selectDupeCandidate(dupeState.current, true);
      else document.getElementById("mb-dupes-detail").classList.add("hide");
      document.getElementById("mb-dupes-summary").textContent = dupeState.candidates.length
        ? dupeState.candidates.length + " possible trade(s). Press Show to see the items and build an offer."
        : "";
      renderDupeList();
    }

    function runDupeScan(event) {
      event.preventDefault();
      if (dupeState.scanning) return;
      var keyBox = document.getElementById("mb-cards-key");
      var key = String((keyBox && keyBox.value ? keyBox.value : "") || readCardApiKey()).trim();
      if (!key) return setDupesInfo("Paste your Steam Web API key in the Settings card first. The scan uses that key.", true);
      if (/\s/.test(key)) return setDupesInfo("The Steam Web API key must not contain spaces.", true);
      storeCardApiKey(key);
      var useBots = document.getElementById("mb-dupes-asf").checked;
      var useGroup = document.getElementById("mb-dupes-group-on").checked;
      var useFriends = document.getElementById("mb-dupes-friends-on").checked;
      if (!useBots && !useGroup && !useFriends) return setDupesInfo("Tick at least one source: ASF STM bots, Steam group members, or Steam friends.", true);
      var group = null;
      if (useGroup) {
        group = parseSteamGroup(document.getElementById("mb-dupes-group").value);
        if (!group) return setDupesInfo("Paste a Steam group link, group name, or group ID.", true);
      }
      var types = dupeTypesFromForm();
      if (!types.cards && !types.foils && !types.backgrounds && !types.emoticons) {
        return setDupesInfo("Tick at least one item type.", true);
      }
      var groupMax = dupeNumber(document.getElementById("mb-dupes-group-max").value, 1, 500, 100);
      var botMax = dupeNumber(document.getElementById("mb-dupes-bot-max").value, 1, 500, 50);
      var friendsText = String(document.getElementById("mb-dupes-friends-max").value || "").trim();
      var friendMax = friendsText === "0" ? Infinity : dupeNumber(friendsText, 1, 5000, 100);
      var itemMax = dupeNumber(document.getElementById("mb-dupes-item-max").value, 100, 500000, 20000);
      var wanted = [];
      Object.keys(types).forEach(function (name) { if (types[name]) wanted.push(DUPE_ASF_TYPES[name]); });

      var seq = ++dupeState.seq;
      dupeState.scanning = true;
      dupeState.stop = false;
      dupeState.candidates = [];
      dupeState.allCandidates = [];
      dupeState.current = null;
      setCardsInfo("", false);
      document.getElementById("mb-cards-results").classList.add("hide");
      var scanButton = document.getElementById("mb-cards-scan");
      var stopButton = document.getElementById("mb-dupes-stop");
      scanButton.disabled = true;
      stopButton.disabled = false;
      stopButton.classList.remove("hide");
      document.getElementById("mb-dupes-results").classList.add("hide");
      document.getElementById("mb-dupes-detail").classList.add("hide");
      document.getElementById("mb-dupes-list").textContent = "";
      document.getElementById("mb-dupes-output").classList.add("hide");
      var startedAt = Date.now();
      var skipped = { private: 0, large: 0, empty: 0, failed: 0, ratelimited: 0, busy: 0, timeout: 0, noanswer: 0, profilePrivate: 0, tradeBanned: 0, limited: 0, banned: 0 };
      var lastError = "";
      var done = 0;
      var total = 0;
      var cachedUsed = 0;
      var stateNotes = [];

      function skippedTotal() {
        return skipped.private + skipped.large + skipped.empty + skipped.failed + skipped.ratelimited + skipped.busy +
          skipped.timeout + skipped.noanswer + skipped.profilePrivate + skipped.tradeBanned + skipped.limited + skipped.banned;
      }

      function report(extra) {
        if (seq !== dupeState.seq) return;
        var text = "Scanning... " + done + " of " + total + " | matches: " + dupeState.candidates.length;
        if (cachedUsed) text += " | from cache: " + cachedUsed;
        var skips = skippedTotal();
        if (skips) text += " | skipped: " + skips;
        if (lastError) text += " | last error: " + String(lastError).replace(/\s+/g, " ").slice(0, 90);
        if (extra) text += " | " + extra;
        setDupesInfo(text, false);
      }

      var meId = "";
      var list = [];
      var mineIndex = null;
      var myMissing = {};

      function acceptInventory(c, assets) {
        var theirsIndex = matchableIndex({ assets: assets });
        if (!Object.keys(theirsIndex.counts).length) { skipped.empty++; return; }
        /* Keep the full match, then apply the current trade rules.
           A rule change can redraw the results without a new scan. */
        var match = matchDupeInventory(mineIndex, myMissing, theirsIndex, types, { excludeEvents: false, perfectMatches: false });
        if (!match.receive.length || !match.give.length) return;
        c.fullReceive = match.receive;
        c.fullGive = match.give;
        dupeState.allCandidates.push(c);
        applyDupeRulesToMatch(c);
        if (!c.receive.length || !c.give.length) return;
        dupeState.candidates.push(c);
        if (dupeState.current === null) selectDupeCandidate(c);
        else renderDupeList();
      }

      /* Browser fallback: the old public inventory read, used when the plugin
         has no inventory command or no ASF bot is logged on. */
      function runBrowserInventoryPhase(cached) {
        setDupesInfo("Checking availability... 0 of " + total + " | " + stateNotes.join(" | "), false);
        var ready = [];
        var probed = 0;
        var probeIndex = 0;
        function noteBrowserError(error) {
          var msg = String(error && error.message || "");
          if (/public/i.test(msg)) skipped.private++;
          else if (/slow down|rate/i.test(msg)) { skipped.ratelimited++; lastError = msg; }
          else if (/busy|error 5\d\d/i.test(msg)) { skipped.busy++; lastError = msg; }
          else if (/in time|timed out|timeout/i.test(msg)) { skipped.timeout++; lastError = msg; }
          else if (/no answer/i.test(msg)) { skipped.noanswer++; lastError = msg; }
          else { skipped.failed++; lastError = msg; }
        }
        function probeOne(c) {
          if (dupeState.stop || seq !== dupeState.seq) return Promise.resolve();
          var entry = dupeCacheEntry(cached, c.steamid);
          function probeDone() {
            probed++;
            if (seq !== dupeState.seq) return;
            var skips = skippedTotal();
            setDupesInfo("Checking availability... " + probed + " of " + total +
              " | available: " + ready.length + (skips ? " | skipped: " + skips : ""), false);
          }
          if (dupeCacheFresh(entry, Date.now())) {
            if (itemMax && entry.total > itemMax) skipped.large++;
            else {
              c.cache = entry;
              ready.push(c);
            }
            return Promise.resolve().then(probeDone);
          }
          return readInventory(c.steamid, "753", "6", null, { maxTotal: itemMax, probe: true }).then(function (data) {
            if (data.stopped === "large") { skipped.large++; return; }
            if (data.partial && data.stopped !== "probe") { skipped.failed++; return; }
            if (data.firstData) c.probeData = data.firstData;
            ready.push(c);
          }).catch(function (error) {
            noteBrowserError(error);
          }).then(probeDone);
        }
        function probeWorker() {
          if (dupeState.stop || seq !== dupeState.seq || probeIndex >= list.length) return Promise.resolve();
          var c = list[probeIndex++];
          return probeOne(c).then(function () { return waitMs(60).then(probeWorker); });
        }
        var probeJobs = [];
        for (var pw = 0; pw < Math.min(DUPE_WORKERS, list.length); pw++) probeJobs.push(probeWorker());
        return Promise.all(probeJobs).then(function () {
          if (seq !== dupeState.seq || dupeState.stop) return false;
          done = total - ready.length;
          if (!ready.length) return true;
          report();

          var nextIndex = 0;
          function scanOne(c) {
            if (dupeState.stop || seq !== dupeState.seq) return Promise.resolve();
            if (c.cache) {
              cachedUsed++;
              acceptInventory(c, c.cache.assets);
              done++;
              report();
              return Promise.resolve();
            }
            var readOptions = { maxTotal: itemMax };
            if (c.probeData) readOptions.firstPage = c.probeData;
            return readInventory(c.steamid, "753", "6", null, readOptions).then(function (data) {
              if (data.stopped === "large") { skipped.large++; return; }
              if (data.partial) { skipped.failed++; return; }
              var parsed = collectMatchableAssets(data);
              dupeCachePut(c.steamid, parsed.assets, data.total);
              acceptInventory(c, parsed.assets);
            }).catch(function (error) {
              noteBrowserError(error);
            }).then(function () {
              done++;
              report();
            });
          }
          function worker() {
            if (dupeState.stop || seq !== dupeState.seq || nextIndex >= ready.length) return Promise.resolve();
            var c = ready[nextIndex++];
            return scanOne(c).then(function () { return waitMs(60).then(worker); });
          }
          var jobs = [];
          for (var w = 0; w < Math.min(DUPE_WORKERS, ready.length); w++) jobs.push(worker());
          return Promise.all(jobs).then(function () { return true; });
        });
      }

      /* ASF plugin path: profiles first, then inventories through the ASF bot
         session. Saved inventories younger than 1 hour come from the plugin
         cache on disk. */
      function runPluginInventoryPhase() {
        var now = Date.now();
        var profCache = profileCacheLoad();
        var missingIds = [];
        list.forEach(function (c) {
          if (!profileCacheEntry(profCache, c.steamid, now)) missingIds.push(c.steamid);
        });
        setDupesInfo("Checking profiles... " + (total - missingIds.length) + " of " + total + " saved", false);
        var bansStep = missingIds.length ? readPlayerBans(key, missingIds) : Promise.resolve({});
        var profStep = missingIds.length ? readPluginProfiles(missingIds) : Promise.resolve({});
        return Promise.all([bansStep, profStep]).then(function (results) {
          if (seq !== dupeState.seq) return false;
          var bans = results[0] || {};
          var infos = results[1] || {};
          missingIds.forEach(function (id) {
            profCache[id] = { time: Date.now(), info: infos[id] || { error: "no answer" }, bans: bans[id] || {} };
          });
          Object.keys(profCache).forEach(function (id) {
            var entry = profCache[id];
            if (!entry || typeof entry.time !== "number" || Date.now() - entry.time > 7 * 24 * 60 * 60 * 1000) delete profCache[id];
          });
          profileCacheSave(profCache);
          if (dupeState.stop || seq !== dupeState.seq) { setDupesInfo("Scan stopped.", false); return false; }

          var ready = [];
          list.forEach(function (c) {
            var entry = profileCacheEntry(profCache, c.steamid, Date.now());
            var reason = profileSkipReason(entry);
            if (reason === "profilePrivate") { skipped.profilePrivate++; done++; return; }
            if (reason === "tradeBanned") { skipped.tradeBanned++; done++; return; }
            if (reason === "limited") { skipped.limited++; done++; return; }
            if (reason === "banned") { skipped.banned++; done++; return; }
            ready.push(c);
          });
          if (!ready.length) return true;

          var index = 0;
          function nextOne() {
            if (dupeState.stop || seq !== dupeState.seq || index >= ready.length) return Promise.resolve();
            var c = ready[index++];
            return pluginReadInventory(c.steamid, itemMax, 3600).then(function (data) {
              if (seq !== dupeState.seq) return;
              if (data.cached) cachedUsed++;
              var status = String(data.status || "error");
              if (status === "ok") acceptInventory(c, pluginAssets(data.assets));
              else if (status === "large") skipped.large++;
              else if (status === "private") skipped.private++;
              else if (status === "ratelimited") { skipped.ratelimited++; lastError = data.message || "Steam asked to slow down."; }
              else if (status === "busy") { skipped.busy++; lastError = data.message || "Steam is busy right now."; }
              else if (status === "timeout") { skipped.timeout++; lastError = data.message || "Steam did not answer in time."; }
              else if (status === "nobot") { skipped.failed++; lastError = data.message || "No ASF bot is connected and logged on."; }
              else { skipped.failed++; lastError = data.message || ("The plugin could not read " + c.steamid + "."); }
            }).catch(function (error) {
              if (pluginInventorySupport === false) throw new Error("PLUGIN_UNSUPPORTED");
              skipped.failed++;
              lastError = (error && error.message) || "The plugin read failed.";
            }).then(function () {
              if (seq !== dupeState.seq) return;
              done++;
              report();
              return waitMs(PLUGIN_SCAN_PAUSE_MS).then(nextOne);
            });
          }
          report();
          return nextOne().then(function () { return true; });
        });
      }

      setDupesInfo("Reading your account and inventory...", false);
      getMySteamId().then(function (me) {
        meId = me;
        dupeState.me = me;
        dupeState.meName = accountNameFor(me);
        return Promise.all([
          getDupeBase(key, me, types.cards, function (msg) { setDupesInfo(msg, false); }),
          myNameReady(me).then(function (name) { dupeState.meName = name || dupeState.meName; })
        ]);
      }).then(function (started) {
        if (!started || seq !== dupeState.seq) return null;
        mineIndex = matchableIndex(started[0][0]);
        myMissing = started[0][1] || {};
        setDupesInfo("Reading the source lists...", false);
        return Promise.all([
          useBots ? readAsfBots() : Promise.resolve([]),
          useGroup ? readSteamGroupMembers(group, groupMax, function (msg) { setDupesInfo(msg, false); }) : Promise.resolve(null),
          useFriends ? readSteamFriends(key, meId, friendMax, function (msg) { setDupesInfo(msg, false); }) : Promise.resolve(null)
        ]);
      }).then(function (sources) {
        if (!sources || seq !== dupeState.seq) return null;
        var bots = sources[0] || [];
        var groupInfo = sources[1] || null;
        var friendsInfo = sources[2] || null;
        /* One combined list. Each SteamID is added one time, so a bot that is
           also a group member or a friend is scanned once, as a bot. */
        var seen = {};
        seen[meId] = true;
        list = [];
        function addCandidate(id, name, token, source, items) {
          if (!/^\d{17}$/.test(id) || seen[id]) return false;
          seen[id] = true;
          list.push({ steamid: id, name: name || "", token: token || "", source: source, items: items || 0, receive: [], give: [] });
          return true;
        }
        /* Every bot by SteamID, to keep its token, name and item count when it
           also comes from the group list. */
        var botById = {};
        bots.forEach(function (b) { botById[b.steamid] = b; });
        /* Bots with a matching item type, small inventories first. */
        var botSkippedType = 0;
        var botSkippedSize = 0;
        var botSkipped = {};
        var botList = [];
        bots.forEach(function (b) {
          var fits = b.matchable.length
            ? b.matchable.some(function (t) { return wanted.indexOf(t) >= 0; })
            : b.matchEverything;
          if (wanted.length && !fits) { botSkippedType++; botSkipped[b.steamid] = true; return; }
          if (itemMax && b.items > itemMax) { botSkippedSize++; botSkipped[b.steamid] = true; return; }
          botList.push(b);
        });
        botList.sort(function (a, b) { return a.items - b.items; });
        var botsAdded = 0;
        botList.slice(0, botMax).forEach(function (b) {
          if (addCandidate(b.steamid, b.name, b.token, "ASF bot", b.items)) botsAdded++;
        });
        /* Users who were already in the list and not added again, counted one
           time each across the group and friends sources. */
        var notAdded = {};
        var notAddedCount = 0;
        function noteNotAdded(id) {
          if (id === meId || notAdded[id]) return;
          notAdded[id] = true;
          notAddedCount++;
        }
        var groupAdded = 0;
        if (groupInfo) {
          groupInfo.members.forEach(function (id) {
            if (groupAdded >= groupMax || !/^\d{17}$/.test(id)) return;
            if (botSkipped[id]) return;
            if (seen[id]) { noteNotAdded(id); return; }
            var bot = botById[id];
            var added = bot
              ? addCandidate(id, bot.name, bot.token, "ASF bot", bot.items)
              : addCandidate(id, "", "", "Group member", 0);
            if (added) groupAdded++;
          });
        }
        var friendsAdded = 0;
        if (friendsInfo) {
          friendsInfo.members.forEach(function (id) {
            if (friendsAdded >= friendMax || !/^\d{17}$/.test(id)) return;
            if (seen[id]) { noteNotAdded(id); return; }
            if (addCandidate(id, "", "", "Steam friend", 0)) friendsAdded++;
          });
        }
        total = list.length;
        done = 0;
        var notes = [];
        if (useBots) notes.push(botsAdded + " ASF bot(s)");
        if (groupInfo) notes.push(groupAdded + " member(s) of " + (groupInfo.groupName || groupInfo.groupId) + " (" + groupInfo.memberCount + " total)");
        if (friendsInfo) notes.push(friendsAdded + " Steam friend(s) (" + friendsInfo.total + " total)");
        if (notAddedCount) notes.push(notAddedCount + " user(s) already in the list not added again");
        if (botSkippedType) notes.push(botSkippedType + " bot(s) skipped: item type not matched");
        if (botSkippedSize) notes.push(botSkippedSize + " bot(s) skipped: over item limit");
        if (!total) {
          setDupesInfo("No users to scan. " + notes.join("; "), true);
          return null;
        }
        stateNotes = notes;
        function browserStart() {
          return dupeCacheGetMany(list.map(function (c) { return c.steamid; })).then(function (map) {
            return runBrowserInventoryPhase(map || {});
          });
        }
        if (!pluginInventoryUsable()) {
          setDupesInfo("Checking availability... 0 of " + total, false);
          return browserStart();
        }
        setDupesInfo("Reading cached inventories...", false);
        return runPluginInventoryPhase().catch(function (error) {
          var unsupported = error && (error.message === "PLUGIN_UNSUPPORTED" || pluginInventorySupport === false);
          if (!unsupported) throw error;
          setDupesInfo("The installed plugin has no inventory scan command. Using the browser read instead. Update the plugin DLL and restart ASF for the faster ASF scan.", false);
          return browserStart();
        });
      }).then(function (ran) {
        if (!ran || seq !== dupeState.seq) return;
        var ids = [];
        dupeState.allCandidates.forEach(function (c) {
          (c.fullReceive || []).concat(c.fullGive || []).forEach(function (item) {
            if (item.appid && ids.indexOf(item.appid) < 0) ids.push(item.appid);
          });
        });
        if (!ids.length) return;
        setDupesInfo("Reading game names...", false);
        return fillCardAppNames(ids, function (d, t) {
          if (seq === dupeState.seq) setDupesInfo("Reading game names... " + d + " of " + t, false);
        }).then(function () {
          if (seq !== dupeState.seq) return;
          dupeState.allCandidates.forEach(function (c) {
            (c.fullReceive || []).concat(c.fullGive || []).forEach(function (item) {
              if (appNames[item.appid]) item.appName = appNames[item.appid];
            });
          });
          if (dupeState.current) selectDupeCandidate(dupeState.current, true);
        });
      }).then(function () {
        if (seq !== dupeState.seq) return;
        var secs = Math.round((Date.now() - startedAt) / 1000);
        var text = (dupeState.stop ? "Scan stopped" : "Scan complete") + " in " + secs + " s. " +
          dupeState.candidates.length + " possible trade(s) from " + done + " of " + total + " inventories.";
        if (cachedUsed) text += " " + cachedUsed + " inventor" + (cachedUsed === 1 ? "y" : "ies") + " from cache.";
        var skips = [];
        if (skipped.profilePrivate) skips.push(skipped.profilePrivate + " profile private");
        if (skipped.banned) skips.push(skipped.banned + " banned");
        if (skipped.tradeBanned) skips.push(skipped.tradeBanned + " trade banned");
        if (skipped.limited) skips.push(skipped.limited + " limited account");
        if (skipped.private) skips.push(skipped.private + " private inventory");
        if (skipped.large) skips.push(skipped.large + " over item limit");
        if (skipped.empty) skips.push(skipped.empty + " without matchable items");
        if (skipped.ratelimited) skips.push(skipped.ratelimited + " rate limited by Steam");
        if (skipped.busy) skips.push(skipped.busy + " Steam busy");
        if (skipped.timeout) skips.push(skipped.timeout + " timed out");
        if (skipped.noanswer) skips.push(skipped.noanswer + " no answer");
        if (skipped.failed) skips.push(skipped.failed + " failed");
        if (skips.length) text += " Skipped: " + skips.join(", ") + ".";
        if (lastError) text += " Last error: " + String(lastError).replace(/\s+/g, " ").slice(0, 160);
        setDupesInfo(text, false);
        sortDupeCandidates(dupeState.candidates);
        dupeState.scanning = false;
        scanButton.disabled = false;
        stopButton.disabled = true;
        stopButton.classList.add("hide");
        dupeCacheClean();
        document.getElementById("mb-dupes-results").classList.remove("hide");
        document.getElementById("mb-dupes-summary").textContent = dupeState.candidates.length
          ? dupeState.candidates.length + " possible trade(s). Press Show to see the items and build an offer."
          : "";
        renderDupeList();
      }).catch(function (error) {
        if (seq !== dupeState.seq) return;
        dupeState.scanning = false;
        scanButton.disabled = false;
        stopButton.disabled = true;
        stopButton.classList.add("hide");
        setDupesInfo(error && error.message ? error.message : "The scan failed.", true);
      });
    }


    function sendDupeOffer(event) {
      event.preventDefault();
      var output = document.getElementById("mb-dupes-output");
      var c = dupeState.current;
      if (!c || !c.steamid) return showCommandOutput(output, "Scan first, then choose a match to send an offer.", true);
      var targets = tickedOfferItems("#mb-dupes-need");
      if (!targets.length) return showCommandOutput(output, "Tick at least one item you want to receive.", true);
      var give = tickedOfferItems("#mb-dupes-give");
      if (targets.length > DUPE_OFFER_MAX || give.length > DUPE_OFFER_MAX) {
        return showCommandOutput(output, "A Steam trade offer can hold at most 256 items on each side. Untick items until each side has 256 or fewer.", true);
      }
      var tokenBox = document.getElementById("mb-dupes-token").value.trim();
      var token = c.token || "";
      if (tokenBox) {
        var linked = parseCardPartner(tokenBox);
        if (linked.error || !linked.steamid) return showCommandOutput(output, "That trade link is not valid. Paste the full trade link from the other user.", true);
        if (linked.steamid !== c.steamid) return showCommandOutput(output, "That trade link is for a different Steam account. Check the link.", true);
        token = linked.token || "";
        if (!token) return showCommandOutput(output, "That trade link has no token. Paste the full trade link with the token part.", true);
        c.token = token;
        document.getElementById("mb-dupes-token").value = "";
      }
      var partner = { steamid: c.steamid, token: token, name: c.name || "" };
      var message = document.getElementById("mb-cards-message").value.replace(/\s+/g, " ").trim();
      submitCardOffer(partner, dupeState.me, targets, give, message, output, document.getElementById("mb-dupes-send"));
    }

    /* ---------- wiring ---------- */

    /* Hover or focus on an element with data-tip opens a small text balloon. */
    var tipBox = document.getElementById("swm-tip");
    if (!tipBox) {
      tipBox = document.createElement("div");
      tipBox.id = "swm-tip";
      tipBox.className = "hide";
      tipBox.setAttribute("role", "tooltip");
      document.body.appendChild(tipBox);
    }
    function hideTip() { tipBox.classList.add("hide"); }
    function showTip(target) {
      var text = target && target.getAttribute ? target.getAttribute("data-tip") : "";
      if (!text) { hideTip(); return; }
      tipBox.textContent = text;
      tipBox.classList.remove("hide");
      var rect = target.getBoundingClientRect();
      var box = tipBox.getBoundingClientRect();
      var left = rect.left + rect.width / 2 - box.width / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - box.width - 8));
      var top = rect.top - box.height - 8;
      if (top < 8) top = rect.bottom + 8;
      tipBox.style.left = Math.round(left) + "px";
      tipBox.style.top = Math.round(top) + "px";
    }
    function tipTarget(node) {
      return node && node.closest ? node.closest("[data-tip]") : null;
    }
    document.addEventListener("mouseover", function (event) {
      var target = tipTarget(event.target);
      if (target) showTip(target); else hideTip();
    });
    document.addEventListener("mouseout", function (event) {
      var target = tipTarget(event.target);
      if (!target) return;
      if (tipTarget(event.relatedTarget) !== target) hideTip();
    });
    document.addEventListener("focusin", function (event) {
      var target = tipTarget(event.target);
      if (target) showTip(target);
    });
    document.addEventListener("focusout", hideTip);
    window.addEventListener("scroll", hideTip, true);
    window.addEventListener("resize", hideTip);

    document.getElementById("mb-load-bots").addEventListener("click", loadBots);

    var cardKeyInput = document.getElementById("mb-cards-key");
    /* Move a key saved by an older version out of browser storage on disk. */
    try {
      var oldCardKey = localStorage.getItem(CARD_API_KEY_STORAGE) || "";
      if (oldCardKey) storeCardApiKey(oldCardKey);
    } catch (error) { /* ignored */ }
    cardKeyInput.value = readCardApiKey();
    loadTradeRules();
    var excludeEventsBox = document.getElementById("mb-cards-exclude-events");
    var perfectBox = document.getElementById("mb-cards-perfect");
    excludeEventsBox.checked = tradeRules.excludeEvents;
    perfectBox.checked = tradeRules.perfectMatches;
    excludeEventsBox.addEventListener("change", function () {
      tradeRules.excludeEvents = excludeEventsBox.checked;
      saveTradeRules();
      refreshCardResultsForRules();
      refreshDupeResultsForRules();
    });
    perfectBox.addEventListener("change", function () {
      tradeRules.perfectMatches = perfectBox.checked;
      saveTradeRules();
      refreshDupeResultsForRules();
    });
    document.getElementById("mb-cards-getkey").addEventListener("click", getCardApiKey);
    document.getElementById("mb-cards-form").addEventListener("submit", runTradeScan);
    document.getElementById("mb-dupes-auto").addEventListener("change", function (event) {
      var on = event.target.checked;
      if (!botNames.length) { setDupesInfo("Load ASF bots first.", true); return; }
      callPluginCommand(botNames[0], "mbinvauto " + (on ? "on" : "off")).catch(function (error) {
        setDupesInfo(error && error.message ? error.message : "Could not save the background refresh setting.", true);
      });
    });
    document.getElementById("mb-cards-offer-form").addEventListener("submit", sendCardOffer);
    document.getElementById("mb-cards-give-filter").addEventListener("input", filterCardGive);
    document.getElementById("mb-dupes-stop").addEventListener("click", stopDupeScan);
    document.getElementById("mb-dupes-offer-form").addEventListener("submit", sendDupeOffer);
    document.getElementById("mb-dupes-need").addEventListener("change", updateDupeOfferInfo);
    document.getElementById("mb-dupes-give").addEventListener("change", updateDupeOfferInfo);

    document.querySelectorAll(".mb-tabs [role='tab']").forEach(function (tab) {
      tab.addEventListener("click", function () {
        document.querySelectorAll(".mb-tabs [role='tab']").forEach(function (other) {
          var selected = other === tab;
          other.setAttribute("aria-selected", selected ? "true" : "false");
          var panel = document.getElementById(other.getAttribute("aria-controls"));
          if (panel) panel.classList.toggle("hide", !selected);
        });
        if (tab.id === "mb-tab-watches") markNotificationsSeen();
        if (tab.id === "mb-tab-maxed") refreshMaxedInfo();
        if (tab.id === "mb-tab-boosters") refreshBoosterInfo();
        if (tab.id === "mb-tab-guard") openGuardTab();
        else closeGuardTab();
        syncSettingsButton(tab.id);
      });
    });

    document.getElementById("mb-transfer-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var source = selectedBot("mb-transfer-source");
      var target = selectedBot("mb-transfer-target");
      var gameID = document.getElementById("mb-transfer-game").value.trim();
      var checkedModes = Array.prototype.slice.call(document.querySelectorAll("input[name='mb-mode']:checked")).map(function (box) {
        return box.value;
      });
      var gemsChecked = checkedModes.indexOf("gems") >= 0;
      var modes = checkedModes.filter(function (mode) { return mode !== "gems"; });
      var gemAmount = document.getElementById("mb-transfer-gems").value.trim();
      var force = document.getElementById("mb-transfer-force").checked;
      var output = document.getElementById("mb-transfer-output");
      if (!source || !target) return showCommandOutput(output, "Select both source and destination bots.", true);
      if (source === target) return showCommandOutput(output, "Source and destination bots must be different.", true);
      if (gameID && !/^\d+$/.test(gameID)) return showCommandOutput(output, "Game ID must contain digits only.", true);
      if (gemsChecked && (!/^\d+$/.test(gemAmount) || parseInt(gemAmount, 10) < 1)) return showCommandOutput(output, "Enter the number of gems to send (a whole number of 1 or more).", true);
      if (gemsChecked && parseInt(gemAmount, 10) > 4294967295) return showCommandOutput(output, "The gem amount is too large.", true);
      if (gemsChecked && !modes.length && gameID) return showCommandOutput(output, "Game ID does not apply to gems. Clear it or select another item type.", true);
      if (!modes.length && !gemsChecked) return showCommandOutput(output, "Select at least one item type.", true);
      var command = "mkt " + source + " " + target;
      if (gameID) command += " " + gameID;
      if (modes.length) command += " " + modes.join(",");
      if (gemsChecked) command += " gems:" + gemAmount;
      if (force) command += " --force";
      var types = modes.slice();
      if (gemsChecked) types.push("gems");
      var summary = "Create a trade transfer from " + source + " to " + target +
        "?\n\nTypes: " + types.join(", ") + (gameID ? "\nGame ID: " + gameID : "") +
        (gemsChecked ? "\nGems to send: " + gemAmount + " (exact amount; gem stacks may be split)." : "") +
        (force ? "\nForce mode: destination ownership checks are skipped." : "") +
        "\n\nASF may send one or more Steam trade offers.";
      if (!window.confirm(summary)) return;
      executePluginCommand(source, command, output, event.submitter);
    });

    document.getElementById("mb-maxed-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var source = selectedBot("mb-maxed-source");
      var target = selectedBot("mb-maxed-target");
      var output = document.getElementById("mb-maxed-output");
      if (!source || !target) return showCommandOutput(output, "Select both source and destination bots.", true);
      if (source === target) return showCommandOutput(output, "Source and destination bots must be different.", true);
      var ignoreEvents = document.getElementById("mb-maxed-ignore-events");
      var eventsFlag = ignoreEvents && !ignoreEvents.checked ? " --include-events" : " --ignore-events";
      var eventsNote = ignoreEvents && ignoreEvents.checked ? "\n\nEvent cards from sales and awards are ignored." : "\n\nEvent cards are included.";
      if (!window.confirm("Send non-foil cards from level 5 badges from " + source + " to " + target + "?" + eventsNote + "\n\nThis creates a Steam trade offer.")) return;
      var surplus = document.getElementById("mb-maxed-surplus");
      surplus.classList.add("hide");
      executePluginCommand(source, "maxedtransfer " + source + " " + target + eventsFlag, output, event.submitter).then(function (result) {
        var count = document.getElementById("mb-maxed-count");
        var sent = result && /Sent\s+(\d+)\s+card\(s\)/i.exec(result);
        if (count && sent) count.textContent = sent[1] + (sent[1] === "1" ? " card" : " cards");
        var match = result && /Surplus:\s*(\d+)\s+card\(s\)\s+remain from maxed badges/i.exec(result);
        if (match) {
          surplus.textContent = "Surplus: " + match[1] + " card(s) remain from maxed badges. Run maxed transfer again to send them.";
          surplus.classList.remove("hide");
        }
        refreshMaxedInfo();
      });
    });

    document.getElementById("mb-maxed-source").addEventListener("change", refreshMaxedInfo);
    document.getElementById("mb-maxed-ignore-events").addEventListener("change", refreshMaxedInfo);

    document.getElementById("mb-boost-form").addEventListener("submit", function (event) {
      event.preventDefault();
      refreshBoosterInfo();
    });
    document.getElementById("mb-boost-bot").addEventListener("change", refreshBoosterInfo);
    document.getElementById("mb-boost-filter").addEventListener("input", renderBoosterList);
    document.getElementById("mb-boost-list").addEventListener("click", function (event) {
      var addButton = event.target && event.target.closest ? event.target.closest("button[data-boost-auto-add]") : null;
      if (addButton) {
        if (addButton.disabled) return;
        var addSource = boosterState.bot || selectedBot("mb-boost-bot");
        if (!addSource) return;
        runBoosterAction("mktboosterautoadd " + addSource + " " + addButton.getAttribute("data-boost-auto-add"), addButton);
        return;
      }
      var button = event.target && event.target.closest ? event.target.closest("button[data-boost-craft]") : null;
      if (!button || button.disabled) return;
      var row = button.closest(".mb-boost-row");
      var input = row ? row.querySelector("input") : null;
      var count = parseInt(input ? input.value : "1", 10);
      var source = boosterState.bot || selectedBot("mb-boost-bot");
      if (!source) return;
      if (!/^\d+$/.test(String(count)) || count < 1 || count > 100) {
        showCommandOutput(document.getElementById("mb-boost-output"), "Count must be a whole number from 1 to 100.", true);
        return;
      }
      var appID = button.getAttribute("data-boost-craft");
      var name = button.getAttribute("data-boost-name") || ("App " + appID);
      var price = Number(button.getAttribute("data-boost-price")) || 0;
      var shareBox = document.getElementById("mb-boost-share-gems");
      var shareNote = shareBox && shareBox.checked ? "\n\nIf gems are low, the missing amount for one pack will be shared from another bot." : "";
      if (!window.confirm("Craft " + count + " booster pack(s) for " + name + " (app " + appID + ") on " + source + "?\n\nCost: " + formatGemCount(price * count) + " gems." + shareNote)) return;
      runBoosterAction("mktbooster " + source + " " + appID + " " + count, button);
    });
    document.getElementById("mb-boost-auto-on").addEventListener("change", function () {
      var source = boosterState.bot || selectedBot("mb-boost-bot");
      if (!source) return;
      var enabled = this.checked;
      if (enabled && !window.confirm("Craft selected booster packs on " + source + " automatically when gems are enough?\n\nThe plugin checks the queue every 5 minutes and crafts one craftable pack per selected game each time.")) {
        this.checked = false;
        return;
      }
      runBoosterAction("mktboosterauto " + source + " " + (enabled ? "on" : "off"), null);
    });
    document.getElementById("mb-boost-share-gems").addEventListener("change", function () {
      var source = boosterState.bot || selectedBot("mb-boost-bot");
      if (!source) return;
      var enabled = this.checked;
      if (enabled && !window.confirm("Allow gem sharing for booster crafts on " + source + "?\n\nWhen gems are low, only the missing amount for one pack is shared from another bot.")) {
        this.checked = false;
        return;
      }
      runBoosterAction("mktboostershare " + source + " " + (enabled ? "on" : "off"), null);
    });
    document.getElementById("mb-boost-auto-list").addEventListener("click", function (event) {
      var button = event.target && event.target.closest ? event.target.closest("button[data-boost-auto-remove]") : null;
      if (!button) return;
      var source = boosterState.bot || selectedBot("mb-boost-bot");
      if (!source) return;
      var appID = button.getAttribute("data-boost-auto-remove");
      var name = button.getAttribute("data-boost-name") || ("App " + appID);
      if (!window.confirm("Remove " + name + " (app " + appID + ") from the auto-craft queue for " + source + "?")) return;
      runBoosterAction("mktboosterautoremove " + source + " " + appID, button);
    });

    var watchType = document.getElementById("mb-watch-type");
    var keywordFields = document.getElementById("mb-watch-keyword-fields");
    var repeatFields = document.getElementById("mb-watch-repeat-fields");
    function setWatchType() {
      var recurring = watchType.value === "repeat";
      keywordFields.classList.toggle("hide", recurring);
      repeatFields.classList.toggle("hide", !recurring);
      document.getElementById("mb-watch-minutes").required = !recurring;
      document.getElementById("mb-watch-keywords").required = !recurring;
      document.getElementById("mb-watch-interval").required = recurring;
      document.getElementById("mb-watch-timeout").required = recurring;
      document.getElementById("mb-watch-pattern").required = recurring;
      document.getElementById("mb-watch-threshold").required = recurring;
    }
    watchType.addEventListener("change", setWatchType);
    setWatchType();

    var watchNotifyTarget = document.getElementById("mb-watch-notify-target");
    var watchNotifyField = document.getElementById("mb-watch-notify-id-field");
    var watchNotifyInput = document.getElementById("mb-watch-notify-id");
    function setWatchNotifyTarget() {
      var steam = watchNotifyTarget.value === "steamid";
      watchNotifyField.classList.toggle("hide", !steam);
      watchNotifyInput.required = steam;
    }
    watchNotifyTarget.addEventListener("change", setWatchNotifyTarget);
    setWatchNotifyTarget();

    /* The watch ID box sits inside the create form, so Enter in it must not create a watch. */
    document.getElementById("mb-watch-cancel-id").addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("mb-watch-cancel").click();
      }
    });

    /* Remove control characters and make one line from typed command text. */
    function cleanBoxText(text) {
      return String(text || "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
    }

    function clearBoxValue(id) {
      var box = document.getElementById(id);
      if (box) box.value = "";
    }

    document.getElementById("mb-watch-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var bot = selectedBot("mb-watch-bot");
      var recipient = document.getElementById("mb-watch-recipient").value.trim();
      /* ASF commands cannot contain line breaks, so a multi-line message becomes one line. */
      var message = cleanBoxText(document.getElementById("mb-watch-message").value);
      var output = document.getElementById("mb-watches-output");
      if (!bot) return showCommandOutput(output, "Load bots and choose a sending bot.", true);
      if (!/^\d{17}$/.test(recipient)) {
        return showCommandOutput(output, "Recipient must be a 17-digit SteamID64 value.", true);
      }
      if (!message) return showCommandOutput(output, "Enter a message to send.", true);
      /* --notify changes where matches are sent. Only the Notification target list may set it. */
      if (/(?:^|\s)--notify(?:\s|$)/i.test(message)) {
        return showCommandOutput(output, "The message cannot contain --notify. Use the Notification target list to choose where matches go.", true);
      }
      var notifySteamID = watchNotifyTarget.value === "steamid" ? watchNotifyInput.value.trim() : "";
      if (watchNotifyTarget.value === "steamid" && !/^[0-9]{17}$/.test(notifySteamID)) {
        return showCommandOutput(output, "Notify SteamID64 must be a 17-digit value.", true);
      }
      var notifyFlag = notifySteamID ? " --notify " + notifySteamID : "";
      var targetNote = notifySteamID ? "Matches will be sent as a Steam message to " + notifySteamID + "." : "Matches will appear on the Monkey Business button.";
      var command;
      if (watchType.value === "repeat") {
        var pattern = cleanBoxText(document.getElementById("mb-watch-pattern").value);
        var interval = document.getElementById("mb-watch-interval").value;
        var timeout = document.getElementById("mb-watch-timeout").value;
        var comparison = document.getElementById("mb-watch-comparison").value;
        var threshold = document.getElementById("mb-watch-threshold").value;
        if (/\s/.test(pattern) || !pattern || !/^\d+$/.test(interval) || !/^\d+$/.test(timeout) ||
            !/^-?\d+(?:\.\d+)?$/.test(threshold)) {
          return showCommandOutput(output, "Use a no-space regex pattern, valid minute values, and a numeric threshold.", true);
        }
        if (Number(timeout) > Number(interval)) return showCommandOutput(output, "Reply timeout cannot exceed the interval.", true);
        command = "monkeywatchrepeat " + bot + " " + recipient + " " + interval + " " +
          timeout + " " + pattern + " " + comparison + " " + threshold + " " + message + notifyFlag;
        if (!window.confirm("Create a recurring message watch for " + recipient + " using bot " + bot + "?\n\n" + targetNote + "\n\nThe message will be sent immediately and then at the chosen interval.")) return;
      } else {
        var minutes = document.getElementById("mb-watch-minutes").value;
        var keywords = cleanBoxText(document.getElementById("mb-watch-keywords").value);
        if (!/^\d+$/.test(minutes) || Number(minutes) < 1 || Number(minutes) > 525600 || !keywords || /\s/.test(keywords) ||
            keywords.split(",").some(function (word) { return !word.trim(); })) {
          return showCommandOutput(output, "Enter a timeout from 1 to 525600 minutes and comma-separated keywords without spaces.", true);
        }
        command = "monkeywatch " + bot + " " + recipient + " " + minutes + " " + keywords + " " + message + notifyFlag;
        if (!window.confirm("Send this message to " + recipient + " using bot " + bot + " and watch replies for " + minutes + " minute(s)?\n\n" + targetNote)) return;
      }
      executePluginCommand(bot, command, output, event.submitter).then(function (result) {
        /* Clear the typed text after a watch is created, so it does not stay in the boxes. */
        if (result && /(?:Message sent\. Watch |Recurring watch [0-9a-f-]+ created\.)/i.test(String(result))) {
          clearBoxValue("mb-watch-message");
          clearBoxValue("mb-watch-keywords");
          clearBoxValue("mb-watch-pattern");
          clearBoxValue("mb-watch-cancel-id");
        }
      });
    });

    document.getElementById("mb-watch-list").addEventListener("click", function (event) {
      executePluginCommand(botNames[0], "monkeywatchlist", document.getElementById("mb-watches-output"), event.currentTarget);
    });
    document.getElementById("mb-watch-cancel").addEventListener("click", function (event) {
      var id = document.getElementById("mb-watch-cancel-id").value.trim();
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
        return showCommandOutput(document.getElementById("mb-watches-output"), "Enter a valid watch ID.", true);
      }
      if (!window.confirm("Cancel message watch " + id + "?")) return;
      executePluginCommand(botNames[0], "monkeywatchcancel " + id, document.getElementById("mb-watches-output"), event.currentTarget);
    });

    /* The alias-name box sits inside the create form, so Enter in it must not create an alias. */
    document.getElementById("mb-alias-remove-name").addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("mb-alias-remove").click();
      }
    });

    document.getElementById("mb-alias-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("mb-alias-name").value.trim();
      var commandName = cleanBoxText(document.getElementById("mb-alias-command").value);
      var args = cleanBoxText(document.getElementById("mb-alias-args").value);
      var output = document.getElementById("mb-aliases-output");
      if (!/^[A-Za-z0-9_]+$/.test(name) || !/^[A-Za-z0-9_&%^@]+$/.test(commandName)) {
        return showCommandOutput(output, "Use a valid alias name and one command name without spaces.", true);
      }
      if (args.length > 500) return showCommandOutput(output, "Default arguments are too long. Use 500 characters at most.", true);
      executePluginCommand(botNames[0], "mktaliasadd " + name + " " + commandName + (args ? " " + args : ""), output, event.submitter).then(function (result) {
        /* Clear the typed text after an alias is created, so it does not stay in the boxes. */
        if (result && /Alias '[^']*' created\./i.test(String(result))) {
          clearBoxValue("mb-alias-name");
          clearBoxValue("mb-alias-command");
          clearBoxValue("mb-alias-args");
          clearBoxValue("mb-alias-remove-name");
        }
      });
    });
    document.getElementById("mb-alias-list").addEventListener("click", function (event) {
      executePluginCommand(botNames[0], "mktaliaslist", document.getElementById("mb-aliases-output"), event.currentTarget);
    });
    document.getElementById("mb-alias-remove").addEventListener("click", function (event) {
      var name = document.getElementById("mb-alias-remove-name").value.trim();
      var output = document.getElementById("mb-aliases-output");
      if (!/^[A-Za-z0-9_]+$/.test(name)) return showCommandOutput(output, "Enter a valid alias name.", true);
      if (!window.confirm("Remove alias '" + name + "'?")) return;
      executePluginCommand(botNames[0], "mktaliasremove " + name, output, event.currentTarget).then(function (result) {
        if (result && /Alias '[^']*' removed\./i.test(String(result))) clearBoxValue("mb-alias-remove-name");
      });
    });
    document.getElementById("mb-alias-run-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("mb-alias-run-name").value.trim();
      var args = cleanBoxText(document.getElementById("mb-alias-run-args").value);
      var output = document.getElementById("mb-aliases-output");
      if (!/^[A-Za-z0-9_]+$/.test(name)) {
        return showCommandOutput(output, "Enter a valid alias name.", true);
      }
      if (args.length > 500) return showCommandOutput(output, "Additional arguments are too long. Use 500 characters at most.", true);
      executePluginCommand(botNames[0], name + (args ? " " + args : ""), output, event.submitter).then(function (result) {
        /* Clear the arguments after a run, unless the command reported an error. */
        if (result && !/usage:|failed|error|denied|not found|invalid|must|cannot|unsupported|unknown command/i.test(String(result))) {
          clearBoxValue("mb-alias-run-args");
        }
      });
    });

    el.settingsBtn.addEventListener("click", function () {
      if (el.settingsBtn.getAttribute("aria-disabled") === "true") return;
      if (document.getElementById("mb-tab-trades").getAttribute("aria-selected") === "true") {
        toggleTradesSettings();
        return;
      }
      toggleSettings();
    });
    el.settingsDone.addEventListener("click", function () { toggleSettings(false); });
    el.tradesSettingsDone.addEventListener("click", function () {
      /* Save the Card trades Settings card values when it closes. */
      saveTradesSettings();
      saveTradeRules();
      if (cardKeyInput.value.trim()) storeCardApiKey(cardKeyInput.value.trim());
      toggleTradesSettings(false);
    });

    [el.setCards, el.setBackgrounds, el.setEmoticons].forEach(function (box) {
      box.addEventListener("change", function () {
        settings.cards = el.setCards.checked;
        settings.backgrounds = el.setBackgrounds.checked;
        settings.emoticons = el.setEmoticons.checked;
        if (!settings.cards && !settings.backgrounds && !settings.emoticons) {
          box.checked = true;
          settings[box.id.replace("swm-set-", "")] = true;
          showStatus("Keep at least one type on.");
        }
        applySettings();
      });
    });

    el.setUntradable.addEventListener("change", function () {
      settings.showUntradable = el.setUntradable.checked;
      applySettings();
    });

    el.setWhitelistFirst.addEventListener("change", function () {
      settings.whitelistFirst = el.setWhitelistFirst.checked;
      if (settings.whitelistFirst) settings.whitelistLast = false;
      applySettings();
    });

    el.setWhitelistLast.addEventListener("change", function () {
      settings.whitelistLast = el.setWhitelistLast.checked;
      if (settings.whitelistLast) settings.whitelistFirst = false;
      applySettings();
    });

    el.setShowInventory.addEventListener("change", function () {
      settings.showInventory = el.setShowInventory.checked;
      applySettings();
    });

    el.setOrder.addEventListener("change", function () {
      if (!GROUP_ORDER[el.setOrder.value]) return;
      settings.order = el.setOrder.value;
      applySettings();
    });

    el.setPage.addEventListener("change", function () {
      var size = Number(el.setPage.value);
      if (!(size >= 12 && size <= 200)) size = DEFAULT_SETTINGS.pageSize;
      settings.pageSize = Math.round(size);
      el.setPage.value = String(settings.pageSize);
      applySettings();
    });

    el.signOut.addEventListener("click", function (event) {
      event.preventDefault();
      signOutHere();
    });

    el.loadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      loadMyInventory();
    });

    el.connect.addEventListener("click", connectFile);

    el.download.addEventListener("click", function () {
      var blob = new Blob([buildJson()], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "item-whitelist.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showStatus("Downloaded item-whitelist.json with " + itemLabel(entries.length) + ".");
    });

    el.loadBtn.addEventListener("click", function () {
      el.loadFile.click();
    });

    el.loadFile.addEventListener("change", function () {
      var file = el.loadFile.files && el.loadFile.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        hideError(el.fileError);
        var result = parseWhitelist(String(reader.result));
        if (result.error) {
          showError(el.fileError, result.error);
        } else {
          entries = result.entries;
          tickedKeys = {};
          removeKeys = {};
          save();
          render();
          showStatus("Loaded " + itemLabel(entries.length) + " from " + file.name + ".");
          if (loaded.length) {
            focusWhitelisted();
            picker.wrap.scrollIntoView({ block: "start" });
          }
        }
        el.loadFile.value = "";
      };
      reader.readAsText(file);
    });

    el.backupDownload.addEventListener("click", function () {
      var blob = new Blob([buildBackupJson()], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "monkey-business-backup.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showStatus("Downloaded monkey-business-backup.json with " + itemLabel(entries.length) + " and all settings.");
    });

    el.backupLoad.addEventListener("click", function () {
      el.backupFile.click();
    });

    el.backupFile.addEventListener("change", function () {
      var file = el.backupFile.files && el.backupFile.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        hideError(el.fileError);
        var result = parseBackup(String(reader.result));
        if (result.error) {
          showError(el.fileError, result.error);
        } else {
          entries = result.entries;
          tickedKeys = {};
          removeKeys = {};
          save();
          if (result.settings && typeof result.settings === "object") {
            applySettingsData(result.settings);
            saveSettings();
            fillSettingsBoxes();
          }
          if (result.trades && typeof result.trades === "object") {
            if (result.trades.rules) applyTradeRulesData(result.trades.rules);
            if (result.trades.settings) applyTradesSettingsData(result.trades.settings);
          }
          if (result.appNames && typeof result.appNames === "object") {
            Object.keys(result.appNames).forEach(function (id) {
              if (/^\d+$/.test(id) && typeof result.appNames[id] === "string" && result.appNames[id]) {
                appNames[id] = result.appNames[id];
              }
            });
            saveNames();
          }
          /* Save the same data to panel-data.json in the ASF plugin folder. */
          schedulePanelSave();
          render();
          if (loaded.length) focusWhitelisted();
          showStatus("Loaded " + itemLabel(entries.length) + " and all settings from " + file.name + ".");
        }
        el.backupFile.value = "";
      };
      reader.readAsText(file);
    });

    el.copy.addEventListener("click", function () {
      var text = buildJson();
      function done() { showStatus("JSON copied to the clipboard."); }
      function fallback() {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); }
        catch (error) { showError(el.fileError, "Copy failed. Use Download instead."); }
        area.remove();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });

    el.clear.addEventListener("click", function () {
      if (!entries.length) return showStatus("The whitelist is already empty.");
      if (!window.confirm("Remove all " + entries.length + " items from the whitelist?")) return;
      entries = [];
      removeKeys = {};
      tickedKeys = {};
      save();
      render();
      showStatus("Whitelist cleared.");
    });

    picker.type.addEventListener("change", function () { page = 1; renderPicker(); });
    picker.listed.addEventListener("change", function () {
      listedOnly = picker.listed.checked;
      page = 1;
      renderPicker();
    });
    picker.sort.addEventListener("change", function () {
      page = 1;
      sortItems(loaded);
      renderPicker();
    });

    picker.all.addEventListener("click", function () {
      shownItems.forEach(function (item) {
        if (!inWhitelist(item)) tickedKeys[itemKey(item)] = true;
      });
      renderPicker();
      showStatus("Ticked " + itemLabel(shownItems.length) + ".");
    });

    picker.none.addEventListener("click", function () {
      tickedKeys = {};
      removeKeys = {};
      renderPicker();
    });

    picker.add.addEventListener("click", function () {
      var added = 0;
      var removed = 0;
      var keep = [];
      entries.forEach(function (entry) {
        if (removeKeys[entryKey(entry)]) {
          delete icons[entryKey(entry)];
          removed++;
          return;
        }
        keep.push(entry);
      });
      entries = keep;
      loaded.forEach(function (item) {
        var key = itemKey(item);
        if (!tickedKeys[key]) return;
        if (inWhitelist(item)) return;
        if (addEntry({ RealAppID: item.RealAppID || item.AppID, Type: item.Type, ClassID: item.ClassID, Name: item.Name })) {
          added++;
          if (item.Icon) icons[key] = item.Icon;
        }
      });
      tickedKeys = {};
      removeKeys = {};
      save();
      /* An empty whitelist would leave an empty list behind the filter. */
      if (!entries.length && listedOnly) {
        listedOnly = false;
        picker.listed.checked = false;
      }
      render();
      var parts = [];
      if (added) parts.push("added " + itemLabel(added));
      if (removed) parts.push("removed " + itemLabel(removed));
      showStatus(parts.length ? "Whitelist " + parts.join(", ") + "." : "Nothing changed.");
    });

    loadSettings();
    loadSignedOut();
    fillSettingsBoxes();
    el.settingsBtn.setAttribute("aria-expanded", "false");
    restore();
    render();

    el.avatar.style.visibility = "hidden";

    initFile();

    /* Keep the last link and account, so one press loads the items again. */
    var lastLink = savedLink();
    if (lastLink) el.invUrl.value = lastLink;
    var lastAccount = signedOutHere ? null : savedAccount();
    if (lastAccount) showAccount(lastAccount);
    else showSignedOut();
    if (signedOutHere) {
      el.loadNote.textContent = "Signed out of this tool. Your Steam sign-in in this browser did not change.";
      el.loadNote.classList.remove("hide");
    }
    updateNotificationButton();
    loadBots();
    window.setInterval(pollWatchNotifications, 15000);
  }

  /* ---------- start ---------- */

  syncLauncher();
  window.addEventListener("popstate", syncLauncher);
  setInterval(syncLauncher, 700);
  if (location.hash === "#swm-panel") openPanel();
})();
