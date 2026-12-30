# Changelog

Format based on [Keep a Changelog](https://keepachangelog.com/).

Versions 1.0.0 to 2.0.0 were private development versions and were never published. Their entries were reconstructed by comparing the archived copies of each version; dates are the date of the most recent file in each copy.

## [3.4.2] - 2026-12-30

### Fixed
- The panel, the cards and the final message of the logo check now have the same spacing and the same buttons as the confirmation dialog: 18 px between title and text, 25 px between text and buttons, the same padding, and buttons of the same size (the Close button was too large). The count circle and the warning triangle are redrawn: the number is centred in the circle and the exclamation mark is centred in the triangle (its dot was not visible).

### Added
- Info button at the end of the red notices (saving problems and paused automatic update), same look as the info button of the dashboard and without the cyan hover. It opens, inside the notice and under the text, the detail of the problem (for example "HTTP 409 · refused_empty_state") and what to check. The notice text and the detail follow the language when it is changed.
- Chatbot: new answer about the logo check and a sentence in the notices answer (one notice at a time, in order of priority, the small x closes it).

### Changed
- Shorter, generic texts for the notices, which now only say what happens: the changes could not be saved and will not be available in other browsers; changes rejected because the server did not accept the save; automatic updates paused because the changes of other browsers are not synchronised. The specifics moved into the detail.
- The version shown in the credits is now 3.4.2.

## [3.4.1] - 2026-12-30

### Fixed
- The panel, the cards and the final message of the logo check used a different font from the other dialogs (the root page did not load the fonts that the pages load for their own dialogs). The root page now loads Orbitron and Oxanium from the same address as the pages, and the panel, the cards, the buttons and the messages use the same fonts, sizes and colours as the other dialogs.

### Changed
- When all the logos have been fixed, the final message is only "The errors have been resolved." with the Close button (title and second sentence removed).
- `provenance/VERIFY.md` now states that the evidence files are produced only for versions published as a GitHub Release; intermediate versions have a signed commit and a signed tag only.
- The version shown in the credits is now 3.4.1.

## [3.4.0] - 2026-12-30

### Added
- Automatic check of the service logos. When a logo does not load (wrong or changed address, unreachable site, empty or invalid address) the dashboard shows, once after loading, a panel in the centre of the screen with the names of the services and the page of each one; the background is dimmed like in the other dialogs. "Fix later" closes it and leaves a small notice at the bottom left; "Edit" opens one card per service, with a preview of the new logo, SAVE (saves the logo address and moves to the next card) and an x that discards the change for that service. A service whose logo is still not fixed stays reported. The check only watches the images the pages already load (no extra request) and cannot tell that a logo loads but is a different picture.
- New files: `shared/logo-check.js` (page side), `shared/notices.js` (notices, panel and cards on the root page).

### Changed
- Only one notice is shown at a time, at the bottom left, from the most to the least important: the red notices about saving and synchronisation first, then the orange notice about the logos. The small x inside the notice closes it and shows the next one. A closed notice comes back if the problem changes or when the page is reloaded, and disappears by itself when the problem is solved. The red notice is now drawn by the root page (it was drawn inside each page); a page opened on its own still draws it itself.
- The version shown in the credits is now 3.4.0.

## [3.3.3] - 2026-12-26

### Fixed
- The hover glow of the service cards was cut in a straight line above the first and below the last card of each list, and its space at the sides made the list wider than in 3.2.0. The glow is now drawn by one layer outside the list, so it is never cut, also when a card is partly hidden by the edge of the list; the lists are again exactly as in 3.2.0 (same size, same scrolling, no slice of other cards).

### Changed
- The hover glow is smaller (8 px) so that it does not reach the neighbouring cards; it is the same on both pages.
- The version shown in the credits is now 3.3.3.

## [3.3.2] - 2026-12-25

### Fixed
- In Chrome, with several tabs open, the services of the later tabs did not load (only the background was shown) until the server was restarted. Every page kept its own connection to the server and Chrome allows 6 connections per address. The browser now keeps one connection shared by all its tabs and pages (`GET /api/events`, both pages in one stream; `/api/events/page1` and `/page2` still work).
- A slice of the next service card was visible under the list. The free space that 3.3.1 added above and below the list for the hover glow was taller than the gap between cards. The list is again exactly as in 3.2.0 vertically (same height, same scrolling, no slice of other cards); only the free space at the sides (20 px, same on both pages) is kept so that the glow is no longer cut into a rectangle at the sides. At the top and bottom edge of a list the glow is cut as in 3.2.0.

### Changed
- On Page 2 the hover glow of the Services, E-Commerce and Streaming cards is now the same as on Page 1 (white, 16 px); the colour of the card border on hover is unchanged.
- A hidden tab no longer closes its update channel; it still applies a newer version only when it is shown again.
- The version shown in the credits is now 3.3.2.

## [3.3.1] - 2026-12-25

### Fixed
- After confirming or cancelling an edit, a browser that was waiting for newer data from another browser could stay on the old data (or on the "modified elsewhere" notice) until the next interaction. The waiting update is now retried as soon as the saving ends.
- When two browsers changed different places, the later one to save was refused and kept the old data. The changes are now merged automatically and the page reloads with the merged state; if both changed the same place the last one saved wins and the other value is kept in the browser under `<page>_conflictBackup`.
- The glow of a service card on hover was cut into a rectangle by the scrolling list box (sides, top and bottom). The list now has free space around it for the glow; cards, titles and scroll bars stay where they were.

### Changed
- Wording of the notice shown while an update waits for edit mode to close.
- The version shown in the credits is now 3.3.1.

## [3.3.0] - 2026-12-25

### Added
- Browsers (or tabs) using the local server now update each other by themselves: when one saves a newer version, the others load it within a moment. The server announces the change on one idle connection per visible page (server-sent events, `GET /api/events/page1` and `/page2`, same-origin only, at most 16 at a time, only the revision number is sent), so there are no timers and no periodic requests.

### Changed
- The update waits while you are editing or typing. Notices about the automatic update state the reason and the remedy: update waiting because of an edit, local server not responding, updated data not readable, browser storage full, too many updates in a short time.
- README files and the assistant's answers describe the automatic update.
- The version shown in the credits is now 3.3.0.

## [3.2.0] - 2026-12-20

### Added
- ASTREON assistant (`chatbot/`): round button on both pages with a chat that finds services by name (partial names, letters, typing slips), highlights them on the dashboard, explains how to use the dashboard and, after confirmation, changes page or switches "Nerd Stats" and the assistant itself on or off. It makes no network requests and keeps in the browser only the position of its button and the on/off choice.
- "CHATBOT" switch under Settings > Options on both pages.
- The chat panel can be moved by dragging its header and resized by dragging the grip line (down to a bar-only strip); the layout is not saved.
- The local server (`system-monitor/stats_server.py`) also serves the `chatbot/` folder.
- Assistant picture (`chatbot/astreon.png`) listed in `THIRD_PARTY.md`; non-affiliation note on the assistant's name in the README files.

### Changed
- README files describe the assistant and state that the Google requests reveal the IP address.
- The version shown in the credits is now 3.2.0.

### Security
- URLs and icons with leading spaces, control characters or tabs/line breaks inside the scheme (for example `" javascript:..."`) are now recognised as having a scheme and refused by the import and by the service form, as the browser does when it reads the link.

## [3.1.1] - 2026-11-29

### Added
- Browser tab icon (`shared/favicon.svg`), declared in `index.html`, `Page_1/index.html` and `Page_2/index.html`.

### Changed
- The version shown in the credits is now 3.1.1.

## [3.1.0] - 2026-11-07

### Added
- Optional data files: when the dashboard is opened from the local server (`http://127.0.0.1:8765/`), its state is read from, and rewritten to, one file per page on the PC (with older copies), so it no longer depends on the browser's site data. A notice appears if the server cannot be reached.
- Protection against overwriting newer data: every write carries the revision it was based on and the server answers `409` if the file has changed since (a notice asks to reload the page). A browser with no synchronisation history, for example with its site data cleared, writes nothing until it has read the file; its previous content is kept under the `*_unsyncedBackup` key.
- The server exits with a message if port 8765 is already in use, binds the port exclusively and refuses a data folder inside the dashboard folder.
- `system-monitor/stats_server.py` now also serves the dashboard (only `index.html`, `Page_1/`, `Page_2/`, `i18n/`, `shared/`, `transition/`) and the data API, with strict same-origin, `Host` and header checks and atomic writes.
- `system-monitor/config.example.json` to choose the data folder.

### Changed
- The Nerd Stats address follows the address the dashboard was opened from only when that is the local server (port 8765); with any other server (for example Live Server) it stays `http://127.0.0.1:8765/stats`.
- Backups are named with milliseconds, are always taken before a write that shrinks the data a lot, and a backup failure no longer blocks a save.
- No retry timers run in background tabs: retries resume when the tab is visible again or the network returns; permanent refusals (invalid or too large data) are not retried.
- Invalid values (NaN, lone surrogate characters) in a save no longer break the request.
- The version shown in the credits is now 3.1.0.

## [3.0.1] - 2026-10-26

### Added
- README (English and Italian): how to report a security vulnerability privately, using the repository's private vulnerability reporting.

### Changed
- Long service names wrap on at most two lines with an ellipsis in normal use as well (previously only in edit mode).
- The version shown in the credits is now 3.0.1.

### Fixed
- The line shown before restoring the previous save, and the message shown after restoring it, reported the number of visibility entries instead of the number of services in the save.

## [3.0.0] - 2026-10-23 - Initial public release

### Added
- Export per page (one JSON file) and import with two modes, MERGE or REPLACE ALL. Before every import the previous state is saved internally and can be restored from the import panel (RESTORE PREVIOUS SAVE).
- Edits to services (name, URL, icon) and the list of deleted services are stored in IndexedDB together with the rest of the state, with a schema marker and internal copies made when the services defined in the code change.
- Deleted services are remembered, including services added by the user; creating a service with a deleted name restores it.
- Validation of names, URLs and icons on add, edit and import; the same checks run again before rendering.
- Origin and Host checks on the statistics server; Content Security Policy and no-referrer in the three HTML files.
- Documentation: README (English and Italian), THIRD_PARTY, CHANGELOG, license text and the font license (OFL).

### Changed (relative to 2.x)
- User data moved from browser localStorage to IndexedDB.
- Services defined in the code are now placeholders; the real service list lives in the browser and in export files.
- Placeholder service names follow the interface language (English when the browser language is not available). The identifiers of the Page 2 placeholders are now `Service N`.
- The delete confirmation names the service to be deleted.
- In edit mode, long service names wrap on at most two lines with an ellipsis and no longer overlap the card buttons.
- Sizes of the settings menu labels adjusted; the navigation bar is hidden behind the credits, lock and delete confirmation dialogs.
- Unused functions and style rules removed.
- Author credit in file headers and in the license notice reduced to the author name "SOX".

### Fixed
- Scrollbars inactive on first load in full screen.
- Page 1 full-screen height aligned with Page 2.

## [2.0.0] - 2026-10-14

Development from the first two-page snapshot (2026-09-24) to this version.

### Added
- Second page (Page 2) with its own services and sections.
- Main page that shows the two pages as frames, with a navigation bar to switch between them and an animated page-change transition (first a video, later an animated particle effect over an image).
- Add-service dialog (name, URL, icon, section) with an information button.
- Edit-service dialog (name, URL, icon) and a delete confirmation.
- Remembered list of deleted services.
- Full-screen detection with its own list heights, and per-section card border and scrollbar colors.
- Italian / English interface with a language selector in the settings menu.
- Optional "Nerd Stats" panel (CPU, RAM, GPU, disk) with a local server and Windows install / uninstall scripts.
- Removal of orphaned data on start-up, with an internal backup.
- PolyForm Noncommercial 1.0.0 license, `.gitignore`, `.gitattributes` and a bundled font on Page 2.

### Changed
- Folders renamed to `Page_1` and `Page_2`; background images replaced.
- Code comments and section headers translated into English.

## [1.2.0] - 2026-09-19

### Added
- Five more default shortcuts.

### Changed
- State (visibility and order) moved from localStorage to IndexedDB (database `ServiceWebpageDB`); values from the previous version are read when IndexedDB is empty.

## [1.1.0] - 2026-09-18

### Added
- The settings button is split into three click zones (gear, EDIT, CREDITS) with separators.
- Configuration kept separately for each page, with migration of the previous configuration.
- Automatic scrolling of the list while dragging a card near its edge.

### Changed
- CANCEL in edit mode restores the state read from the page itself, even when no configuration has been saved yet.
- Author credit in the file header written as "SOX".

## [1.0.0] - 2026-09-17

Initial private version.

- Single page with 25 default shortcuts in three sections (Gaming, Utility, Social).
- Edit mode with show / hide of cards and drag-and-drop reordering; confirmation before leaving edit mode.
- Visibility and order saved in localStorage.
- Credits window, custom scrollbars and responsive layout.
