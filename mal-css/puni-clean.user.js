// ==UserScript==
// @name         Wojtek MyAnimeList admin
// @namespace    https://github.com/yisonPylkita/mal-css
// @version      2.4.8
// @description  Search and add anime from your list or MAL, with collection filters and status counts.
// @match        https://myanimelist.net/animelist/*
// @match        https://yisonpylkita.github.io/*
// @match        https://yisonpylkita.github.io/mal-css/*
// @run-at       document-end
// @grant        none
// @homepageURL  https://yisonpylkita.github.io/mal-css/
// @supportURL   https://github.com/yisonPylkita/mal-css
// @updateURL    https://raw.githubusercontent.com/yisonPylkita/yisonPylkita.github.io/main/mal-css/puni-clean.user.js
// @downloadURL  https://raw.githubusercontent.com/yisonPylkita/yisonPylkita.github.io/main/mal-css/puni-clean.user.js
// ==/UserScript==

(() => {
  const OWNER_CSS = ":root {\n  --paper: #f1e4c8;\n  --card: #fff9ea;\n  --ink: #221f1a;\n  --muted: #766c5c;\n  --dim: #a39782;\n  --accent: #d9543b;\n  --teal: #2e7865;\n  --watch: #7cc6a4;\n  --done: #8fc4d8;\n  --hold: #e5c06d;\n  --drop: #ec9a86;\n  --plan: #b9ad99;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml {\n  background: var(--paper);\n}\n\nbody {\n  min-height: 100vh;\n  margin: 0;\n  padding: 0;\n  background-color: var(--paper) !important;\n  background-image: radial-gradient(rgba(34, 31, 26, 0.085) 1px, transparent 1px) !important;\n  background-size: 16px 16px !important;\n  color: var(--ink) !important;\n  font-family: \"M PLUS Rounded 1c\", \"Hiragino Maru Gothic ProN\", \"Arial Rounded MT Bold\", sans-serif;\n  font-size: 12px;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n}\n\n::selection {\n  background: var(--accent);\n  color: var(--card);\n}\n\na,\na:visited {\n  color: var(--ink);\n  text-decoration: none;\n}\n\na:hover,\na:focus-visible {\n  color: var(--accent);\n}\n\n#headerSmall,\n#menu,\n#menu-button,\n#advanced-options,\n.list-menu-float {\n  display: none !important;\n}\n\n.list-container {\n  width: 100% !important;\n  max-width: none !important;\n  min-height: 100vh;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n}\n\n.cover-block,\n.cover-block .image-container {\n  display: none !important;\n}\n\n.header {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  width: 100% !important;\n  max-width: 1380px;\n  height: 78px;\n  margin: 0 auto !important;\n  padding: 0 20px !important;\n  border: 0 !important;\n  border-bottom: 2px solid var(--ink);\n}\n\n.header .header-menu {\n  position: static !important;\n  min-width: 0;\n}\n\n.header .header-menu .btn-menu {\n  display: block;\n  color: var(--muted);\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1.4;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.header .header-menu .btn-menu a {\n  color: var(--ink) !important;\n  font-weight: 800;\n}\n\n.header .header-menu .btn-menu a:hover {\n  color: var(--accent) !important;\n}\n\n.header .header-menu .btn-menu #header-menu-button {\n  display: inline !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  color: inherit !important;\n  font: inherit !important;\n  pointer-events: none;\n}\n\n.header .header-menu .btn-menu #header-menu-button i {\n  display: none !important;\n}\n\n.header .header-menu .list-menu {\n  display: none !important;\n}\n\n.header .header-info {\n  display: none !important;\n}\n\n.header .header-title {\n  position: static !important;\n  display: block !important;\n  flex: 0 0 auto;\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 6px 9px;\n  overflow: visible !important;\n  background: var(--ink) !important;\n  border: 2px solid var(--ink);\n  border-radius: 2px;\n  box-shadow: 3px 3px 0 var(--accent);\n  color: var(--paper) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px !important;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-indent: 0 !important;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.status-menu-container {\n  position: sticky;\n  top: 0;\n  z-index: 25;\n  width: 100% !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: var(--card) !important;\n  border: 0 !important;\n  border-top: 2px solid var(--ink);\n  border-bottom: 2px solid var(--ink) !important;\n}\n\n.status-menu {\n  display: flex !important;\n  align-items: stretch;\n  gap: 0;\n  width: 100%;\n  max-width: 1380px;\n  min-height: 48px;\n  margin: 0 auto !important;\n  padding: 0 16px !important;\n  border-spacing: 0 !important;\n}\n\n.status-menu .status-button {\n  position: relative;\n  display: flex !important;\n  align-items: center;\n  width: auto !important;\n  height: auto !important;\n  min-height: 48px;\n  margin: 0 !important;\n  padding: 0 12px !important;\n  border: 0 !important;\n  color: var(--ink) !important;\n  font-family: \"M PLUS Rounded 1c\", sans-serif !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  letter-spacing: 0.01em;\n  line-height: 1.2 !important;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.status-menu .status-button:hover {\n  background: rgba(34, 31, 26, 0.08) !important;\n  color: var(--ink) !important;\n}\n\n.status-menu .status-button.on {\n  background: var(--ink) !important;\n  color: var(--paper) !important;\n}\n\n.status-menu .status-button::after {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  width: auto;\n  height: 3px;\n  background: var(--accent);\n  content: \"\";\n  opacity: 0;\n}\n\n.status-menu .status-button.on::after,\n.status-menu .status-button:hover::after {\n  opacity: 1;\n}\n\n.status-menu-container .search-container {\n  position: static !important;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  padding-left: 10px;\n}\n\n#search-box {\n  display: block !important;\n  width: 170px !important;\n  height: 30px;\n  margin: 0 !important;\n  overflow: hidden;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 0;\n}\n\n#search-box input {\n  width: 100%;\n  height: 100%;\n  padding: 0 8px;\n  background: transparent;\n  border: 0;\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  outline: 0;\n}\n\n#search-box input::placeholder {\n  color: var(--dim);\n  letter-spacing: 0.02em;\n}\n\n#search-button {\n  display: flex !important;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  margin: 0;\n  background: var(--accent);\n  border: 2px solid var(--ink);\n  color: var(--ink) !important;\n  font-size: 14px;\n  line-height: 1;\n}\n\n#search-button:hover {\n  background: var(--teal);\n  color: var(--card) !important;\n}\n\n.list-block {\n  width: 100%;\n  max-width: 1380px;\n  min-height: 0;\n  margin: 0 auto !important;\n  padding: 26px 20px 76px;\n}\n\n.list-unit {\n  width: 100% !important;\n  margin: 0 !important;\n}\n\n.list-unit .list-status-title {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  width: 100% !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 2px 12px !important;\n  background: transparent !important;\n  border: 0 !important;\n}\n\n.list-unit .list-status-title .text {\n  display: flex !important;\n  align-items: center;\n  gap: 10px;\n  width: auto !important;\n  height: auto !important;\n  color: var(--ink) !important;\n  font-family: \"M PLUS Rounded 1c\", sans-serif !important;\n  font-size: 32px !important;\n  font-weight: 800;\n  letter-spacing: 0.01em;\n  line-height: 1 !important;\n  text-align: left;\n}\n\n.list-unit .list-status-title .text::before {\n  display: block;\n  width: 14px;\n  height: 14px;\n  flex: 0 0 auto;\n  background: var(--accent);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  content: \"\";\n}\n\n.list-unit .list-status-title .stats i {\n  display: none !important;\n}\n\n.list-unit .list-status-title .stats {\n  position: static !important;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: auto !important;\n  margin: 0 0 4px !important;\n  line-height: 1 !important;\n}\n\n.list-unit .list-status-title .stats a {\n  padding-bottom: 2px;\n  border-bottom: 2px solid var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n\n.list-unit .list-status-title .stats a:hover {\n  background: var(--ink);\n  color: var(--card);\n}\n\n.list-unit .list-stats {\n  display: block !important;\n  width: 100% !important;\n  height: auto !important;\n  margin: 0 0 22px !important;\n  padding: 9px 10px !important;\n  background: var(--card) !important;\n  border: 2px solid var(--ink);\n  box-shadow: 3px 3px 0 var(--ink);\n  color: var(--muted) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  line-height: 1.75;\n  text-align: left;\n}\n\n.list-unit .list-stats .score-label {\n  color: var(--accent);\n  font-weight: 700;\n}\n\n.list-unit .list-stats .floatRightHeader {\n  float: none;\n  display: inline-block;\n  margin: 0 0 0 8px;\n  padding: 0;\n  color: var(--teal) !important;\n  font-size: 9px;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n\n.list-table {\n  display: grid !important;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 18px;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 4px 14px !important;\n  border: 0 !important;\n  border-collapse: separate !important;\n}\n\n.list-table > tbody {\n  display: block !important;\n  min-width: 0;\n  width: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\n.list-table > tbody:first-child,\n.list-table .list-table-header {\n  display: none !important;\n}\n\n.list-item {\n  display: block !important;\n  min-width: 0;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  content-visibility: auto;\n  contain-intrinsic-block-size: auto 500px;\n}\n\n.list-table .list-table-data {\n  position: relative;\n  display: grid !important;\n  grid-template-columns: minmax(0, 1fr) auto;\n  grid-template-rows: auto auto auto;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: hidden;\n  background: var(--card);\n  border: 2px solid var(--ink) !important;\n  border-radius: 6px;\n  box-shadow: 4px 4px 0 var(--ink);\n  transition: transform 0.18s ease, box-shadow 0.18s ease;\n}\n\n.list-table .list-table-data:hover,\n.list-table .list-table-data:focus-within {\n  box-shadow: 7px 7px 0 var(--ink);\n  transform: translate(-2px, -2px);\n}\n\n.list-table .data {\n  display: block !important;\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  color: var(--ink);\n  text-align: left !important;\n}\n\n.list-table .data.image {\n  grid-column: 1 / 3;\n  grid-row: 1;\n  position: relative;\n  width: auto !important;\n  height: auto !important;\n  aspect-ratio: 3 / 4;\n  margin: 7px 7px 0;\n  overflow: hidden;\n  background: #ddcfb3;\n  border: 2px solid var(--ink) !important;\n  border-radius: 0;\n}\n\n.list-table .data.image a {\n  display: block !important;\n  width: 100%;\n  height: 100%;\n}\n\n.list-table .list-table-data .data.image .image {\n  display: block;\n  width: 100% !important;\n  height: 100% !important;\n  border: 0 !important;\n  border-radius: 0;\n  object-fit: cover !important;\n  object-position: center top;\n  transition: transform 0.35s ease;\n}\n\n.list-table .list-table-data:hover .data.image .image,\n.list-table .list-table-data:focus-within .data.image .image {\n  filter: saturate(1.05);\n  transform: scale(1.045);\n}\n\n.list-table .data.type {\n  position: absolute !important;\n  top: 15px;\n  left: 15px;\n  z-index: 5;\n  width: auto !important;\n  height: auto !important;\n  padding: 2px 5px !important;\n  background: var(--accent) !important;\n  border: 2px solid var(--ink) !important;\n  border-radius: 2px;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.03em;\n  line-height: 1.2;\n  text-transform: uppercase;\n}\n\n.list-table .data.title {\n  grid-column: 1 / 3;\n  grid-row: 2;\n  position: relative;\n  z-index: 3;\n  min-height: 56px;\n  margin: 7px 0 0 !important;\n  padding: 8px 9px 9px !important;\n  background: var(--card) !important;\n  border-top: 2px solid var(--ink) !important;\n}\n\n.list-table .list-table-data .data.title .link.sort {\n  display: -webkit-box;\n  overflow: hidden;\n  color: var(--ink) !important;\n  font-family: \"M PLUS Rounded 1c\", sans-serif !important;\n  font-size: 14px !important;\n  font-weight: 800 !important;\n  letter-spacing: 0.005em;\n  line-height: 1.3 !important;\n  text-overflow: clip;\n  white-space: normal;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n\n.list-table .list-table-data .data.title .link.sort:hover {\n  color: var(--accent) !important;\n}\n\n.list-table .data.title .add-edit-more {\n  display: none !important;\n}\n\n.list-table .data.status {\n  grid-column: 1;\n  grid-row: 3;\n  position: static !important;\n  display: flex !important;\n  align-items: center;\n  gap: 5px;\n  width: auto !important;\n  height: auto !important;\n  padding: 7px 9px !important;\n  background: var(--ink) !important;\n  border-top: 2px solid var(--ink) !important;\n  color: var(--paper) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7px;\n  letter-spacing: 0.05em;\n  line-height: 1.2;\n  text-transform: uppercase;\n}\n\n.list-table .data.status::before {\n  width: 5px;\n  height: 5px;\n  flex: 0 0 auto;\n  background: var(--plan);\n  border-radius: 50%;\n  content: \"\";\n}\n\n.list-table .data.status.watching::before {\n  background: var(--watch);\n}\n\n.list-table .data.status.completed::before {\n  background: var(--done);\n}\n\n.list-table .data.status.onhold::before {\n  background: var(--hold);\n}\n\n.list-table .data.status.dropped::before {\n  background: var(--drop);\n}\n\n.list-table .data.status.plantowatch::before,\n.list-table .data.status.plantoread::before {\n  background: var(--plan);\n}\n\n.list-table .data.status.watching::after {\n  content: \"Watching\";\n}\n\n.list-table .data.status.completed::after {\n  content: \"Completed\";\n}\n\n.list-table .data.status.onhold::after {\n  content: \"On hold\";\n}\n\n.list-table .data.status.dropped::after {\n  content: \"Dropped\";\n}\n\n.list-table .data.status.plantowatch::after,\n.list-table .data.status.plantoread::after {\n  content: \"Planned\";\n}\n\n.list-table .data.progress {\n  grid-column: 2;\n  grid-row: 3;\n  padding: 7px 9px !important;\n  background: var(--ink) !important;\n  border-top: 2px solid var(--ink) !important;\n  border-left: 1px solid rgba(255, 249, 234, 0.26) !important;\n  color: var(--paper) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.01em;\n  line-height: 1.2;\n  text-align: right !important;\n  white-space: nowrap;\n}\n\n.list-table .data.progress::before {\n  color: #a99d88;\n  content: \"EP \";\n}\n\n.list-table .data.progress .link {\n  color: var(--accent) !important;\n  font-weight: 700;\n}\n\n.list-table .data.progress .agl-sep {\n  color: #a99d88;\n}\n\n.list-table .data.progress .agl-unit {\n  color: #a99d88;\n}\n\n.list-table .data.progress .agl-dash {\n  color: var(--hold);\n}\n\n#footer-block {\n  width: 100% !important;\n  max-width: 1380px;\n  margin: 0 auto !important;\n  padding: 18px 20px 34px !important;\n  background: transparent !important;\n  border: 0;\n  border-top: 2px solid var(--ink);\n}\n\n#copyright,\n#copyright a {\n  color: var(--muted) !important;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  letter-spacing: 0.01em;\n  line-height: 1.7;\n  text-align: left;\n}\n\n#copyright a {\n  color: var(--ink) !important;\n  border-bottom: 1px solid var(--ink);\n}\n\n#copyright a:hover {\n  color: var(--accent) !important;\n  border-color: var(--accent);\n}\n\n.grecaptcha-badge {\n  visibility: hidden;\n}\n\n@media (max-width: 1120px) {\n  .list-table {\n    gap: 14px;\n  }\n}\n\n@media (max-width: 880px) {\n  .status-menu-container .search-container {\n    display: none !important;\n  }\n\n  .list-table {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  .list-item {\n    contain-intrinsic-block-size: auto 440px;\n  }\n}\n\n@media (max-width: 720px) {\n  .list-block {\n    padding: 22px 14px 64px;\n  }\n\n  .list-table {\n    gap: 12px;\n  }\n\n  .header {\n    height: 68px;\n    padding: 0 14px !important;\n  }\n\n  .header .header-menu .btn-menu {\n    font-size: 10px;\n  }\n\n  .header .header-title {\n    padding: 5px 7px;\n    font-size: 7px !important;\n    box-shadow: 2px 2px 0 var(--accent);\n  }\n\n  .status-menu {\n    flex-wrap: wrap;\n    padding: 5px 10px !important;\n  }\n\n  .status-menu .status-button {\n    min-height: 32px;\n    padding: 0 7px !important;\n    font-size: 10px !important;\n  }\n\n  .list-unit .list-status-title .text {\n    font-size: 27px !important;\n  }\n\n  .list-unit .list-stats {\n    font-size: 8px;\n  }\n\n  #footer-block {\n    padding: 16px 14px 28px !important;\n  }\n}\n\n@media (max-width: 540px) {\n  .list-table {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 11px;\n    padding: 0 2px 12px !important;\n  }\n\n  .list-item {\n    contain-intrinsic-block-size: auto 300px;\n  }\n\n  .list-table .list-table-data {\n    box-shadow: 3px 3px 0 var(--ink);\n    border-radius: 5px;\n  }\n\n  .list-table .list-table-data:hover,\n  .list-table .list-table-data:focus-within {\n    box-shadow: 5px 5px 0 var(--ink);\n  }\n\n  .list-table .data.image {\n    margin: 6px 6px 0;\n  }\n\n  .list-table .data.title {\n    min-height: 50px;\n    margin-top: 6px !important;\n    padding: 7px 8px 8px !important;\n  }\n\n  .list-table .list-table-data .data.title .link.sort {\n    font-size: 12px !important;\n  }\n\n  .list-table .data.type {\n    top: 13px;\n    left: 13px;\n    font-size: 7px;\n  }\n\n  .list-table .data.status,\n  .list-table .data.progress {\n    padding: 6px 7px !important;\n    font-size: 6px;\n  }\n\n  .status-menu-container {\n    position: relative;\n    top: auto;\n  }\n\n  .list-unit .list-status-title .text {\n    font-size: 23px !important;\n  }\n\n  .list-unit .list-status-title .text::before {\n    width: 11px;\n    height: 11px;\n  }\n\n  .list-unit .list-stats {\n    margin-bottom: 18px !important;\n    font-size: 7px;\n  }\n\n  .header {\n    height: 62px;\n    gap: 10px;\n    padding: 0 10px !important;\n  }\n\n  .header .header-menu .btn-menu {\n    font-size: 9px;\n    letter-spacing: 0;\n  }\n\n  .header .header-title {\n    padding: 5px 6px;\n    font-size: 6px !important;\n    letter-spacing: 0.04em;\n  }\n\n  .status-menu {\n    padding: 4px 6px !important;\n  }\n\n  .status-menu .status-button {\n    min-height: 29px;\n    padding: 0 6px !important;\n    font-size: 9px !important;\n  }\n}\n\n\n.list-table .list-table-data {\n  grid-template-rows: auto auto;\n}\n\n.list-table .list-table-data > .data:not(.image):not(.title) {\n  display: none !important;\n}\n\n.list-table .data.status,\n.list-table .data.progress,\n.list-table .data.type,\n.list-table .data.score,\n.list-table .data.title .content-status,\n.list-table .data.title .rewatching,\n.list-table .data.title .rereading,\n.list-table .data.title .add-edit-more,\n.list-table .icon-watch,\n.list-table .icon-watch2,\n.list-table .icon-add-episode {\n  display: none !important;\n}\n\n.list-table .data.title {\n  display: flex !important;\n  align-items: center;\n  min-height: 56px;\n  margin: 0 !important;\n  padding: 0 9px !important;\n  border-top: 2px solid var(--ink) !important;\n}\n\n.list-table .list-table-data .data.title .link.sort {\n  width: 100%;\n  font-size: 15px !important;\n}\n\n@media (max-width: 540px) {\n  .list-table .data.title {\n    min-height: 46px;\n    margin: 0 !important;\n    padding: 0 8px !important;\n  }\n\n  .list-table .list-table-data .data.title .link.sort {\n    font-size: 13px !important;\n  }\n}\n\n\n.list-table .list-item.local-hidden {\n  display: none !important;\n}\n\n.list-item.adult-entry {\n  display: none !important;\n}\n\nbody.show-adult .list-item.adult-entry:not(.local-hidden) {\n  display: block !important;\n}\n\n.list-item.local-hidden {\n  display: none !important;\n}\n\n.adult-toggle {\n  position: static;\n  width: auto;\n  height: auto;\n  padding: 0 0 0 11px;\n  margin: 0 0 0 2px;\n  background: none;\n  border: 0;\n  border-left: 1px solid rgba(34, 31, 26, 0.28);\n  border-radius: 0;\n  color: var(--muted);\n  font-family: \"Space Mono\", monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  line-height: 1;\n  opacity: 0.5;\n  cursor: pointer;\n  transition: opacity 160ms ease, background 160ms ease, color 160ms ease;\n}\n\n.adult-toggle:hover,\n.adult-toggle:focus-visible {\n  opacity: 1;\n  color: var(--ink);\n}\n\n.adult-toggle[aria-pressed=\"true\"] {\n  padding: 3px 6px;\n  margin-left: 8px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  color: var(--paper);\n  opacity: 1;\n}\n\n@media (max-width: 540px) {\n  .adult-toggle {\n    padding-left: 8px;\n    margin-left: 0;\n    font-size: 7px;\n  }\n\n  .adult-toggle[aria-pressed=\"true\"] {\n    padding: 2px 5px;\n    margin-left: 5px;\n  }\n}\n\n.status-menu-container .search-container #search-box {\n  width: 170px !important;\n  height: 30px !important;\n  margin: 0 !important;\n}\n\n.status-menu-container .search-container #search-button {\n  width: 30px !important;\n  height: 30px !important;\n  margin: 0 !important;\n}\n\n.status-menu-container .search-container {\n  display: none !important;\n}\n\n.list-unit .list-status-title .stats,\n.list-unit .list-stats {\n  display: none !important;\n}\n\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/12957/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/22429/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/7411/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/8918/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/16642/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/10779/\"]),\nbody:not(.show-adult) .list-item:has(a[href^=\"/anime/6893/\"]) {\n  display: none !important;\n}\n\nbody.show-adult .list-item:has(a[href^=\"/anime/12957/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/22429/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/7411/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/8918/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/16642/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/10779/\"]),\nbody.show-adult .list-item:has(a[href^=\"/anime/6893/\"]) {\n  display: block !important;\n}\n\n@media (max-width: 1120px) {\n  .status-menu .status-button {\n    padding: 0 8px !important;\n    font-size: 10px !important;\n  }\n}\n\n@media (max-width: 1000px) {\n  .status-menu {\n    flex-wrap: wrap;\n    padding-top: 5px !important;\n    padding-bottom: 5px !important;\n  }\n\n  .status-menu .status-button {\n    min-height: 34px;\n  }\n}\n\n@media (max-width: 720px) {\n  .status-menu .status-button {\n    min-height: 29px;\n    padding: 0 4px !important;\n    font-size: 8.5px !important;\n  }\n}\n\n.qa-actions {\n  display: flex;\n  align-items: center;\n  align-self: center;\n  flex: 0 0 auto;\n  gap: 6px;\n  margin-left: auto;\n}\n\n.qa-action {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 9px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 0;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n  transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;\n}\n\n.qa-action:hover,\n.qa-action:focus-visible {\n  background: var(--ink);\n  box-shadow: 2px 2px 0 var(--accent);\n  color: var(--paper);\n  outline: 0;\n}\n\n.qa-action.add,\n.qa-action.palette {\n  background: var(--accent);\n}\n\n.qa-action-key {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 22px;\n  height: 16px;\n  padding: 0 3px;\n  background: var(--ink);\n  border: 1px solid var(--ink);\n  color: var(--paper);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.qa-action:hover .qa-action-key,\n.qa-action:focus-visible .qa-action-key {\n  background: var(--paper);\n  color: var(--ink);\n}\n\n.qa-filter,\n.qa-sort {\n  display: inline-flex;\n  align-items: center;\n  align-self: center;\n  flex: 0 0 auto;\n  gap: 5px;\n  height: 30px;\n  margin-left: 12px;\n  padding: 0 9px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 0;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.qa-sort {\n  margin-left: 8px;\n}\n\n.qa-filter:hover,\n.qa-filter:focus-visible,\n.qa-sort:hover,\n.qa-sort:focus-visible {\n  background: var(--ink);\n  box-shadow: 2px 2px 0 var(--accent);\n  color: var(--paper);\n  outline: 0;\n}\n\n.qa-sort-state {\n  color: var(--muted);\n  font-size: 7px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n}\n\n.qa-sort.is-active {\n  background: var(--ink);\n  box-shadow: 2px 2px 0 var(--accent);\n  color: var(--paper);\n}\n\n.qa-sort.is-active .qa-action-key {\n  background: var(--paper);\n  color: var(--ink);\n}\n\n.qa-sort.is-active .qa-sort-state {\n  color: rgba(241, 228, 200, 0.72);\n}\n\n.qa-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 900;\n  background: rgba(34, 31, 26, 0.38);\n  animation: qa-fade 150ms ease both;\n}\n\n.qa-backdrop[hidden] {\n  display: none;\n}\n\nhtml.qa-locked {\n  overflow: hidden;\n}\n\n.qa-toggle {\n  display: flex;\n  align-self: center;\n  align-items: center;\n  flex: 0 0 auto;\n  gap: 7px;\n  height: 30px;\n  margin: 0 0 0 auto;\n  padding: 0 9px;\n  background: var(--ink);\n  border: 2px solid var(--ink);\n  border-radius: 0;\n  box-shadow: 2px 2px 0 var(--accent);\n  color: var(--paper);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.07em;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n  transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;\n}\n\n.qa-toggle:hover,\n.qa-toggle:focus-visible,\n.qa-toggle[aria-expanded=\"true\"] {\n  background: var(--accent);\n  color: var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n}\n\n.qa-toggle:focus-visible {\n  outline: 2px solid var(--ink);\n  outline-offset: 2px;\n}\n\n.qa-toggle-key {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 24px;\n  height: 18px;\n  padding: 0 4px;\n  background: var(--paper);\n  border: 1px solid var(--ink);\n  border-radius: 2px;\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.qa-panel {\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  z-index: 901;\n  display: flex;\n  flex-direction: column;\n  width: min(680px, calc(100vw - 32px));\n  max-height: min(82vh, 760px);\n  overflow: hidden;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 8px;\n  box-shadow: 9px 9px 0 var(--ink);\n  color: var(--ink);\n  transform: translate(-50%, -50%);\n  animation: qa-pop 160ms ease both;\n}\n\n.qa-panel[hidden] {\n  display: none;\n}\n\n@keyframes qa-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n@keyframes qa-pop {\n  from {\n    opacity: 0;\n    transform: translate(-50%, calc(-50% + 9px)) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .qa-backdrop,\n  .qa-panel {\n    animation: none;\n  }\n}\n\n.qa-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  height: 36px;\n  flex: 0 0 auto;\n  padding: 0 12px;\n  background: var(--ink);\n  color: var(--paper);\n}\n\n.qa-head-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n\n.qa-head-title::before {\n  width: 8px;\n  height: 8px;\n  flex: 0 0 auto;\n  background: var(--accent);\n  border: 1px solid var(--paper);\n  content: \"\";\n}\n\n.qa-head-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.qa-demo {\n  padding: 2px 5px;\n  border: 1px solid rgba(241, 228, 200, 0.5);\n  color: var(--paper);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7px;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  line-height: 1;\n  opacity: 0.7;\n  text-transform: uppercase;\n}\n\n.qa-close {\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  background: transparent;\n  border: 0;\n  color: var(--paper);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 17px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.qa-close:hover,\n.qa-close:focus-visible {\n  background: var(--accent);\n  color: var(--ink);\n  outline: 0;\n}\n\n.qa-step {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n\n.qa-step[hidden] {\n  display: none;\n}\n\n.qa-search {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 0 0 auto;\n  padding: 13px 16px;\n  border-bottom: 2px solid var(--ink);\n}\n\n.qa-search-mark {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  flex: 0 0 auto;\n  background: var(--accent);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 15px;\n  font-weight: 700;\n  line-height: 1;\n}\n\n.qa-search input {\n  width: 100%;\n  min-width: 0;\n  padding: 0;\n  background: transparent;\n  border: 0;\n  color: var(--ink);\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 18px;\n  font-weight: 700;\n  outline: 0;\n}\n\n.qa-search input::placeholder {\n  color: var(--dim);\n  font-weight: 500;\n}\n\n.qa-results {\n  min-height: 0;\n  max-height: min(420px, 48vh);\n  padding: 5px 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.qa-result {\n  position: relative;\n  display: grid;\n  grid-template-columns: 46px minmax(0, 1fr);\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 7px 16px;\n  color: var(--ink);\n  cursor: pointer;\n}\n\n.qa-result:hover,\n.qa-result[aria-selected=\"true\"] {\n  background: rgba(34, 31, 26, 0.07);\n  box-shadow: inset 3px 0 0 var(--accent);\n}\n\n.qa-result.is-owned {\n  background: rgba(34, 31, 26, 0.025);\n  box-shadow: inset 3px 0 0 var(--owned-color);\n}\n\n.qa-result-cover {\n  display: block;\n  line-height: 0;\n}\n\n.qa-result-pick {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto 20px;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-width: 0;\n  padding: 0;\n  background: transparent;\n  border: 0;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.qa-result.is-owned .qa-result-pick {\n  grid-template-columns: minmax(0, 1fr) auto auto;\n}\n\n.qa-result-info {\n  min-width: 0;\n}\n\n.qa-result.is-owned.watching {\n  --owned-color: var(--watch);\n}\n\n.qa-result.is-owned.completed {\n  --owned-color: var(--done);\n}\n\n.qa-result.is-owned.onhold {\n  --owned-color: var(--hold);\n}\n\n.qa-result.is-owned.dropped {\n  --owned-color: var(--drop);\n}\n\n.qa-result.is-owned.plantowatch {\n  --owned-color: var(--plan);\n}\n\n.qa-result.is-owned:hover,\n.qa-result.is-owned[aria-selected=\"true\"] {\n  background: rgba(34, 31, 26, 0.07);\n  box-shadow: inset 3px 0 0 var(--owned-color);\n}\n\n.qa-result-pick:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -2px;\n}\n\n.qa-result-cover:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n.qa-result img {\n  display: block;\n  width: 46px;\n  height: 64px;\n  background: #ddcfb3;\n  border: 1px solid var(--ink);\n  object-fit: cover;\n}\n\n.qa-result-title {\n  display: -webkit-box;\n  overflow: hidden;\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 14px;\n  font-weight: 800;\n  line-height: 1.25;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n\n.qa-result-meta {\n  margin-top: 3px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.04em;\n  line-height: 1.3;\n  text-transform: uppercase;\n}\n\n.qa-result-score {\n  min-width: 46px;\n  padding: 3px 6px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--teal);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  line-height: 1.2;\n  text-align: center;\n}\n\n.qa-result-plus {\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1;\n  opacity: 0.55;\n}\n\n.qa-result:hover .qa-result-plus,\n.qa-result[aria-selected=\"true\"] .qa-result-plus {\n  background: var(--accent);\n  opacity: 1;\n}\n\n.qa-owned-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 7px;\n  background: var(--plan);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7.5px;\n  font-weight: 700;\n  line-height: 1;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.qa-owned-badge-label {\n  color: rgba(34, 31, 26, 0.62);\n  font-size: 7px;\n  letter-spacing: 0.06em;\n}\n\n.qa-owned-badge-sep {\n  color: rgba(34, 31, 26, 0.45);\n}\n\n.qa-owned-badge-status {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 7.5px;\n  letter-spacing: 0.03em;\n}\n\n.qa-owned-badge.watching {\n  background: var(--watch);\n}\n\n.qa-owned-badge.completed {\n  background: var(--done);\n}\n\n.qa-owned-badge.onhold {\n  background: var(--hold);\n}\n\n.qa-owned-badge.dropped {\n  background: var(--drop);\n}\n\n.qa-owned-badge .qa-dot {\n  width: 6px;\n  height: 6px;\n  background: var(--card);\n}\n\n.qa-section {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 16px 5px;\n  background: rgba(34, 31, 26, 0.03);\n  border-top: 1px solid rgba(34, 31, 26, 0.14);\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.qa-section:first-child {\n  padding-top: 8px;\n  border-top: 0;\n}\n\n.qa-search-hint {\n  padding: 10px 16px 11px;\n  border-top: 1px dashed rgba(34, 31, 26, 0.18);\n  color: var(--dim);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7.5px;\n  letter-spacing: 0.03em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n\n.qa-help {\n  padding: 20px 16px 22px;\n}\n\n.qa-help-title {\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 15px;\n  font-weight: 800;\n  line-height: 1.25;\n}\n\n.qa-help-sub {\n  margin-top: 5px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.03em;\n  line-height: 1.5;\n  text-transform: uppercase;\n}\n\n.qa-keys {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 9px 14px;\n  margin-top: 16px;\n}\n\n.qa-key-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.02em;\n  line-height: 1.3;\n  text-transform: uppercase;\n}\n\n.qa-kbd {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  min-height: 22px;\n  padding: 2px 5px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  line-height: 1;\n  text-align: center;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n\n.qa-empty {\n  padding: 38px 20px 40px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.04em;\n  line-height: 1.8;\n  text-align: center;\n  text-transform: uppercase;\n}\n\n.qa-empty strong {\n  display: block;\n  margin-bottom: 5px;\n  color: var(--ink);\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 14px;\n  letter-spacing: 0;\n  text-transform: none;\n}\n\n.qa-empty a {\n  display: inline-block;\n  margin-top: 7px;\n  border-bottom: 1px solid var(--ink);\n  color: var(--ink);\n  font-weight: 700;\n  text-decoration: none;\n}\n\n.qa-empty a:hover {\n  color: var(--accent);\n  border-color: var(--accent);\n}\n\n.filters-open {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 0 2px;\n  background: none;\n  border: 0;\n  border-bottom: 2px solid var(--ink);\n  border-radius: 0;\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1.2;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.filters-open:hover,\n.filters-open:focus-visible {\n  background: var(--ink);\n  color: var(--card);\n  outline: 0;\n}\n\n.filters-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 14px;\n  height: 14px;\n  padding: 0 3px;\n  background: var(--accent);\n  border: 1px solid var(--ink);\n  color: var(--ink);\n  font-size: 7px;\n  line-height: 1;\n}\n\n.filters-count[hidden] {\n  display: none;\n}\n\n.filters-summary {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  margin: 0 0 18px;\n  padding: 8px 10px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  box-shadow: 3px 3px 0 var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.02em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.filters-summary[hidden] {\n  display: none;\n}\n\n.filters-summary-label {\n  color: var(--muted);\n  font-weight: 700;\n}\n\n.filters-summary-chips {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n\n.filters-summary-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 5px;\n  background: rgba(34, 31, 26, 0.06);\n  border: 1px solid var(--ink);\n  color: var(--ink);\n  font: inherit;\n  font-size: 7px;\n  font-weight: 700;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.filters-summary-chip span {\n  font-size: 9px;\n  line-height: 1;\n}\n\n.filters-summary-chip .filters-summary-remove {\n  color: var(--accent);\n}\n\n.filters-summary-chip .filters-summary-mark {\n  color: inherit;\n  font-size: 10px;\n  font-weight: 700;\n}\n\n.filters-summary-chip.is-on {\n  background: rgba(46, 120, 101, 0.16);\n  border-color: var(--teal);\n  color: #1f5a49;\n}\n\n.filters-summary-chip.is-on .filters-summary-remove {\n  color: inherit;\n}\n\n.filters-summary-chip.is-exclude {\n  background: rgba(180, 35, 24, 0.16);\n  border-color: #a52a1a;\n  color: #7f1d1d;\n}\n\n.filters-summary-chip.is-exclude .filters-summary-remove {\n  color: inherit;\n}\n\n.filters-summary-chip:hover {\n  background: var(--ink);\n  color: var(--card);\n}\n\n.filters-summary-chip:hover .filters-summary-mark,\n.filters-summary-chip:hover .filters-summary-remove {\n  color: inherit;\n}\n\n.filters-summary-count {\n  margin-left: auto;\n  color: var(--muted);\n  font-weight: 700;\n}\n\n.filters-summary-clear {\n  padding: 0;\n  background: none;\n  border: 0;\n  border-bottom: 1px solid var(--ink);\n  color: var(--ink);\n  font: inherit;\n  font-size: 7px;\n  font-weight: 700;\n  line-height: 1.2;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.filters-summary-clear:hover {\n  color: var(--accent);\n  border-color: var(--accent);\n}\n\n.qf-body {\n  min-height: 0;\n  padding: 16px 16px 8px;\n  overflow-y: auto;\n}\n\n.qf-intro {\n  padding-bottom: 13px;\n  border-bottom: 1px solid rgba(34, 31, 26, 0.14);\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.02em;\n  line-height: 1.5;\n}\n\n.qf-section {\n  margin-top: 15px;\n}\n\n.qf-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.qf-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.qf-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 8px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 2px;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.03em;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.qf-chip:hover {\n  background: rgba(34, 31, 26, 0.07);\n}\n\n.qf-chip-count {\n  color: var(--muted);\n  font-size: 7px;\n  font-weight: 700;\n  letter-spacing: 0;\n}\n\n.qf-chip.is-on {\n  background: var(--teal);\n  border-color: #1f5a49;\n  box-shadow: 2px 2px 0 #1f5a49;\n  color: var(--card);\n}\n\n.qf-chip.is-on:hover {\n  background: #256553;\n}\n\n.qf-chip.is-on .qf-chip-count {\n  color: var(--card);\n}\n\n.qf-chip.is-exclude {\n  background: #f7d9d2;\n  border-color: #a52a1a;\n  box-shadow: 2px 2px 0 #a52a1a;\n  color: #7f1d1d;\n}\n\n.qf-chip.is-exclude:hover {\n  background: #f2c8c0;\n}\n\n.qf-chip.is-exclude .qf-chip-count {\n  color: #7f1d1d;\n}\n\n.qf-chip.is-on::before,\n.qf-chip.is-exclude::before {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: 0 0 auto;\n  width: 13px;\n  height: 13px;\n  border: 1.5px solid currentColor;\n  border-radius: 2px;\n  font-size: 9px;\n  font-weight: 700;\n  line-height: 1;\n}\n\n.qf-chip.is-on::before {\n  content: \"✓\";\n}\n\n.qf-chip.is-exclude::before {\n  content: \"✕\";\n}\n\n.qf-chip:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n.qf-note {\n  margin-top: 17px;\n  padding-top: 12px;\n  border-top: 1px solid rgba(34, 31, 26, 0.14);\n  color: var(--dim);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7.5px;\n  letter-spacing: 0.02em;\n  line-height: 1.5;\n}\n\n.qf-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  flex: 0 0 auto;\n  padding: 12px 16px;\n  background: var(--card);\n  border-top: 1px solid rgba(34, 31, 26, 0.18);\n}\n\n.qf-actions .qa-button:first-child {\n  margin-right: auto;\n}\n\n.qa-step[data-step=\"filters\"] {\n  flex: 1;\n  min-height: 0;\n}\n\n.qa-hints {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex: 0 0 auto;\n  padding: 9px 16px;\n  background: rgba(34, 31, 26, 0.04);\n  border-top: 1px solid rgba(34, 31, 26, 0.18);\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.04em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.qa-hints b {\n  color: var(--ink);\n  font-weight: 700;\n}\n\n.qa-hints-end {\n  margin-left: auto;\n}\n\n.qa-picked {\n  display: grid;\n  grid-template-columns: 64px minmax(0, 1fr);\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  background: rgba(34, 31, 26, 0.035);\n  border-bottom: 1px solid rgba(34, 31, 26, 0.18);\n}\n\n.qa-picked-cover {\n  display: block;\n  line-height: 0;\n}\n\n.qa-picked-cover:hover img {\n  box-shadow: 3px 3px 0 var(--accent);\n}\n\n.qa-picked-cover:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n.qa-picked img {\n  display: block;\n  width: 64px;\n  height: 88px;\n  background: #ddcfb3;\n  border: 2px solid var(--ink);\n  box-shadow: 3px 3px 0 var(--ink);\n  object-fit: cover;\n}\n\n.qa-picked-title {\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.25;\n}\n\n.qa-picked-meta {\n  margin-top: 5px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8.5px;\n  letter-spacing: 0.04em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n\n.qa-owned-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  background: rgba(34, 31, 26, 0.04);\n  border-bottom: 1px solid rgba(34, 31, 26, 0.18);\n  box-shadow: inset 4px 0 0 var(--owned-color, var(--plan));\n}\n\n.qa-owned-banner[hidden] {\n  display: none;\n}\n\n.qa-owned-banner.watching {\n  --owned-color: var(--watch);\n}\n\n.qa-owned-banner.completed {\n  --owned-color: var(--done);\n}\n\n.qa-owned-banner.onhold {\n  --owned-color: var(--hold);\n}\n\n.qa-owned-banner.dropped {\n  --owned-color: var(--drop);\n}\n\n.qa-owned-banner.plantowatch {\n  --owned-color: var(--plan);\n}\n\n.qa-owned-check {\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  flex: 0 0 auto;\n  background: var(--owned-color, var(--plan));\n  border: 2px solid var(--ink);\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 12px;\n  font-weight: 800;\n  line-height: 1;\n}\n\n.qa-owned-copy {\n  display: block;\n  min-width: 0;\n}\n\n.qa-owned-copy b {\n  display: block;\n  font-family: \"M PLUS Rounded 1c\", sans-serif;\n  font-size: 12px;\n  font-weight: 800;\n  line-height: 1.2;\n}\n\n.qa-owned-copy span {\n  display: block;\n  margin-top: 2px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.04em;\n  line-height: 1.3;\n  text-transform: uppercase;\n}\n\n.qa-label {\n  padding: 14px 16px 8px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.qa-statuses {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 8px;\n  padding: 0 16px 14px;\n}\n\n.qa-status {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 62px;\n  padding: 6px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 2px;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8.5px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  line-height: 1.15;\n  text-align: center;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.qa-status:hover {\n  background: var(--plan);\n  box-shadow: 2px 2px 0 var(--ink);\n}\n\n.qa-status.watching:hover {\n  background: var(--watch);\n}\n\n.qa-status.completed:hover {\n  background: var(--done);\n}\n\n.qa-status.onhold:hover {\n  background: var(--hold);\n}\n\n.qa-status.dropped:hover {\n  background: var(--drop);\n}\n\n.qa-status:focus-visible {\n  outline: 3px solid var(--accent);\n  outline-offset: 2px;\n}\n\n.qa-status.is-current {\n  background: var(--plan);\n}\n\n.qa-status.is-current.watching {\n  background: var(--watch);\n}\n\n.qa-status.is-current.completed {\n  background: var(--done);\n}\n\n.qa-status.is-current.onhold {\n  background: var(--hold);\n}\n\n.qa-status.is-current.dropped {\n  background: var(--drop);\n}\n\n.qa-current {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  padding: 1px 3px;\n  background: var(--ink);\n  color: var(--paper);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 5.5px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  line-height: 1.2;\n  text-transform: uppercase;\n}\n\n.qa-key {\n  position: absolute;\n  top: 4px;\n  left: 5px;\n  color: rgba(34, 31, 26, 0.45);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 6px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  line-height: 1;\n  text-transform: uppercase;\n}\n\n.qa-dot {\n  width: 9px;\n  height: 9px;\n  flex: 0 0 auto;\n  background: var(--plan);\n  border: 1px solid var(--ink);\n  border-radius: 50%;\n}\n\n.qa-status.watching .qa-dot {\n  background: var(--watch);\n}\n\n.qa-status.completed .qa-dot {\n  background: var(--done);\n}\n\n.qa-status.onhold .qa-dot {\n  background: var(--hold);\n}\n\n.qa-status.dropped .qa-dot {\n  background: var(--drop);\n}\n\n.qa-note {\n  padding: 0 16px 14px;\n  color: var(--dim);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.02em;\n  line-height: 1.5;\n}\n\n.qa-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 34px;\n  padding: 0 14px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 2px;\n  box-shadow: 2px 2px 0 var(--ink);\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  line-height: 1;\n  text-transform: uppercase;\n  cursor: pointer;\n}\n\n.qa-button.primary {\n  background: var(--accent);\n}\n\n.qa-button:hover,\n.qa-button:focus-visible {\n  background: var(--ink);\n  box-shadow: 2px 2px 0 var(--accent);\n  color: var(--paper);\n  outline: 0;\n}\n\n@media (max-width: 880px) {\n  .qa-toggle {\n    margin-left: auto;\n  }\n}\n\n@media (max-width: 620px) {\n  .qa-toggle-key,\n  .qa-action-key {\n    display: none;\n  }\n\n  .qa-action {\n    height: 28px;\n    padding: 0 7px;\n    font-size: 8px;\n  }\n\n  .qa-filter,\n  .qa-sort {\n    height: 28px;\n    margin-left: 8px;\n    padding: 0 7px;\n    font-size: 8px;\n  }\n\n  .qa-sort-state {\n    display: none;\n  }\n\n  .qa-panel {\n    width: calc(100vw - 20px);\n    max-height: 88vh;\n    border-radius: 6px;\n    box-shadow: 5px 5px 0 var(--ink);\n  }\n\n  .qa-head {\n    height: 32px;\n    padding: 0 10px;\n  }\n\n  .qa-search {\n    gap: 8px;\n    padding: 11px 12px;\n  }\n\n  .qa-search-mark {\n    width: 24px;\n    height: 24px;\n    font-size: 13px;\n  }\n\n  .qa-search input {\n    font-size: 16px;\n  }\n\n  .qa-result {\n    grid-template-columns: 40px minmax(0, 1fr);\n    gap: 9px;\n    padding: 6px 12px;\n  }\n\n  .qa-result-pick {\n    grid-template-columns: minmax(0, 1fr) auto 18px;\n    gap: 9px;\n  }\n\n  .qa-result.is-owned .qa-result-pick {\n    grid-template-columns: minmax(0, 1fr) auto;\n  }\n\n  .qa-result.is-owned .qa-result-score {\n    display: none;\n  }\n\n  .qa-owned-badge {\n    padding: 3px 5px;\n    font-size: 7px;\n  }\n\n  .qa-owned-badge-label {\n    font-size: 6px;\n  }\n\n  .qa-owned-badge-status {\n    font-size: 7px;\n  }\n\n  .qa-result img {\n    width: 40px;\n    height: 56px;\n  }\n\n  .qa-result-title {\n    font-size: 13px;\n  }\n\n  .qa-result-meta {\n    font-size: 7.5px;\n  }\n\n  .qa-result-score {\n    min-width: 38px;\n    padding: 2px 4px;\n    font-size: 8px;\n  }\n\n  .qa-result-plus {\n    width: 18px;\n    height: 18px;\n    font-size: 10px;\n  }\n\n  .qa-picked {\n    grid-template-columns: 52px minmax(0, 1fr);\n    gap: 11px;\n    padding: 12px;\n  }\n\n  .qa-picked img {\n    width: 52px;\n    height: 72px;\n  }\n\n  .qa-picked-title {\n    font-size: 16px;\n  }\n\n  .qa-picked-meta {\n    font-size: 8px;\n  }\n\n  .qa-owned-banner {\n    gap: 8px;\n    padding: 8px 12px;\n  }\n\n  .qa-owned-copy b {\n    font-size: 11px;\n  }\n\n  .qa-owned-copy span {\n    font-size: 7px;\n  }\n\n  .qa-label {\n    padding: 12px 12px 7px;\n  }\n\n  .qa-statuses {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 7px;\n    padding: 0 12px 12px;\n  }\n\n  .qa-status {\n    min-height: 48px;\n    flex-direction: row;\n    gap: 7px;\n    padding: 0 8px;\n    font-size: 8px;\n    text-align: left;\n  }\n\n  .qa-current {\n    display: none;\n  }\n\n  .qa-key {\n    display: none;\n  }\n\n  .qa-status:last-child {\n    grid-column: 1 / 3;\n  }\n\n  .qa-note {\n    padding: 0 12px 12px;\n    font-size: 7.5px;\n  }\n\n  .qa-hints {\n    gap: 10px;\n    padding: 8px 12px;\n    font-size: 7.5px;\n  }\n\n  .qa-section {\n    padding: 8px 12px 4px;\n  }\n\n  .qa-search-hint {\n    padding: 9px 12px 10px;\n    font-size: 7px;\n  }\n\n  .qa-help {\n    padding: 16px 12px 18px;\n  }\n\n  .qa-help-title {\n    font-size: 14px;\n  }\n\n  .qa-help-sub {\n    font-size: 7.5px;\n  }\n\n  .qa-keys {\n    gap: 8px 10px;\n    margin-top: 13px;\n  }\n\n  .qa-key-row {\n    gap: 6px;\n    font-size: 7px;\n  }\n\n  .qa-kbd {\n    min-width: 28px;\n    min-height: 20px;\n    padding: 2px 4px;\n    font-size: 7px;\n  }\n\n  .filters-open {\n    font-size: 8px;\n  }\n\n  .filters-summary {\n    margin: -10px 0 15px;\n    padding: 7px 8px;\n    font-size: 7px;\n  }\n\n  .qf-body {\n    padding: 13px 12px 7px;\n  }\n\n  .qf-chip {\n    padding: 4px 6px;\n    font-size: 7px;\n  }\n\n  .qf-actions {\n    padding: 10px 12px;\n  }\n\n  .qa-button {\n    min-height: 32px;\n    padding: 0 11px;\n    font-size: 8px;\n  }\n}\n\n\n@media (max-width: 400px) {\n  .qa-keys {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n\n.qf-checking {\n  padding: 7px 0 2px;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 7.5px;\n  letter-spacing: 0.03em;\n  line-height: 1.4;\n  text-transform: uppercase;\n}\n\n.qa-error {\n  padding: 0 16px 10px;\n  color: var(--accent);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8px;\n  letter-spacing: 0.02em;\n  line-height: 1.5;\n}\n\n.qa-status[disabled] {\n  cursor: progress;\n  opacity: 0.55;\n}\n\n.qa-filter:hover .qa-action-key,\n.qa-filter:focus-visible .qa-action-key,\n.qa-sort:hover .qa-action-key,\n.qa-sort:focus-visible .qa-action-key {\n  background: var(--paper);\n  color: var(--ink);\n}\n\n.qa-panel.qa-panel-filters {\n  width: min(1100px, calc(100vw - 40px));\n  max-height: min(90vh, 940px);\n}\n\n.qa-panel-filters .qa-head {\n  height: 42px;\n  padding: 0 16px;\n}\n\n.qa-panel-filters .qa-head-title {\n  gap: 9px;\n  font-size: 10px;\n}\n\n.qa-panel-filters .qa-close {\n  width: 28px;\n  height: 28px;\n  font-size: 18px;\n}\n\n.qa-panel-filters .qf-body {\n  display: grid;\n  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);\n  grid-template-areas:\n    \"intro intro\"\n    \"genres themes\"\n    \"demographics themes\"\n    \"type themes\"\n    \"visibility themes\";\n  column-gap: 30px;\n  row-gap: 17px;\n  align-content: start;\n  flex: 1;\n  min-height: 0;\n  padding: 22px 24px 14px;\n  overflow-y: auto;\n}\n\n.qa-panel-filters .qf-body.has-tags {\n  grid-template-areas:\n    \"intro intro\"\n    \"genres themes\"\n    \"tags themes\"\n    \"demographics themes\"\n    \"type themes\"\n    \"visibility themes\";\n}\n\n.qa-panel-filters .qf-intro {\n  grid-area: intro;\n  padding-bottom: 16px;\n  font-size: 9.5px;\n  line-height: 1.6;\n}\n\n.qa-panel-filters [data-filter-section=\"genres\"] {\n  grid-area: genres;\n}\n\n.qa-panel-filters [data-filter-section=\"tags\"] {\n  grid-area: tags;\n}\n\n.qa-panel-filters [data-filter-section=\"themes\"] {\n  grid-area: themes;\n}\n\n.qa-panel-filters [data-filter-section=\"demographics\"] {\n  grid-area: demographics;\n}\n\n.qa-panel-filters [data-filter-section=\"type\"] {\n  grid-area: type;\n}\n\n.qa-panel-filters [data-filter-section=\"visibility\"] {\n  grid-area: visibility;\n}\n\n.qa-panel-filters .qf-section {\n  margin-top: 0;\n}\n\n.qa-panel-filters .qf-section[hidden] {\n  display: none;\n}\n\n.qa-panel-filters .qf-label {\n  font-size: 9px;\n  letter-spacing: 0.1em;\n}\n\n.qa-panel-filters .qf-chips {\n  gap: 8px;\n  margin-top: 9px;\n}\n\n.qa-panel-filters .qf-chip {\n  gap: 6px;\n  padding: 7px 10px;\n  font-size: 10px;\n  letter-spacing: 0.02em;\n}\n\n.qa-panel-filters .qf-chip-count {\n  font-size: 8px;\n}\n\n.qa-panel-filters .qf-checking {\n  font-size: 8.5px;\n}\n\n.qa-panel-filters .qf-note {\n  margin-top: 12px;\n  padding-top: 10px;\n  font-size: 8.5px;\n}\n\n.qa-panel-filters .qf-actions {\n  padding: 14px 24px;\n}\n\n.qa-panel-filters .qf-actions .qa-button {\n  min-height: 36px;\n  padding: 0 18px;\n  font-size: 9.5px;\n}\n\n@media (max-width: 820px) {\n  .qa-panel.qa-panel-filters {\n    width: calc(100vw - 24px);\n  }\n\n  .qa-panel-filters .qf-body {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-areas:\n      \"intro\"\n      \"genres\"\n      \"themes\"\n      \"demographics\"\n      \"type\"\n      \"visibility\";\n    padding: 18px 16px 10px;\n  }\n\n  .qa-panel-filters .qf-body.has-tags {\n    grid-template-areas:\n      \"intro\"\n      \"genres\"\n      \"tags\"\n      \"themes\"\n      \"demographics\"\n      \"type\"\n      \"visibility\";\n  }\n\n  .qa-panel-filters .qf-chip {\n    font-size: 9.5px;\n    padding: 6px 9px;\n  }\n}\n\n@media (max-width: 620px) {\n  .qa-panel.qa-panel-filters {\n    top: 8px;\n    right: 8px;\n    bottom: 8px;\n    left: 8px;\n    width: auto;\n    max-height: none;\n    border-radius: 6px;\n    box-shadow: 4px 4px 0 var(--ink);\n    transform: none;\n    animation: qa-fade 160ms ease both;\n  }\n\n  .qa-panel-filters .qa-head {\n    height: 38px;\n    padding: 0 12px;\n  }\n\n  .qa-panel-filters .qf-body {\n    row-gap: 15px;\n    padding: 15px 12px 10px;\n  }\n\n  .qa-panel-filters .qf-intro {\n    font-size: 8.5px;\n  }\n\n  .qa-panel-filters .qf-label {\n    font-size: 8.5px;\n  }\n\n  .qa-panel-filters .qf-chip {\n    font-size: 9.5px;\n    padding: 6px 8px;\n  }\n\n  .qa-panel-filters .qf-chip-count {\n    font-size: 7.5px;\n  }\n\n  .qa-panel-filters .qf-actions {\n    padding: 10px 12px;\n  }\n\n  .qa-panel-filters .qf-actions .qa-button {\n    min-height: 34px;\n    padding: 0 13px;\n    font-size: 8.5px;\n  }\n}\n\n.qa-panel-filters .qa-head {\n  height: 44px;\n}\n\n.qa-panel-filters .qa-head-title {\n  font-size: 10.5px;\n}\n\n.qa-panel-filters .qa-close {\n  width: 30px;\n  height: 30px;\n  font-size: 19px;\n}\n\n.qa-panel-filters .qf-intro {\n  font-size: 10px;\n}\n\n.qa-panel-filters .qf-label {\n  font-size: 10px;\n}\n\n.qa-panel-filters .qf-chip {\n  padding: 9px 13px;\n  gap: 7px;\n  font-size: 12px;\n}\n\n.qa-panel-filters .qf-chip-count {\n  font-size: 9px;\n}\n\n.qa-panel-filters .qf-checking {\n  font-size: 9px;\n}\n\n.qa-panel-filters .qf-note {\n  font-size: 9px;\n}\n\n.qa-panel-filters .qf-actions .qa-button {\n  min-height: 38px;\n  padding: 0 20px;\n  font-size: 10px;\n}\n\n@media (max-width: 820px) {\n  .qa-panel-filters .qf-chip {\n    font-size: 11px;\n    padding: 8px 11px;\n  }\n}\n\n@media (max-width: 620px) {\n  .qa-panel-filters .qa-head {\n    height: 40px;\n  }\n\n  .qa-panel-filters .qf-intro {\n    font-size: 9.5px;\n  }\n\n  .qa-panel-filters .qf-label {\n    font-size: 9.5px;\n  }\n\n  .qa-panel-filters .qf-chip {\n    font-size: 11px;\n    padding: 8px 10px;\n  }\n\n  .qa-panel-filters .qf-chip-count {\n    font-size: 8.5px;\n  }\n\n  .qa-panel-filters .qf-note {\n    font-size: 9px;\n  }\n\n  .qa-panel-filters .qf-actions .qa-button {\n    min-height: 36px;\n    font-size: 9.5px;\n  }\n}\n\n.qa-panel {\n  width: min(960px, calc(100vw - 40px));\n  max-height: min(88vh, 900px);\n}\n\n.qa-head {\n  height: 44px;\n  padding: 0 16px;\n}\n\n.qa-head-title {\n  gap: 9px;\n  font-size: 10.5px;\n}\n\n.qa-close {\n  width: 30px;\n  height: 30px;\n  font-size: 19px;\n}\n\n.qa-search {\n  gap: 12px;\n  padding: 16px 20px;\n}\n\n.qa-search-mark {\n  width: 32px;\n  height: 32px;\n  font-size: 17px;\n}\n\n.qa-search input {\n  font-size: 20px;\n}\n\n.qa-results {\n  max-height: 460px;\n  padding: 6px 0;\n}\n\n.qa-result {\n  grid-template-columns: 58px minmax(0, 1fr);\n  gap: 14px;\n  padding: 10px 20px;\n}\n\n.qa-result-pick {\n  gap: 14px;\n}\n\n.qa-result img {\n  width: 58px;\n  height: 80px;\n}\n\n.qa-result-title {\n  font-size: 16px;\n}\n\n.qa-result-meta {\n  margin-top: 4px;\n  font-size: 9px;\n}\n\n.qa-result-score {\n  min-width: 52px;\n  padding: 4px 7px;\n  font-size: 10px;\n}\n\n.qa-result-plus {\n  width: 22px;\n  height: 22px;\n  font-size: 12px;\n}\n\n.qa-owned-badge {\n  min-width: 72px;\n  padding: 5px 8px;\n  font-size: 8.5px;\n}\n\n.qa-section {\n  padding: 10px 20px 6px;\n  font-size: 9px;\n}\n\n.qa-search-hint {\n  padding: 11px 20px 12px;\n  font-size: 9px;\n}\n\n.qa-hints {\n  padding: 10px 20px;\n  font-size: 9px;\n}\n\n.qa-help {\n  padding: 24px 20px 26px;\n}\n\n.qa-help-title {\n  font-size: 17px;\n}\n\n.qa-help-sub {\n  margin-top: 6px;\n  font-size: 9px;\n}\n\n.qa-keys {\n  gap: 10px 18px;\n  margin-top: 18px;\n}\n\n.qa-key-row {\n  gap: 9px;\n  font-size: 9px;\n}\n\n.qa-kbd {\n  min-width: 38px;\n  min-height: 24px;\n  padding: 3px 6px;\n  font-size: 9px;\n}\n\n.qa-empty {\n  padding: 44px 24px 46px;\n  font-size: 9px;\n}\n\n.qa-empty strong {\n  font-size: 16px;\n}\n\n.qa-picked {\n  grid-template-columns: 80px minmax(0, 1fr);\n  gap: 16px;\n  padding: 20px;\n}\n\n.qa-picked img {\n  width: 80px;\n  height: 110px;\n}\n\n.qa-picked-title {\n  font-size: 20px;\n}\n\n.qa-picked-meta {\n  margin-top: 6px;\n  font-size: 10px;\n}\n\n.qa-label {\n  padding: 16px 20px 9px;\n  font-size: 9px;\n}\n\n.qa-statuses {\n  gap: 9px;\n  padding: 0 20px 16px;\n}\n\n.qa-status {\n  min-height: 72px;\n  gap: 7px;\n  font-size: 10px;\n}\n\n.qa-current {\n  top: 5px;\n  right: 5px;\n  font-size: 6.5px;\n}\n\n.qa-note {\n  padding: 0 20px 16px;\n  font-size: 9px;\n}\n\n.qa-owned-banner {\n  gap: 12px;\n  padding: 12px 20px;\n}\n\n.qa-owned-check {\n  width: 26px;\n  height: 26px;\n  font-size: 14px;\n}\n\n.qa-owned-copy b {\n  font-size: 14px;\n}\n\n.qa-owned-copy span {\n  font-size: 9px;\n}\n\n.qa-button {\n  min-height: 38px;\n  padding: 0 16px;\n  font-size: 10px;\n}\n\n@media (max-width: 620px) {\n  .qa-panel {\n    top: 8px;\n    right: 8px;\n    bottom: 8px;\n    left: 8px;\n    width: auto;\n    max-height: none;\n    border-radius: 6px;\n    box-shadow: 4px 4px 0 var(--ink);\n    transform: none;\n    animation: qa-fade 160ms ease both;\n  }\n\n  .qa-head {\n    height: 40px;\n    padding: 0 12px;\n  }\n\n  .qa-search {\n    gap: 9px;\n    padding: 13px 12px;\n  }\n\n  .qa-search-mark {\n    width: 28px;\n    height: 28px;\n    font-size: 15px;\n  }\n\n  .qa-search input {\n    font-size: 18px;\n  }\n\n  .qa-step[data-step=\"search\"] {\n    flex: 1;\n    min-height: 0;\n  }\n\n  .qa-results {\n    flex: 1;\n    max-height: none;\n  }\n\n  .qa-result {\n    grid-template-columns: 46px minmax(0, 1fr);\n    gap: 10px;\n    padding: 8px 12px;\n  }\n\n  .qa-result-pick {\n    gap: 10px;\n  }\n\n  .qa-result img {\n    width: 46px;\n    height: 64px;\n  }\n\n  .qa-result-title {\n    font-size: 14px;\n  }\n\n  .qa-result-meta {\n    font-size: 8.5px;\n  }\n\n  .qa-result-score {\n    min-width: 44px;\n    padding: 3px 5px;\n    font-size: 9px;\n  }\n\n  .qa-owned-badge {\n    min-width: 66px;\n    padding: 4px 6px;\n    font-size: 8px;\n  }\n\n  .qa-section {\n    padding: 9px 12px 5px;\n    font-size: 8.5px;\n  }\n\n  .qa-search-hint {\n    padding: 10px 12px 11px;\n    font-size: 8.5px;\n  }\n\n  .qa-hints {\n    padding: 9px 12px;\n    font-size: 8.5px;\n  }\n\n  .qa-help {\n    padding: 20px 12px 22px;\n  }\n\n  .qa-help-title {\n    font-size: 16px;\n  }\n\n  .qa-keys {\n    gap: 9px 12px;\n    margin-top: 15px;\n  }\n\n  .qa-key-row {\n    gap: 7px;\n    font-size: 8.5px;\n  }\n\n  .qa-kbd {\n    min-width: 32px;\n    min-height: 22px;\n    font-size: 8.5px;\n  }\n\n  .qa-picked {\n    grid-template-columns: 64px minmax(0, 1fr);\n    gap: 12px;\n    padding: 14px 12px;\n  }\n\n  .qa-picked img {\n    width: 64px;\n    height: 88px;\n  }\n\n  .qa-picked-title {\n    font-size: 18px;\n  }\n\n  .qa-picked-meta {\n    font-size: 9px;\n  }\n\n  .qa-label {\n    padding: 13px 12px 7px;\n  }\n\n  .qa-statuses {\n    gap: 7px;\n    padding: 0 12px 12px;\n  }\n\n  .qa-status {\n    min-height: 60px;\n    font-size: 9px;\n  }\n\n  .qa-note {\n    padding: 0 12px 12px;\n    font-size: 8.5px;\n  }\n\n  .qa-owned-banner {\n    gap: 9px;\n    padding: 10px 12px;\n  }\n\n  .qa-owned-copy b {\n    font-size: 12px;\n  }\n\n  .qa-owned-copy span {\n    font-size: 8.5px;\n  }\n\n  .qa-button {\n    min-height: 36px;\n    padding: 0 12px;\n    font-size: 9.5px;\n  }\n}\n\n.qa-panel.qa-panel-sort {\n  width: min(760px, calc(100vw - 40px));\n  max-height: min(86vh, 820px);\n}\n\n.qa-panel-sort .qf-body {\n  flex: 1;\n  padding: 22px 24px 10px;\n}\n\n.qa-panel-sort .qf-intro {\n  font-size: 9.5px;\n}\n\n.qa-panel-sort .qf-label {\n  font-size: 10px;\n}\n\n.qa-panel-sort .qf-chips {\n  gap: 8px;\n  margin-top: 9px;\n}\n\n.qa-panel-sort .qf-chip {\n  padding: 8px 12px;\n  font-size: 11px;\n}\n\n.qa-panel-sort .qf-chip[disabled] {\n  box-shadow: none;\n  cursor: default;\n  opacity: 0.45;\n}\n\n.qa-panel-sort .qf-note {\n  font-size: 9px;\n}\n\n.qa-panel-sort .qf-actions {\n  padding: 14px 24px;\n}\n\n.qa-panel-sort .qf-actions .qa-button {\n  min-height: 36px;\n  padding: 0 18px;\n  font-size: 9.5px;\n}\n\n.qa-panel-sort .qa-step[data-step=\"sort\"] {\n  flex: 1;\n  min-height: 0;\n}\n\n@media (max-width: 620px) {\n  .qa-panel.qa-panel-sort {\n    top: 8px;\n    right: 8px;\n    bottom: 8px;\n    left: 8px;\n    width: auto;\n    max-height: none;\n    border-radius: 6px;\n    box-shadow: 4px 4px 0 var(--ink);\n    transform: none;\n    animation: qa-fade 160ms ease both;\n  }\n\n  .qa-panel-sort .qf-body {\n    padding: 15px 12px 8px;\n  }\n\n  .qa-panel-sort .qf-intro,\n  .qa-panel-sort .qf-label {\n    font-size: 9px;\n  }\n\n  .qa-panel-sort .qf-chip {\n    padding: 6px 8px;\n    font-size: 9.5px;\n  }\n\n  .qa-panel-sort .qf-actions {\n    padding: 10px 12px;\n  }\n\n  .qa-panel-sort .qf-actions .qa-button {\n    min-height: 34px;\n    font-size: 8.5px;\n  }\n}\n\n@media (max-width: 1120px) {\n  .qa-sort-state {\n    display: none;\n  }\n}\n\n.qa-status-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: stretch;\n  min-width: 0;\n}\n\n.qa-toolbar-actions {\n  display: flex;\n  align-items: center;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.qa-status-tabs .status-button.all_anime {\n  --tab-hue: var(--accent);\n}\n\n.qa-status-tabs .status-button.watching {\n  --tab-hue: var(--watch);\n}\n\n.qa-status-tabs .status-button.completed {\n  --tab-hue: var(--done);\n}\n\n.qa-status-tabs .status-button.onhold {\n  --tab-hue: var(--hold);\n}\n\n.qa-status-tabs .status-button.dropped {\n  --tab-hue: var(--drop);\n}\n\n.qa-status-tabs .status-button.plantowatch {\n  --tab-hue: var(--plan);\n}\n\n.status-menu .qa-tab-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 22px;\n  height: 17px;\n  padding: 0 5px;\n  margin-left: 6px;\n  background: var(--tab-hue, var(--card));\n  border: 1.5px solid var(--ink);\n  border-radius: 0;\n  color: var(--ink);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 8.5px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.status-menu .qa-tab-count[hidden] {\n  display: none;\n}\n\n.status-menu .status-button.on .qa-tab-count {\n  box-shadow: 0 0 0 1.5px var(--ink);\n}\n\n@media (max-width: 1120px) {\n  .status-menu .qa-tab-count {\n    min-width: 20px;\n    height: 16px;\n    margin-left: 4px;\n    padding: 0 4px;\n    font-size: 8px;\n  }\n}\n\n@media (max-width: 999px) {\n  .qa-toolbar-actions .qa-filter {\n    margin-left: 0;\n  }\n}\n\n@media (max-width: 720px) {\n  .status-menu .qa-tab-count {\n    min-width: 16px;\n    height: 14px;\n    margin-left: 2px;\n    padding: 0 3px;\n    font-size: 7px;\n    border-width: 1px;\n  }\n}\n\n@media (max-width: 540px) {\n  .qa-status-tabs,\n  .qa-toolbar-actions {\n    display: contents;\n  }\n\n  .qa-toolbar-actions .qa-filter {\n    margin-left: 8px !important;\n  }\n}\n\n@media (max-width: 380px) {\n  .qa-toolbar-actions .qa-filter,\n  .qa-toolbar-actions .qa-sort {\n    margin-left: 5px !important;\n    padding: 0 5px !important;\n  }\n\n  .qa-action {\n    padding: 0 6px !important;\n  }\n}\n\n@media (max-width: 374px) {\n  .qa-status-tabs {\n    display: flex;\n    flex: 1 1 100%;\n  }\n\n  .qa-toolbar-actions {\n    display: flex;\n    flex: 1 1 100%;\n  }\n\n  .qa-toolbar-actions .qa-filter {\n    margin-left: 0 !important;\n  }\n\n  .qa-toolbar-actions .qa-sort {\n    margin-left: 6px !important;\n  }\n}\n\n.list-table > tbody.qa-empty-row {\n  display: block !important;\n  grid-column: 1 / -1;\n  min-width: 0;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\n.list-table .qa-empty-line {\n  display: block;\n  width: 100%;\n}\n\n.list-table .qa-empty-cell {\n  display: block;\n  width: 100%;\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  border: 0;\n  text-align: center;\n}\n\n.list-table .qa-empty-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 210px;\n  padding: 40px 24px;\n  background: var(--card);\n  border: 2px solid var(--ink);\n  border-radius: 6px;\n  box-shadow: 4px 4px 0 var(--ink);\n  text-align: center;\n}\n\n.list-table .qa-empty-title {\n  color: var(--ink);\n  font-family: \"M PLUS Rounded 1c\", \"Hiragino Maru Gothic ProN\", \"Arial Rounded MT Bold\", sans-serif;\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0;\n  line-height: 1.25;\n}\n\n.list-table .qa-empty-hint {\n  max-width: 48ch;\n  color: var(--muted);\n  font-family: \"Space Mono\", Consolas, monospace;\n  font-size: 10px;\n  letter-spacing: 0.04em;\n  line-height: 1.6;\n  text-transform: uppercase;\n}\n\n@media (max-width: 720px) {\n  .list-table .qa-empty-card {\n    min-height: 180px;\n    padding: 28px 18px;\n  }\n\n  .list-table .qa-empty-title {\n    font-size: 19px;\n  }\n}\n\n@media (max-width: 540px) {\n  .list-table .qa-empty-card {\n    min-height: 160px;\n    padding: 24px 14px;\n    border-radius: 5px;\n    box-shadow: 3px 3px 0 var(--ink);\n  }\n\n  .list-table .qa-empty-title {\n    font-size: 17px;\n  }\n\n  .list-table .qa-empty-hint {\n    font-size: 9px;\n  }\n}\n";
  const SCRIPT_VERSION = "2.4.8";
  const path = location.pathname;
  const hubPath = path === '/' || path === '/index.html' || path === '/mal-css' || path.startsWith('/mal-css/');
  if (location.hostname === 'yisonpylkita.github.io' && hubPath) {
    document.documentElement.dataset.puniCleanVersion = SCRIPT_VERSION;
    window.__puniCleanUserscriptVersion = SCRIPT_VERSION;
    window.dispatchEvent(new CustomEvent('puni-clean:version', { detail: { version: SCRIPT_VERSION } }));
    return;
  }
  const body = document.body;
  if (body.dataset.owner !== '1' || body.dataset.work !== 'anime') return;
  if (getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() !== '#f1e4c8') return;

  if (OWNER_CSS) {
    const style = document.createElement('style');
    style.id = 'puni-clean-owner-style';
    style.textContent = OWNER_CSS;
    document.head.append(style);
  }

  const owner = body.dataset.ownerName || location.pathname.split('/').filter(Boolean)[1] || '';
  const user = encodeURIComponent(owner);

  const statuses = [
    { key: 'watching', label: 'Watching', hint: 'W', code: 1 },
    { key: 'completed', label: 'Completed', hint: 'C', code: 2 },
    { key: 'onhold', label: 'On hold', hint: 'H', code: 3 },
    { key: 'dropped', label: 'Dropped', hint: 'D', code: 4 },
    { key: 'plantowatch', label: 'Planned', hint: 'P', code: 6 }
  ];
  const statusLabels = Object.fromEntries(statuses.map((status) => [status.key, status.label]));
  const statusByNumber = { 1: 'watching', 2: 'completed', 3: 'onhold', 4: 'dropped', 6: 'plantowatch' };
  const statusCode = Object.fromEntries(statuses.map((status) => [status.key, status.code]));

  const GENRES = {
    Genres: [[1, 'Action'], [2, 'Adventure'], [5, 'Avant Garde'], [46, 'Award Winning'], [28, 'Boys Love'], [4, 'Comedy'], [8, 'Drama'], [10, 'Fantasy'], [26, 'Girls Love'], [47, 'Gourmet'], [14, 'Horror'], [7, 'Mystery'], [22, 'Romance'], [24, 'Sci-Fi'], [36, 'Slice of Life'], [30, 'Sports'], [37, 'Supernatural'], [41, 'Suspense']],
    Themes: [[50, 'Adult Cast'], [51, 'Anthropomorphic'], [52, 'CGDCT'], [53, 'Childcare'], [54, 'Combat Sports'], [81, 'Crossdressing'], [55, 'Delinquents'], [39, 'Detective'], [56, 'Educational'], [57, 'Gag Humor'], [58, 'Gore'], [35, 'Harem'], [59, 'High Stakes Game'], [13, 'Historical'], [60, 'Idols (Female)'], [61, 'Idols (Male)'], [62, 'Isekai'], [63, 'Iyashikei'], [64, 'Love Polygon'], [74, 'Love Status Quo'], [65, 'Magical Sex Shift'], [66, 'Mahou Shoujo'], [17, 'Martial Arts'], [18, 'Mecha'], [67, 'Medical'], [38, 'Military'], [19, 'Music'], [6, 'Mythology'], [68, 'Organized Crime'], [69, 'Otaku Culture'], [20, 'Parody'], [70, 'Performing Arts'], [71, 'Pets'], [40, 'Psychological'], [3, 'Racing'], [72, 'Reincarnation'], [73, 'Reverse Harem'], [21, 'Samurai'], [23, 'School'], [75, 'Showbiz'], [29, 'Space'], [11, 'Strategy Game'], [31, 'Super Power'], [76, 'Survival'], [77, 'Team Sports'], [78, 'Time Travel'], [82, 'Urban Fantasy'], [32, 'Vampire'], [79, 'Video Game'], [83, 'Villainess'], [80, 'Visual Arts'], [48, 'Workplace']],
    Demographics: [[43, 'Josei'], [15, 'Kids'], [42, 'Seinen'], [25, 'Shoujo'], [27, 'Shounen']]
  };
  const TYPE_IDS = { TV: 1, OVA: 2, Movie: 3, Special: 4, ONA: 5, Music: 6 };
  const TYPE_ORDER = ['TV', 'Movie', 'OVA', 'ONA', 'Special'];
  const typeCategory = (type) => (type === 'TV Special' ? 'Special' : type);

  const nameById = new Map();
  [...GENRES.Genres, ...GENRES.Demographics, ...GENRES.Themes].forEach(([id, name]) => nameById.set(Number(id), name));
  const themeIds = new Set(GENRES.Themes.map(([id]) => Number(id)));
  const HENTAI_GENRE = 12;
  const HENTAI_LABEL = '18+ / Hentai';
  nameById.set(HENTAI_GENRE, HENTAI_LABEL);
  const LEGACY_ADDED_AT = {"64":1795359835,"79":1795359835,"120":1795359835,"121":1795359835,"157":1795359835,"403":1795359835,"488":1795359835,"855":1795359835,"877":1795359835,"1303":1795359835,"1519":1795359835,"1722":1795359835,"2404":1795359835,"2418":1795359835,"2605":1795359835,"2963":1795359835,"3011":1795359835,"3089":1795359835,"3229":1795359835,"3667":1795359835,"3702":1795359835,"3958":1795359835,"4181":1795359835,"4720":1795359835,"4725":1795359835,"5030":1795359835,"5060":1795359835,"5112":1795359835,"5734":1795359835,"5958":1795359835,"6030":1795359835,"6045":1795359835,"6205":1795359835,"6573":1795359835,"6574":1795359835,"6893":1795359835,"6973":1795359835,"7054":1795359835,"7338":1795359835,"7592":1795359835,"7674":1795359835,"8086":1795359835,"8129":1795359835,"8425":1795359835,"8676":1795359835,"8795":1795359835,"8876":1795359835,"8915":1795359835,"9213":1795359835,"9289":1795359835,"9989":1795359835,"10012":1795359835,"10155":1795359835,"10162":1795359835,"10163":1795359835,"10187":1795359835,"10213":1795359835,"10216":1795359835,"10278":1795359835,"10357":1795359835,"10396":1795359835,"10456":1795359835,"10464":1795359835,"10490":1795359835,"10568":1795359835,"10711":1795359835,"10779":1795359835,"11013":1795359835,"11079":1795359835,"11179":1795359835,"11433":1795359835,"11665":1795359835,"11703":1795359835,"11769":1795359835,"11843":1795359835,"12175":1795359835,"12317":1795359835,"12445":1795359835,"12611":1795359835,"12679":1795359835,"13333":1795359835,"13367":1795359835,"13663":1795359835,"14045":1795359835,"14227":1795359835,"14289":1795359835,"14513":1795359835,"14515":1795359835,"14827":1795359835,"15037":1795359835,"15051":1795359835,"15109":1795359835,"15119":1795359835,"15125":1795359835,"15379":1795359835,"15687":1795359835,"16011":1795359835,"16067":1795359835,"16157":1795359835,"16397":1795359835,"16512":1795359835,"16732":1795359835,"16910":1795359835,"17082":1795359835,"17247":1795359835,"17397":1795359835,"17505":1795359835,"17513":1795359835,"17549":1795359835,"17831":1795359835,"17909":1795359835,"18153":1795359835,"18495":1795359835,"19151":1795359835,"19365":1795359835,"20033":1795359835,"20555":1795359835};

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const typeLabel = (type) => {
    const map = { TV: 'TV', TV_SHORT: 'TV Short', MOVIE: 'Movie', SPECIAL: 'Special', OVA: 'OVA', ONA: 'ONA', MUSIC: 'Music' };
    return map[type] || type || 'Anime';
  };
  const scoreText = (score) => (typeof score === 'number' ? score.toFixed(2) : score || 'N/A');
  const parseReleaseDate = (value) => {
    const text = String(value || '');
    const short = text.match(/^(\d{2})-(\d{2})-(\d{2,4})$/);
    const long = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    let day;
    let month;
    let year;
    if (short) {
      day = Number(short[1]);
      month = Number(short[2]);
      year = Number(short[3]);
      if (short[3].length === 2) year += year < 30 ? 2000 : 1900;
    } else if (long) {
      year = Number(long[1]);
      month = Number(long[2]);
      day = Number(long[3]);
    } else {
      return null;
    }
    if (!day || !month || !year) return null;
    return Date.UTC(year, month - 1, day);
  };
  const parseYear = (value) => {
    const stamp = parseReleaseDate(value);
    return stamp ? new Date(stamp).getUTCFullYear() : null;
  };

  const library = new Map();
  let libraryReady = false;
  let libraryPromise = null;
  let librarySize = 0;
  const libraryCacheKey = `puni-library:${owner}`;
  const libraryCacheTtl = 5 * 60 * 1000;
  let libraryCacheSavedAt = 0;
  let tableObserver = null;
  let takeOverActive = false;
  let nativeRetired = false;
  let takeOverRun = 0;
  let filteredViewRun = 0;

  const readLibraryCache = () => {
    try {
      const cached = JSON.parse(localStorage.getItem(libraryCacheKey) || 'null');
      if (!cached || cached.version !== 1 || !Array.isArray(cached.items)) return null;
      return cached;
    } catch {
      return null;
    }
  };

  const writeLibraryCache = (savedAt = Date.now()) => {
    if (!library.size) return;
    try {
      localStorage.setItem(libraryCacheKey, JSON.stringify({
        version: 1,
        savedAt,
        items: [...library.entries()]
      }));
    } catch {
      return;
    }
  };

  const restoreLibraryCache = (cached) => {
    library.clear();
    for (const pair of cached.items) {
      if (!Array.isArray(pair) || pair.length < 2) continue;
      const id = Number(pair[0]);
      const entry = pair[1];
      if (!id || !entry || !statusLabels[entry.status]) continue;
      library.set(id, {
        ...entry,
        genres: Array.isArray(entry.genres) ? entry.genres : [],
        tags: Array.isArray(entry.tags) ? entry.tags : [],
        url: entry.url || `/anime/${id}/`
      });
    }
    librarySize = library.size;
    libraryCacheSavedAt = Number(cached.savedAt) || 0;
    return library.size > 0;
  };

  const parseItems = (items) => {
    for (const item of items) {
      const id = Number(item.anime_id);
      const key = statusByNumber[item.status];
      if (!id || !key) continue;
      const genreIds = [...(item.genres || []), ...(item.demographics || [])]
        .map((genre) => Number(genre.id))
        .filter(Boolean);
      const createdAt = Number(item.created_at) || 0;
      const updatedAt = Number(item.updated_at) || 0;
      const legacyAddedAt = LEGACY_ADDED_AT?.[id] || 0;
      const addedAt = createdAt || legacyAddedAt || updatedAt;
      library.set(id, {
        status: key,
        watched: Number(item.num_watched_episodes) || 0,
        total: Number(item.anime_num_episodes) || 0,
        title: item.title_localized || item.anime_title_eng || item.anime_title || '',
        image: item.anime_image_path || '',
        url: item.anime_url || `/anime/${id}/`,
        type: item.anime_media_type_string || '',
        score: typeof item.anime_score_val === 'number' ? item.anime_score_val : null,
        myScore: Number(item.score) || 0,
        year: parseYear(item.anime_start_date_string),
        releaseDate: parseReleaseDate(item.anime_start_date_string),
        airingStatus: Number(item.anime_airing_status) || 0,
        createdAt,
        updatedAt,
        addedAt,
        addedAtSource: createdAt ? 'created' : ((legacyAddedAt || updatedAt) ? 'import' : 'unknown'),
        genres: genreIds,
        tags: String(item.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean)
      });
    }
    librarySize = library.size;
  };

  const loadLibrary = () => {
    if (libraryPromise) return libraryPromise;
    const savedCache = readLibraryCache();
    const hasCache = savedCache ? restoreLibraryCache(savedCache) : false;
    if (hasCache && Date.now() - libraryCacheSavedAt < libraryCacheTtl) {
      libraryReady = true;
      libraryPromise = Promise.resolve();
      updateLibraryViews();
      return libraryPromise;
    }
    const params = new URLSearchParams(location.search);
    const isAll = !params.get('status') || params.get('status') === '7';
    const fetchPage = async (offset) => {
      try {
        const response = await fetch(`/animelist/${user}/load.json?offset=${offset}&status=7`, { credentials: 'same-origin' });
        if (!response.ok) return null;
        const data = await response.json();
        if (Array.isArray(data)) return data;
        return Array.isArray(data?.items) ? data.items : null;
      } catch {
        return null;
      }
    };
    libraryPromise = (async () => {
      if (hasCache) {
        libraryReady = true;
        updateLibraryViews();
      }
      const [firstPage, secondPage] = await Promise.all([fetchPage(0), fetchPage(300)]);
      let failed = firstPage === null || secondPage === null;
      const freshItems = [...(firstPage || []), ...(secondPage || [])];
      let offset = 600;
      if (!failed && firstPage.length === 300 && secondPage.length === 300) {
        for (let page = 0; page < 38; page += 1) {
          const nextItems = await fetchPage(offset);
          if (nextItems === null) {
            failed = true;
            break;
          }
          if (!nextItems.length) break;
          freshItems.push(...nextItems);
          offset += nextItems.length;
          if (nextItems.length < 300) break;
        }
      }
      if (!failed && (!hasCache || freshItems.length)) {
        library.clear();
        parseItems(freshItems);
        if (library.size) writeLibraryCache();
      } else if (!library.size && isAll) {
        let initial = [];
        try {
          initial = JSON.parse(document.querySelector('.list-table')?.dataset.items || '[]');
        } catch {
          initial = [];
        }
        parseItems(initial);
      }
      libraryReady = true;
      updateLibraryViews();
    })();
    return libraryPromise;
  };

  const toolbar = document.querySelector('.status-menu');
  if (!toolbar) return;

  const statusButtons = [...toolbar.querySelectorAll('.status-button')];
  const statusTabKeys = new Map();
  const statusTabLabels = new Map();
  const statusTabKey = (tab) => {
    if (tab.classList.contains('all_anime')) return 'all';
    const match = statuses.find((status) => tab.classList.contains(status.key));
    return match ? match.key : '';
  };
  const statusTabsWrap = document.createElement('div');
  statusTabsWrap.className = 'qa-status-tabs';
  if (statusButtons[0]) statusButtons[0].before(statusTabsWrap);
  else toolbar.prepend(statusTabsWrap);
  statusButtons.forEach((tab) => {
    const key = statusTabKey(tab);
    statusTabKeys.set(tab, key);
    statusTabLabels.set(tab, tab.textContent.trim());
    const badge = document.createElement('span');
    badge.className = 'qa-tab-count';
    badge.dataset.statusCount = key;
    badge.hidden = true;
    badge.setAttribute('aria-hidden', 'true');
    tab.append(badge);
    statusTabsWrap.append(tab);
  });

  const filterButton = document.createElement('button');
  filterButton.type = 'button';
  filterButton.className = 'qa-filter';
  filterButton.innerHTML = '<span class="qa-action-key">f</span>Filters<span class="filters-count" id="filters-count" hidden></span>';
  const filterButtonCount = filterButton.querySelector('#filters-count');

  const sortButton = document.createElement('button');
  sortButton.type = 'button';
  sortButton.className = 'qa-sort';
  sortButton.innerHTML = '<span class="qa-action-key">s</span>Sort<span class="qa-sort-state" id="qa-sort-state"></span>';
  const sortButtonState = sortButton.querySelector('#qa-sort-state');

  const searchButton = document.createElement('button');
  searchButton.type = 'button';
  searchButton.className = 'qa-action palette';
  searchButton.innerHTML = '<span class="qa-action-key">/</span><span>Search / add</span>';

  const actionGroup = document.createElement('div');
  actionGroup.className = 'qa-actions';
  actionGroup.append(searchButton);

  const toolbarActions = document.createElement('div');
  toolbarActions.className = 'qa-toolbar-actions';
  toolbarActions.append(filterButton, sortButton, actionGroup);

  const searchContainer = toolbar.querySelector('.search-container');
  if (searchContainer) searchContainer.after(toolbarActions);
  else toolbar.append(toolbarActions);

  const backdrop = document.createElement('div');
  backdrop.className = 'qa-backdrop';
  backdrop.hidden = true;

  const panel = document.createElement('div');
  panel.id = 'quick-add-panel';
  panel.className = 'qa-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Search anime');
  panel.innerHTML = `
    <div class="qa-head">
      <span class="qa-head-title" id="qa-title">Search</span>
      <span class="qa-head-right">
        <button type="button" class="qa-close" aria-label="Close panel">&times;</button>
      </span>
    </div>
    <div class="qa-step" data-step="search">
      <div class="qa-search">
        <span class="qa-search-mark">+</span>
        <input type="text" id="qa-input" placeholder="Search your list or MAL&hellip;" autocomplete="off" spellcheck="false" aria-label="Search your list or MyAnimeList">
      </div>
      <div class="qa-results" id="qa-results" role="listbox" aria-label="Search results"></div>
      <div class="qa-hints"><span>Type to search</span><span class="qa-hints-end"><b>Esc</b> Close</span></div>
    </div>
    <div class="qa-step" data-step="confirm" hidden>
      <div class="qa-picked">
        <a class="qa-picked-cover" id="qa-picked-link" href="#" target="_blank" rel="noopener" aria-label="Open on MyAnimeList">
          <img id="qa-picked-img" alt="">
        </a>
        <div>
          <div class="qa-picked-title" id="qa-picked-title"></div>
          <div class="qa-picked-meta" id="qa-picked-meta"></div>
        </div>
      </div>
      <div class="qa-owned-banner" id="qa-owned-banner" hidden>
        <span class="qa-owned-check">&#10003;</span>
        <span class="qa-owned-copy">
          <b id="qa-owned-status"></b>
          <span id="qa-owned-detail"></span>
        </span>
      </div>
      <div class="qa-label" id="qa-label">Add as</div>
      <div class="qa-statuses" id="qa-statuses"></div>
      <div class="qa-error" id="qa-error" hidden></div>
      <div class="qa-note" id="qa-note"></div>
      <div class="qa-hints"><span class="qa-back">Back</span><span class="qa-hints-end"><b>Esc</b> Close</span></div>
    </div>
    <div class="qa-step" data-step="filters" hidden>
      <div class="qf-body">
        <div class="qf-intro">Only filters present in your collection are shown. Click a chip to include it, click again to exclude it, click again to clear. Included genres, themes, tags and demographics match any; excluded ones remove matches; type is one choice.</div>
        <div class="qf-section" data-filter-section="genres">
          <div class="qf-label">Genres</div>
          <div class="qf-chips" id="qf-genres"></div>
        </div>
        <div class="qf-section" data-filter-section="tags" hidden>
          <div class="qf-label">Tags</div>
          <div class="qf-chips" id="qf-tags"></div>
        </div>
        <div class="qf-section" data-filter-section="themes">
          <div class="qf-label">Themes</div>
          <div class="qf-chips" id="qf-themes"></div>
          <div class="qf-checking" id="qf-checking">Checking your themes&hellip;</div>
        </div>
        <div class="qf-section" data-filter-section="demographics">
          <div class="qf-label">Demographics</div>
          <div class="qf-chips" id="qf-demographics"></div>
        </div>
        <div class="qf-section" data-filter-section="type">
          <div class="qf-label">Type</div>
          <div class="qf-chips" id="qf-types"></div>
        </div>
        <div class="qf-section" data-filter-section="visibility">
          <div class="qf-label">Visibility</div>
          <div class="qf-chips" id="qf-visibility"></div>
          <div class="qf-note">18+ / Hentai entries are hidden by default. Click the chip to include them, click again to exclude them, click again to clear.</div>
        </div>
      </div>
      <div class="qf-actions">
        <button type="button" class="qa-button" id="qf-clear">Clear all</button>
        <button type="button" class="qa-button primary" id="qf-apply">Apply filters</button>
      </div>
    </div>
    <div class="qa-step" data-step="sort" hidden>
      <div class="qf-body">
        <div class="qf-intro">Sort the current view. Filters still narrow the collection first.</div>
        <div class="qf-section">
          <div class="qf-label">Sort by</div>
          <div class="qf-chips" id="qs-fields"></div>
        </div>
        <div class="qf-section">
          <div class="qf-label">Direction</div>
          <div class="qf-chips" id="qs-directions"></div>
        </div>
        <div class="qf-note">Release date uses MAL's anime start date; not-yet-aired titles go last. Added uses the list creation date, or the bulk-import update time when MAL has no creation date. Last changed uses the last list edit, not a status-change history.</div>
      </div>
      <div class="qf-actions">
        <button type="button" class="qa-button" id="qs-reset">Default order</button>
        <button type="button" class="qa-button primary" id="qs-apply">Apply sort</button>
      </div>
    </div>`;

  document.body.append(backdrop, panel);

  const titleEl = panel.querySelector('#qa-title');
  const input = panel.querySelector('#qa-input');
  const results = panel.querySelector('#qa-results');
  const statusWrap = panel.querySelector('#qa-statuses');
  const note = panel.querySelector('#qa-note');
  const errorEl = panel.querySelector('#qa-error');
  const label = panel.querySelector('#qa-label');
  const banner = panel.querySelector('#qa-owned-banner');
  const bannerDetail = panel.querySelector('#qa-owned-detail');
  const pickedLink = panel.querySelector('#qa-picked-link');
  const steps = [...panel.querySelectorAll('.qa-step')];
  const qfGenreWrap = panel.querySelector('#qf-genres');
  const qfTagWrap = panel.querySelector('#qf-tags');
  const qfTagsSection = qfTagWrap?.closest('.qf-section');
  const qfBody = panel.querySelector('.qa-step[data-step="filters"] .qf-body');
  const qfThemeWrap = panel.querySelector('#qf-themes');
  const qfDemoWrap = panel.querySelector('#qf-demographics');
  const qfTypeWrap = panel.querySelector('#qf-types');
  const qfVisibilityWrap = panel.querySelector('#qf-visibility');
  const qfChecking = panel.querySelector('#qf-checking');
  const qfApply = panel.querySelector('#qf-apply');
  const qfClear = panel.querySelector('#qf-clear');
  const qsFieldWrap = panel.querySelector('#qs-fields');
  const qsDirectionWrap = panel.querySelector('#qs-directions');
  const qsApply = panel.querySelector('#qs-apply');
  const qsReset = panel.querySelector('#qs-reset');

  let picked = null;
  let currentRows = [];
  let lastTrigger = searchButton;
  let remoteRows = [];
  let remoteTimer = 0;
  let remoteAbort = null;
  let remoteSeq = 0;
  let busy = false;
  let confirmToken = 0;
  let searchScroll = 0;

  const episodeCache = new Map();
  const themeCacheKey = () => `puni-themes:${owner}:${library.size}`;
  const themeMemberCache = new Map();
  const themeMemberPromises = new Map();
  const themeMemberKey = (id) => `puni-theme-members:${owner}:${library.size}:${id}`;
  const THEME_MAX_PAGES = 40;
  const THEME_PROBE_ATTEMPTS = 4;
  const THEME_PROBE_DELAYS = [200, 500, 1000];
  const THEME_PROBE_WORKERS = 3;
  const THEME_CHECK_FAILED_TEXT = 'Theme check failed. Close and reopen Filters to retry.';
  let themeMembershipFailed = false;
  let themeMatches = null;
  let themeCheckPromise = null;
  let themeCheckFailed = false;

  const parseFilterState = (params = new URLSearchParams(location.search)) => {
    const state = {
      genres: new Set(),
      themes: new Set(),
      tags: new Set(),
      type: '',
      excludedGenres: new Set(),
      excludedThemes: new Set(),
      excludedTags: new Set(),
      excludedType: ''
    };
    const addGenre = (rawId, included) => {
      const id = Number(rawId);
      if (!id) return;
      if (themeIds.has(id)) (included ? state.themes : state.excludedThemes).add(id);
      else (included ? state.genres : state.excludedGenres).add(id);
    };
    params.getAll('genre').forEach((rawId) => addGenre(rawId, true));
    params.getAll('exclude_genre').forEach((rawId) => addGenre(rawId, false));
    params.getAll('tag').forEach((tag) => {
      const value = String(tag).trim();
      if (value) state.tags.add(value);
    });
    params.getAll('exclude_tag').forEach((tag) => {
      const value = String(tag).trim();
      if (value) state.excludedTags.add(value);
    });
    const typeFromParam = (value) => {
      const numeric = Number(value);
      return Object.keys(TYPE_IDS).find((name) => TYPE_IDS[name] === numeric) || '';
    };
    state.type = typeFromParam(params.get('type'));
    state.excludedType = typeFromParam(params.get('exclude_type'));
    if (params.get('adult') === '1') state.genres.add(HENTAI_GENRE);
    if (params.get('exclude_adult') === '1') state.excludedGenres.add(HENTAI_GENRE);
    if (state.excludedGenres.has(HENTAI_GENRE)) state.genres.delete(HENTAI_GENRE);
    return state;
  };
  const filterState = parseFilterState();
  let filterDraft = null;
  const cloneFilterState = (state) => ({
    genres: new Set(state.genres),
    themes: new Set(state.themes),
    tags: new Set(state.tags),
    type: state.type,
    excludedGenres: new Set(state.excludedGenres),
    excludedThemes: new Set(state.excludedThemes),
    excludedTags: new Set(state.excludedTags),
    excludedType: state.excludedType
  });
  const setFilterState = (target, source) => {
    target.genres.clear();
    source.genres.forEach((id) => target.genres.add(id));
    target.themes.clear();
    source.themes.forEach((id) => target.themes.add(id));
    target.tags.clear();
    source.tags.forEach((tag) => target.tags.add(tag));
    target.type = source.type;
    target.excludedGenres.clear();
    source.excludedGenres.forEach((id) => target.excludedGenres.add(id));
    target.excludedThemes.clear();
    source.excludedThemes.forEach((id) => target.excludedThemes.add(id));
    target.excludedTags.clear();
    source.excludedTags.forEach((tag) => target.excludedTags.add(tag));
    target.excludedType = source.excludedType;
    if (target.excludedGenres.has(HENTAI_GENRE)) target.genres.delete(HENTAI_GENRE);
  };
  const clearFilterState = (state) => {
    state.genres.clear();
    state.themes.clear();
    state.tags.clear();
    state.type = '';
    state.excludedGenres.clear();
    state.excludedThemes.clear();
    state.excludedTags.clear();
    state.excludedType = '';
  };
  const syncFilterStateFromLocation = () => {
    setFilterState(filterState, parseFilterState());
  };
  const showsAdult = (state = filterState) => state.genres.has(HENTAI_GENRE) && !state.excludedGenres.has(HENTAI_GENRE);
  const hasClientOnlyFilters = () => Boolean(
    filterState.genres.has(HENTAI_GENRE) ||
    filterState.tags.size ||
    filterState.excludedGenres.size ||
    filterState.excludedThemes.size ||
    filterState.excludedTags.size ||
    filterState.excludedType
  );
  const hasActiveFilters = () => Boolean(
    filterState.genres.size ||
    filterState.themes.size ||
    filterState.tags.size ||
    filterState.type ||
    filterState.excludedGenres.size ||
    filterState.excludedThemes.size ||
    filterState.excludedTags.size ||
    filterState.excludedType
  );

  const visibleLibrary = (state = filterState) => [...library.values()].filter((entry) => showsAdult(state) || !entry.genres.includes(HENTAI_GENRE));
  const hentaiCount = () => [...library.values()].filter((entry) => entry.genres.includes(HENTAI_GENRE)).length;
  const genreCountMap = (state = filterState) => {
    const counts = new Map();
    visibleLibrary(state).forEach((entry) => entry.genres.forEach((id) => counts.set(id, (counts.get(id) || 0) + 1)));
    return counts;
  };
  const typeCountMap = (state = filterState) => {
    const counts = new Map();
    visibleLibrary(state).forEach((entry) => {
      const name = typeCategory(entry.type);
      if (TYPE_IDS[name]) counts.set(name, (counts.get(name) || 0) + 1);
    });
    return counts;
  };
  const libraryStatusCounts = () => {
    const counts = { all: 0 };
    statuses.forEach((status) => { counts[status.key] = 0; });
    visibleLibrary().forEach((entry) => {
      counts.all += 1;
      if (counts[entry.status] !== undefined) counts[entry.status] += 1;
    });
    return counts;
  };

  const sortFields = [
    { key: 'default', label: 'Default order' },
    { key: 'release', label: 'Release date' },
    { key: 'added', label: 'Added to library' },
    { key: 'updated', label: 'Last changed' },
    { key: 'title', label: 'Title' },
    { key: 'score', label: 'MAL score' },
    { key: 'myScore', label: 'My score' },
    { key: 'progress', label: 'Progress' },
    { key: 'episodes', label: 'Episodes' }
  ];
  const sortDefaults = {
    release: 'desc',
    added: 'desc',
    updated: 'desc',
    title: 'asc',
    score: 'desc',
    myScore: 'desc',
    progress: 'desc',
    episodes: 'desc'
  };
  const sortShort = {
    release: 'Release',
    added: 'Added',
    updated: 'Changed',
    title: 'Title',
    score: 'MAL',
    myScore: 'Mine',
    progress: 'Progress',
    episodes: 'Eps'
  };
  const sortStorageKey = `puni-clean-sort:${owner}`;
  const readStoredSort = () => {
    try {
      const storedSort = JSON.parse(sessionStorage.getItem(sortStorageKey) || 'null');
      if (storedSort && sortFields.some((field) => field.key === storedSort.key) && (storedSort.direction === 'asc' || storedSort.direction === 'desc')) {
        const normalized = { key: storedSort.key, direction: storedSort.key === 'default' ? 'desc' : storedSort.direction };
        if (storedSort.key === 'default' && storedSort.direction !== normalized.direction) {
          try {
            sessionStorage.setItem(sortStorageKey, JSON.stringify(normalized));
          } catch {
          }
        }
        return normalized;
      }
    } catch {
      return { key: 'default', direction: 'desc' };
    }
    return { key: 'default', direction: 'desc' };
  };
  let sortState = readStoredSort();
  let sortDraft = { ...sortState };

  let filterSummary = null;
  let filterSummaryChips = null;
  let filterSummaryCount = null;

  const showStep = (name) => {
    steps.forEach((step) => { step.hidden = step.dataset.step !== name; });
    if (name === 'search') window.setTimeout(() => input.focus(), 0);
    if (name === 'filters') window.setTimeout(() => {
      const target = panel.querySelector('.qa-step[data-step="filters"] .qf-chip.is-on') || panel.querySelector('.qa-step[data-step="filters"] .qf-chip');
      if (target) target.focus();
    }, 0);
    if (name === 'sort') window.setTimeout(() => {
      const target = panel.querySelector('.qa-step[data-step="sort"] .qf-chip.is-on') || panel.querySelector('.qa-step[data-step="sort"] .qf-chip');
      if (target) target.focus();
    }, 0);
  };

  const openShell = (trigger) => {
    lastTrigger = trigger;
    backdrop.hidden = false;
    panel.hidden = false;
    document.documentElement.classList.add('qa-locked');
  };

  const setSearchMode = () => {
    panel.classList.remove('qa-panel-filters');
    panel.classList.remove('qa-panel-sort');
    titleEl.textContent = 'Search & add';
    panel.setAttribute('aria-label', 'Search and add anime');
    input.placeholder = 'Search your list or MAL…';
  };

  const openSearch = (q = '') => {
    filterDraft = null;
    openShell(searchButton);
    setSearchMode();
    input.value = q;
    searchScroll = 0;
    render(q);
    showStep('search');
    window.setTimeout(() => {
      input.focus();
      if (q) input.select();
    }, 0);
    loadLibrary();
  };

  const resetPanelState = () => {
    filterDraft = null;
    backdrop.hidden = true;
    panel.hidden = true;
    document.documentElement.classList.remove('qa-locked');
    remoteAbort?.abort();
  };

  const close = () => {
    resetPanelState();
    if (lastTrigger) lastTrigger.focus();
  };

  const animePageUrl = (id, url) => {
    if (url) {
      if (/^https?:\/\//i.test(url)) return url;
      if (url.startsWith('/')) return `https://myanimelist.net${url}`;
    }
    return `https://myanimelist.net/anime/${id}/`;
  };

  const localAnime = (id, entry) => ({
    id,
    name: entry.title,
    img: entry.image,
    url: entry.url || `/anime/${id}/`,
    type: entry.type,
    year: entry.year,
    eps: entry.total,
    score: entry.score
  });

  const localResult = (id, entry) => ({ kind: 'local', anime: localAnime(id, entry), owned: entry });

  const matchTokens = (haystack, tokens) => tokens.every((token) => haystack.includes(token));
  const sortByPrefix = (needle) => (a, b) => {
    const aStart = a.haystack.startsWith(needle) ? 1 : 0;
    const bStart = b.haystack.startsWith(needle) ? 1 : 0;
    return bStart - aStart;
  };

  const searchLocal = (q) => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    const tokens = needle.split(/\s+/).filter(Boolean);
    return [...library.entries()]
      .map(([id, entry]) => ({ id, entry, haystack: entry.title.toLowerCase() }))
      .filter(({ haystack }) => matchTokens(haystack, tokens))
      .sort(sortByPrefix(needle))
      .slice(0, 4)
      .map(({ id, entry }) => localResult(id, entry));
  };

  const searchRemote = (q) => {
    const query = q.trim();
    remoteRows = [];
    if (query.length < 3) {
      remoteSeq += 1;
      remoteAbort?.abort();
      return;
    }
    const seq = ++remoteSeq;
    clearTimeout(remoteTimer);
    remoteAbort?.abort();
    remoteTimer = window.setTimeout(async () => {
      const controller = new AbortController();
      remoteAbort = controller;
      try {
        const response = await fetch(`/search/prefix.json?type=anime&keyword=${encodeURIComponent(query)}&v=1`, {
          credentials: 'same-origin',
          signal: controller.signal
        });
        if (!response.ok) throw new Error('search failed');
        const data = await response.json();
        if (seq !== remoteSeq) return;
        const items = (data.categories || []).find((category) => category.type === 'anime')?.items || [];
        remoteRows = items.map((item) => ({
          id: Number(item.id),
          name: item.name || '',
          img: item.image_url || '',
          type: item.payload?.media_type || '',
          year: item.payload?.start_year || 0,
          score: item.payload?.score || 'N/A',
          eps: 0
        })).filter((anime) => anime.id);
        renderResults(query);
      } catch (error) {
        if (error.name !== 'AbortError' && seq === remoteSeq) {
          remoteRows = [];
          renderResults(query);
        }
      }
    }, 280);
  };

  const helpMarkup = () => {
    const key = (label) => `<kbd class="qa-kbd">${esc(label)}</kbd>`;
    const count = libraryReady ? `${library.size} titles in your library.` : 'Loading your library…';
    return `
      <div class="qa-help">
        <div class="qa-help-title">Search your list or add something new</div>
        <div class="qa-help-sub">${count} Type a title to search both.</div>
        <div class="qa-keys">
          <div class="qa-key-row">${key('/')}<span>Search &amp; add</span></div>
          <div class="qa-key-row">${key('f')}<span>Filters</span></div>
          <div class="qa-key-row">${key('s')}<span>Sort</span></div>
          <div class="qa-key-row">${key('a')}<span>All anime</span></div>
          <div class="qa-key-row">${key('w')}<span>Watching</span></div>
          <div class="qa-key-row">${key('c')}<span>Completed</span></div>
          <div class="qa-key-row">${key('h')}<span>On hold</span></div>
          <div class="qa-key-row">${key('d')}<span>Dropped</span></div>
          <div class="qa-key-row">${key('p')}<span>Planned</span></div>
          <div class="qa-key-row">${key('?')}<span>Shortcuts</span></div>
          <div class="qa-key-row">${key('esc')}<span>Close</span></div>
        </div>
      </div>`;
  };

  const rowMarkup = (item, index) => {
    const anime = item.anime;
    const owned = item.owned || library.get(anime.id) || null;
    const meta = owned
      ? `${typeLabel(anime.type)}${anime.year ? ' &middot; ' + esc(anime.year) : ''} &middot; ${owned.total ? `${owned.watched} / ${owned.total} episodes` : `${owned.watched} episodes`}`
      : `${typeLabel(anime.type)} &middot; ${anime.year || 'TBA'} &middot; MAL result`;
    const action = owned
      ? `<span class="qa-owned-badge ${owned.status}"><span class="qa-dot"></span>${statusLabels[owned.status]}</span>`
      : '<span class="qa-result-plus">+</span>';
    const aria = owned
      ? `${anime.name}, in your library, ${statusLabels[owned.status]}, ${owned.watched} of ${owned.total} episodes`
      : anime.name;
    const href = animePageUrl(anime.id, owned?.url || anime.url || '');
    return `
      <div class="qa-result${owned ? ' is-owned ' + owned.status : ''}" role="option" aria-selected="false" data-index="${index}">
        <a class="qa-result-cover" href="${esc(href)}" target="_blank" rel="noopener" aria-label="Open ${esc(anime.name)} on MyAnimeList">
          <img src="${esc(anime.img)}" alt="" loading="lazy">
        </a>
        <button type="button" class="qa-result-pick" aria-label="${esc(aria)}">
          <span class="qa-result-info">
            <span class="qa-result-title">${esc(anime.name)}</span>
            <span class="qa-result-meta">${meta}</span>
          </span>
          <span class="qa-result-score">${esc(scoreText(anime.score))}</span>
          ${action}
        </button>
      </div>`;
  };

  const renderResults = (q) => {
    const query = q.trim();
    if (!query) {
      currentRows = [];
      results.innerHTML = helpMarkup();
      return;
    }
    const local = searchLocal(query);
    const localIds = new Set(local.map((row) => row.anime.id));
    const remote = remoteRows.map((anime) => ({ kind: 'remote', anime, owned: library.get(anime.id) || null }));
    remote.forEach((row) => {
      if (row.owned && !localIds.has(row.anime.id)) {
        local.push(localResult(row.anime.id, row.owned));
        localIds.add(row.anime.id);
      }
    });
    const remoteNew = remote.filter((row) => !row.owned);
    currentRows = [...local, ...remoteNew];

    if (!currentRows.length) {
      const fallback = query.length >= 3
        ? `<a href="https://myanimelist.net/anime.php?q=${encodeURIComponent(query)}" target="_blank" rel="noopener">Search all of MAL</a>`
        : '';
      results.innerHTML = query.length < 3
        ? '<div class="qa-empty"><strong>No matches in your library</strong>Keep typing to search all of MyAnimeList.</div>'
        : `<div class="qa-empty"><strong>No matches</strong>Nothing in your library or the MAL search.${fallback}</div>`;
      return;
    }

    let html = '';
    if (local.length) {
      html += '<div class="qa-section">In your library</div>';
      html += local.map((item, index) => rowMarkup(item, index)).join('');
    }
    if (query.length < 3) {
      html += '<div class="qa-search-hint">Keep typing to search all of MyAnimeList</div>';
    } else if (remoteNew.length) {
      html += '<div class="qa-section">Add from MAL</div>';
      html += remoteNew.map((item, index) => rowMarkup(item, local.length + index)).join('');
    }
    results.innerHTML = html;
    results.querySelectorAll('.qa-result').forEach((row) => {
      row.setAttribute('aria-selected', 'false');
      row.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('.qa-result-cover')) return;
        pick(currentRows[Number(row.dataset.index)]);
      });
    });
  };

  const render = (q) => {
    remoteRows = [];
    renderResults(q);
    searchRemote(q);
  };

  const renderStatuses = (currentKey) => {
    statusWrap.innerHTML = statuses.map((status) => {
      const current = status.key === currentKey;
      return `
        <button type="button" class="qa-status ${status.key}${current ? ' is-current' : ''}" data-status="${status.key}" aria-pressed="${current}">
          <span class="qa-dot"></span>${status.label}
          ${current ? '<span class="qa-current">Current</span>' : ''}
        </button>`;
    }).join('');
    statusWrap.querySelectorAll('.qa-status').forEach((button) => {
      button.addEventListener('click', () => updateStatus(button.dataset.status));
    });
  };

  const fetchTotal = async (id) => {
    if (episodeCache.has(id)) return episodeCache.get(id);
    try {
      const response = await fetch(`/ownlist/anime/add?selected_series_id=${id}&hideLayout`, { credentials: 'same-origin' });
      const text = await response.text();
      const doc = new DOMParser().parseFromString(text, 'text/html');
      const value = doc.querySelector('#anime_num_episodes')?.getAttribute('value') || doc.querySelector('#totalEpisodes')?.textContent || '';
      const total = Number(String(value).replace(/\D/g, '')) || 0;
      episodeCache.set(id, total);
      return total;
    } catch {
      episodeCache.set(id, 0);
      return 0;
    }
  };

  const pick = (item) => {
    if (!item || busy) return;
    const anime = item.anime;
    const owned = item.owned || library.get(anime.id) || null;
    if (steps.find((step) => step.dataset.step === 'search')?.hidden === false) {
      searchScroll = results.scrollTop;
    }
    picked = { ...anime, owned, total: owned?.total || anime.eps || 0 };
    const pickedHref = animePageUrl(anime.id, owned?.url || anime.url || '');
    pickedLink.href = pickedHref;
    pickedLink.setAttribute('aria-label', `Open ${anime.name} on MyAnimeList`);
    panel.querySelector('#qa-picked-img').src = anime.img;
    panel.querySelector('#qa-picked-title').textContent = anime.name;
    const bits = [typeLabel(anime.type)];
    if (anime.year) bits.push(String(anime.year));
    bits.push(owned ? (owned.total ? `${owned.watched} / ${owned.total} episodes` : `${owned.watched} episodes`) : (picked.total ? `${picked.total} episodes` : 'Episodes unknown'));
    bits.push(`Score ${scoreText(anime.score)}`);
    panel.querySelector('#qa-picked-meta').textContent = bits.join(' · ');
    banner.hidden = !owned;
    banner.className = `qa-owned-banner${owned ? ' ' + owned.status : ''}`;
    if (owned) {
      panel.querySelector('#qa-owned-status').textContent = statusLabels[owned.status];
      bannerDetail.textContent = owned.total ? `${owned.watched} / ${owned.total} episodes` : `${owned.watched} episodes`;
      label.textContent = 'Update status';
      note.textContent = 'Pick another status to update this entry.';
    } else {
      label.textContent = 'Add as';
      note.textContent = picked.total ? `Completed will mark all ${picked.total} episodes watched.` : 'Completed will mark the title finished.';
    }
    errorEl.hidden = true;
    errorEl.textContent = '';
    renderStatuses(owned?.status);
    showStep('confirm');
    const target = owned
      ? statusWrap.querySelector('.qa-status.is-current')
      : statusWrap.querySelector('.qa-status');
    if (target) target.focus();

    if (!owned && !picked.total) {
      fetchTotal(anime.id).then((total) => {
        if (!picked || picked.id !== anime.id) return;
        picked.total = total;
        if (total) {
          note.textContent = `Completed will mark all ${total} episodes watched.`;
          const bitsNow = [typeLabel(anime.type)];
          if (anime.year) bitsNow.push(String(anime.year));
          bitsNow.push(`${total} episodes`, `Score ${scoreText(anime.score)}`);
          panel.querySelector('#qa-picked-meta').textContent = bitsNow.join(' · ');
        }
      });
    }
  };

  const returnToSearch = () => {
    picked = null;
    setSearchMode();
    renderResults(input.value);
    showStep('search');
    results.scrollTop = searchScroll;
    const end = input.value.length;
    window.setTimeout(() => {
      input.focus();
      input.setSelectionRange(end, end);
    }, 0);
  };

  const setBusy = (value) => {
    busy = value;
    statusWrap.querySelectorAll('.qa-status').forEach((button) => { button.disabled = value; });
  };

  const updateStatus = async (key) => {
    if (!picked || busy) return;
    const status = statuses.find((item) => item.key === key) || statuses[4];
    const owned = picked.owned;
    const was = owned?.status;
    if (owned && key === was) {
      returnToSearch();
      return;
    }
    if (!owned && key === 'completed' && !picked.total) {
      picked.total = await fetchTotal(picked.id);
    }
    const csrf = document.querySelector('meta[name="csrf_token"]')?.getAttribute('content');
    if (!csrf) {
      errorEl.textContent = 'Session token missing. Reload the page and try again.';
      errorEl.hidden = false;
      return;
    }
    const total = owned ? owned.total : picked.total || 0;
    const payload = {
      anime_id: Number(picked.id),
      status: statusCode[key],
      score: owned ? Number(owned.myScore) || 0 : 0,
      num_watched_episodes: key === 'completed' ? total : (owned ? owned.watched : 0),
      csrf_token: csrf
    };
    setBusy(true);
    errorEl.hidden = true;
    errorEl.textContent = '';
    const token = ++confirmToken;
    try {
      const response = await fetch(owned ? '/ownlist/anime/edit.json' : '/ownlist/anime/add.json', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        let message = `Request failed (${response.status})`;
        try {
          const data = await response.json();
          message = data?.errors?.[0]?.message || message;
        } catch {
          message = message;
        }
        throw new Error(message);
      }
      if (token !== confirmToken) return;
      if (owned) {
        owned.status = key;
        if (key === 'completed' && owned.total) owned.watched = owned.total;
        writeLibraryCache(Date.now() - libraryCacheTtl);
      } else {
        library.set(Number(picked.id), {
          status: key,
          watched: key === 'completed' ? total : 0,
          total,
          title: picked.name,
          image: picked.img,
          url: picked.url || `/anime/${picked.id}/`,
          type: picked.type,
          score: typeof picked.score === 'number' ? picked.score : null,
          myScore: 0,
          year: picked.year || null,
          genres: [],
          tags: []
        });
        librarySize = library.size;
        writeLibraryCache(Date.now() - libraryCacheTtl);
      }
      updateFilterUi();
      returnToSearch();
    } catch (error) {
      if (token !== confirmToken) return;
      errorEl.textContent = error.message;
      errorEl.hidden = false;
    } finally {
      if (token === confirmToken) setBusy(false);
    }
  };

  const catalogName = (id) => nameById.get(Number(id)) || String(id);
  const activeFilterChips = () => ([
    ...[...filterState.genres].map((id) => ({ group: 'genres', id, name: catalogName(id), mode: 'include' })),
    ...[...filterState.excludedGenres].map((id) => ({ group: 'genres', id, name: catalogName(id), mode: 'exclude' })),
    ...[...filterState.themes].map((id) => ({ group: 'themes', id, name: catalogName(id), mode: 'include' })),
    ...[...filterState.excludedThemes].map((id) => ({ group: 'themes', id, name: catalogName(id), mode: 'exclude' })),
    ...[...filterState.tags].map((tag) => ({ group: 'tags', id: tag, name: tag, mode: 'include' })),
    ...[...filterState.excludedTags].map((tag) => ({ group: 'tags', id: tag, name: tag, mode: 'exclude' })),
    ...(filterState.type ? [{ group: 'type', id: filterState.type, name: filterState.type, mode: 'include' }] : []),
    ...(filterState.excludedType ? [{ group: 'type', id: filterState.excludedType, name: filterState.excludedType, mode: 'exclude' }] : [])
  ]);

  const filterStatus = () => new URLSearchParams(location.search).get('status') || '7';

  const writeFilterParams = (params) => {
    [...filterState.genres, ...filterState.themes].forEach((id) => params.append('genre', id));
    [...filterState.excludedGenres, ...filterState.excludedThemes].forEach((id) => params.append('exclude_genre', id));
    [...filterState.tags].forEach((tag) => params.append('tag', tag));
    [...filterState.excludedTags].forEach((tag) => params.append('exclude_tag', tag));
    if (filterState.type) params.set('type', TYPE_IDS[filterState.type]);
    if (filterState.excludedType) params.set('exclude_type', TYPE_IDS[filterState.excludedType]);
  };

  const clearFilterParams = (params) => {
    ['genre', 'exclude_genre', 'tag', 'exclude_tag', 'type', 'exclude_type', 'adult', 'exclude_adult'].forEach((key) => params.delete(key));
  };

  const applyFilterState = () => {
    const url = new URL(`/animelist/${user}`, location.origin);
    url.searchParams.set('status', filterStatus());
    for (const key of ['order', 'order2']) {
      const value = new URLSearchParams(location.search).get(key);
      if (value) url.searchParams.set(key, value);
    }
    writeFilterParams(url.searchParams);
    resetPanelState();
    syncFilterStateFromLocation();
    location.href = url.href;
  };

  const commitFilterDraft = () => {
    if (filterDraft) {
      setFilterState(filterState, filterDraft);
      filterDraft = null;
    }
    applyFilterState();
  };

  const updateStatusTabs = () => {
    [...document.querySelectorAll('.status-button')].forEach((tab) => {
      const url = new URL(tab.href, location.origin);
      clearFilterParams(url.searchParams);
      for (const key of ['order', 'order2']) {
        url.searchParams.delete(key);
        const value = new URLSearchParams(location.search).get(key);
        if (value) url.searchParams.set(key, value);
      }
      writeFilterParams(url.searchParams);
      tab.href = url.href;
    });
  };

  const visibleTitles = () => {
    if (canClientFilterView() && !themeMembershipFailed) {
      const key = statusKeyFromCode(new URLSearchParams(location.search).get('status'));
      const matched = filteredStatusEntries(key, filterThemeSets())
        .filter(([, entry]) => showsAdult() || !entry.genres.includes(HENTAI_GENRE));
      const total = matched.length;
      return `${total} ${total === 1 ? 'title' : 'titles'}`;
    }
    const count = document.querySelectorAll('.list-item:not(.local-hidden)').length;
    const items = (() => {
      try {
        return JSON.parse(document.querySelector('.list-table')?.dataset.items || '[]');
      } catch {
        return [];
      }
    })();
    const visible = items.filter((item) => showsAdult() || !(item.genres || []).some((genre) => Number(genre.id) === HENTAI_GENRE));
    const total = visible.length || count;
    return `${total}${total > 300 ? '+' : ''} ${total === 1 ? 'title' : 'titles'}`;
  };

  const updateStatusCounts = () => {
    if (!libraryReady) return;
    const counts = libraryStatusCounts();
    statusButtons.forEach((tab) => {
      const key = statusTabKeys.get(tab);
      const count = counts[key] || 0;
      const badge = tab.querySelector('.qa-tab-count');
      if (!badge) return;
      badge.hidden = false;
      badge.textContent = String(count);
      const label = statusTabLabels.get(tab) || tab.textContent.trim();
      tab.setAttribute('aria-label', `${label}: ${count} ${count === 1 ? 'title' : 'titles'}`);
    });
  };

  const updateFilterUi = () => {
    const active = activeFilterChips();
    if (filterButtonCount) {
      filterButtonCount.hidden = active.length === 0;
      filterButtonCount.textContent = String(active.length);
    }
    if (!filterSummary) return;
    filterSummary.hidden = active.length === 0;
    filterSummaryChips.innerHTML = active.map((filter) => {
      const excluded = filter.mode === 'exclude';
      const label = excluded ? `Exclude ${filter.name}` : filter.name;
      const mark = excluded ? '✕' : '✓';
      return `
      <button type="button" class="filters-summary-chip${excluded ? ' is-exclude' : ' is-on'}" data-group="${filter.group}" data-id="${esc(filter.id)}" data-mode="${filter.mode}" title="Remove ${esc(label)}">
        <span class="filters-summary-mark" aria-hidden="true">${mark}</span>${esc(label)}<span class="filters-summary-remove" aria-hidden="true">&times;</span>
      </button>`;
    }).join('');
    filterSummaryCount.textContent = visibleTitles();
    filterSummaryChips.querySelectorAll('.filters-summary-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const group = chip.dataset.group;
        const id = chip.dataset.id;
        const excluded = chip.dataset.mode === 'exclude';
        if (group === 'genres') {
          if (excluded) filterState.excludedGenres.delete(Number(id));
          else filterState.genres.delete(Number(id));
        }
        if (group === 'themes') {
          if (excluded) filterState.excludedThemes.delete(Number(id));
          else filterState.themes.delete(Number(id));
        }
        if (group === 'tags') {
          if (excluded) filterState.excludedTags.delete(id);
          else filterState.tags.delete(id);
        }
        if (group === 'type') {
          if (excluded) filterState.excludedType = '';
          else filterState.type = '';
        }
        applyFilterState();
      });
    });
    updateStatusTabs();
    updateStatusCounts();
  };

  const presentGenres = (state = filterState) => {
    const counts = genreCountMap(state);
    return GENRES.Genres.filter(([id]) => (counts.get(Number(id)) || 0) > 0).map(([id, name]) => [Number(id), name, counts.get(Number(id))]);
  };

  const presentDemographics = (state = filterState) => {
    const counts = genreCountMap(state);
    return GENRES.Demographics.filter(([id]) => (counts.get(Number(id)) || 0) > 0).map(([id, name]) => [Number(id), name, counts.get(Number(id))]);
  };

  const presentTags = (state = filterState) => {
    const counts = new Map();
    visibleLibrary(state).forEach((entry) => {
      (entry.tags || []).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    const names = [...counts.keys()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    [...state.tags, ...state.excludedTags].forEach((tag) => {
      if (counts.has(tag)) return;
      counts.set(tag, 0);
      names.push(tag);
    });
    return names.map((tag) => [tag, tag, counts.get(tag)]);
  };

  const presentTypes = (state = filterState) => {
    const counts = typeCountMap(state);
    return TYPE_ORDER.filter((name) => (counts.get(name) || 0) > 0).map((name) => [name, name, counts.get(name)]);
  };

  const fetchThemeMembersPageOnce = async (id, offset) => {
    const url = `/animelist/${user}/load.json?offset=${offset}&status=7&genre=${id}`;
    try {
      const response = await fetch(url, { credentials: 'same-origin' });
      if (!response.ok) return null;
      const data = await response.json();
      if (Array.isArray(data)) return data;
      return Array.isArray(data?.items) ? data.items : null;
    } catch {
      return null;
    }
  };

  const fetchThemeMembersPage = async (id, offset) => {
    const first = await fetchThemeMembersPageOnce(id, offset);
    if (first !== null) return first;
    return fetchThemeMembersPageOnce(id, offset);
  };

  const fetchThemeMembers = async (id, pageFetch = fetchThemeMembersPage) => {
    const members = new Set();
    let offset = 0;
    let complete = false;
    for (let page = 0; page < THEME_MAX_PAGES; page += 1) {
      const items = await pageFetch(id, offset);
      if (items === null) return null;
      items.forEach((item) => {
        const animeId = Number(item?.anime_id);
        if (animeId) members.add(animeId);
      });
      offset += items.length;
      if (items.length < 300) {
        complete = true;
        break;
      }
    }
    return complete ? members : null;
  };

  const readThemeMembers = (id) => {
    const key = themeMemberKey(id);
    if (themeMemberCache.has(key)) return themeMemberCache.get(key);
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (!Array.isArray(cached)) return null;
      const members = new Set(cached.map(Number).filter(Boolean));
      themeMemberCache.set(key, members);
      return members;
    } catch {
      return null;
    }
  };

  const themeCountMap = (state = filterState, ids = []) => {
    const counts = new Map();
    const sets = new Map();
    ids.forEach((rawId) => {
      const id = Number(rawId);
      const members = readThemeMembers(id);
      if (members) sets.set(id, members);
    });
    if (!sets.size) return counts;
    library.forEach((entry, id) => {
      if (!showsAdult(state) && entry.genres.includes(HENTAI_GENRE)) return;
      sets.forEach((members, themeId) => {
        if (members.has(id)) counts.set(themeId, (counts.get(themeId) || 0) + 1);
      });
    });
    return counts;
  };

  const loadThemeMembers = async (id) => {
    const cached = readThemeMembers(id);
    if (cached) return cached;
    const key = themeMemberKey(id);
    if (themeMemberPromises.has(key)) return themeMemberPromises.get(key);
    const promise = (async () => {
      const members = await fetchThemeMembers(id);
      if (!members) return null;
      themeMemberCache.set(key, members);
      try {
        sessionStorage.setItem(key, JSON.stringify([...members]));
      } catch {
        return members;
      }
      return members;
    })();
    themeMemberPromises.set(key, promise);
    try {
      return await promise;
    } finally {
      themeMemberPromises.delete(key);
    }
  };

  const loadThemeMatches = async () => {
    if (themeMatches) return themeMatches;
    if (themeCheckPromise) return themeCheckPromise;
    themeCheckFailed = false;
    themeCheckPromise = (async () => {
      const key = themeCacheKey();
      try {
        const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
        if (Array.isArray(cached)) {
          const ids = cached.map(Number).filter(Boolean);
          if (ids.every((id) => readThemeMembers(id))) {
            themeMatches = new Set(ids);
            return themeMatches;
          }
        }
      } catch {
        themeMatches = null;
      }
      const found = new Set();
      const staged = new Map();
      let pending = GENRES.Themes.map(([id]) => Number(id));
      let failedIds = [];
      for (let attempt = 0; attempt < THEME_PROBE_ATTEMPTS && pending.length; attempt += 1) {
        const nextFailed = [];
        let index = 0;
        const worker = async () => {
          while (index < pending.length) {
            const id = pending[index++];
            const cachedMembers = readThemeMembers(id);
            const members = cachedMembers || await fetchThemeMembers(id, fetchThemeMembersPageOnce);
            if (members === null) nextFailed.push(id);
            else {
              staged.set(id, members);
              if (members.size) found.add(id);
            }
            if (panel.querySelector('.qa-step[data-step="filters"]')?.hidden === false) {
              qfChecking.textContent = `Checking your themes… ${found.size} found`;
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(THEME_PROBE_WORKERS, pending.length) }, () => worker()));
        failedIds = nextFailed;
        pending = nextFailed;
        if (pending.length && attempt < THEME_PROBE_ATTEMPTS - 1) {
          await new Promise((resolve) => window.setTimeout(resolve, THEME_PROBE_DELAYS[attempt] || 0));
        }
      }
      if (failedIds.length) {
        themeMatches = null;
        themeCheckFailed = true;
        themeCheckPromise = null;
        if (panel.querySelector('.qa-step[data-step="filters"]')?.hidden === false) {
          qfThemeWrap.innerHTML = '';
          qfChecking.hidden = false;
          qfChecking.textContent = THEME_CHECK_FAILED_TEXT;
        }
        return null;
      }
      themeMatches = found;
      found.forEach((id) => {
        const members = staged.get(id);
        const memberKey = themeMemberKey(id);
        themeMemberCache.set(memberKey, members);
        try {
          sessionStorage.setItem(memberKey, JSON.stringify([...members]));
        } catch {
        }
      });
      try {
        sessionStorage.setItem(key, JSON.stringify([...found]));
      } catch {
        return themeMatches;
      }
      return themeMatches;
    })();
    return themeCheckPromise;
  };

  const filterThemeIds = () => [...new Set([...filterState.themes, ...filterState.excludedThemes])];

  const loadSelectedThemeMembers = async () => {
    const ids = filterThemeIds();
    const sets = new Map();
    if (!ids.length) return { sets, failed: false };
    const loaded = await Promise.all(ids.map(async (id) => [id, await loadThemeMembers(id)]));
    let failed = false;
    loaded.forEach(([id, members]) => {
      if (members) sets.set(id, members);
      else failed = true;
    });
    return { sets, failed };
  };

  const filterThemeSets = () => {
    const sets = new Map();
    filterThemeIds().forEach((id) => {
      const members = readThemeMembers(id);
      if (members) sets.set(id, members);
    });
    return sets;
  };

  const entryMatchesFilters = (id, entry, themeSets = filterThemeSets()) => {
    const tags = Array.isArray(entry.tags) ? entry.tags : [];
    if (filterState.type && typeCategory(entry.type) !== filterState.type) return false;
    if (filterState.excludedType && typeCategory(entry.type) === filterState.excludedType) return false;
    const hasInclude = filterState.genres.size || filterState.themes.size || filterState.tags.size;
    if (hasInclude) {
      let matched = false;
      for (const genreId of filterState.genres) {
        if (entry.genres.includes(genreId)) {
          matched = true;
          break;
        }
      }
      if (!matched) {
        for (const themeId of filterState.themes) {
          if (themeSets.get(themeId)?.has(id)) {
            matched = true;
            break;
          }
        }
      }
      if (!matched) {
        for (const tag of filterState.tags) {
          if (tags.includes(tag)) {
            matched = true;
            break;
          }
        }
      }
      if (!matched) return false;
    }
    for (const genreId of filterState.excludedGenres) {
      if (entry.genres.includes(genreId)) return false;
    }
    for (const themeId of filterState.excludedThemes) {
      if (themeSets.get(themeId)?.has(id)) return false;
    }
    for (const tag of filterState.excludedTags) {
      if (tags.includes(tag)) return false;
    }
    return true;
  };

  const filteredStatusEntries = (key, themeSets = filterThemeSets()) => [...library.entries()]
    .filter(([id, entry]) => (key === 'all' || entry.status === key) && entryMatchesFilters(id, entry, themeSets));

  const chipState = (included, excluded, key) => {
    if (excluded.has(key)) return 'exclude';
    if (included.has(key)) return 'include';
    return 'none';
  };

  const typeChipState = (state, id) => {
    if (state.excludedType === id) return 'exclude';
    if (state.type === id) return 'include';
    return 'none';
  };

  const chipDescription = (label, count, mode) => {
    const action = mode === 'include' ? 'included, click to exclude' : mode === 'exclude' ? 'excluded, click to clear' : 'not filtered, click to include';
    const total = count ? `, ${count} ${count === 1 ? 'title' : 'titles'}` : '';
    return `${label}${total}: ${action}`;
  };

  const chipMarkup = (group, id, label, mode, count) => {
    const state = mode === true ? 'include' : (mode === false || !mode ? 'none' : mode);
    const pressed = state === 'include' ? 'true' : state === 'exclude' ? 'mixed' : 'false';
    const description = chipDescription(label, count, state);
    return `<button type="button" class="qf-chip${state === 'include' ? ' is-on' : ''}${state === 'exclude' ? ' is-exclude' : ''}" data-group="${group}" data-id="${esc(id)}" data-label="${esc(label)}" data-state="${state}" aria-pressed="${pressed}" aria-label="${esc(description)}" title="${esc(description)}">${esc(label)}${count ? `<span class="qf-chip-count">${count}</span>` : ''}</button>`;
  };

  const updateChipElement = (chip, mode) => {
    const state = mode || 'none';
    chip.classList.toggle('is-on', state === 'include');
    chip.classList.toggle('is-exclude', state === 'exclude');
    chip.dataset.state = state;
    chip.setAttribute('aria-pressed', state === 'include' ? 'true' : state === 'exclude' ? 'mixed' : 'false');
    const label = chip.dataset.label || '';
    const count = Number(chip.querySelector('.qf-chip-count')?.textContent || 0) || 0;
    const description = chipDescription(label, count, state);
    chip.setAttribute('aria-label', description);
    chip.title = description;
  };

  const cycleChipMode = (included, excluded, key) => {
    if (excluded.has(key)) {
      excluded.delete(key);
      return 'none';
    }
    if (included.has(key)) {
      included.delete(key);
      excluded.add(key);
      return 'exclude';
    }
    included.add(key);
    return 'include';
  };

  const renderFilterChips = () => {
    const active = document.activeElement;
    const activeChip = active instanceof Element ? active.closest('.qa-step[data-step="filters"] .qf-chip') : null;
    const activeGroup = activeChip?.dataset.group;
    const activeId = activeChip?.dataset.id;
    const state = filterDraft || filterState;
    qfGenreWrap.innerHTML = presentGenres(state).map(([id, name, count]) => chipMarkup('genres', id, name, chipState(state.genres, state.excludedGenres, id), count)).join('');
    qfDemoWrap.innerHTML = presentDemographics(state).map(([id, name, count]) => chipMarkup('genres', id, name, chipState(state.genres, state.excludedGenres, id), count)).join('');
    const tags = presentTags(state);
    qfTagWrap.innerHTML = tags.map(([tag, name, count]) => chipMarkup('tags', tag, name, chipState(state.tags, state.excludedTags, tag), count)).join('');
    if (qfTagsSection) qfTagsSection.hidden = tags.length === 0;
    if (qfBody) qfBody.classList.toggle('has-tags', tags.length > 0);
    qfTypeWrap.innerHTML = presentTypes(state).map(([id, name, count]) => chipMarkup('type', id, name, typeChipState(state, id), count)).join('');
    qfVisibilityWrap.innerHTML = chipMarkup('genres', HENTAI_GENRE, HENTAI_LABEL, chipState(state.genres, state.excludedGenres, HENTAI_GENRE), hentaiCount());
    const themes = themeMatches ? GENRES.Themes.filter(([id]) => themeMatches.has(Number(id))) : [];
    if (!themeMatches) {
      qfThemeWrap.innerHTML = '';
      qfChecking.hidden = false;
      qfChecking.textContent = themeCheckFailed ? THEME_CHECK_FAILED_TEXT : 'Checking your themes…';
    } else {
      qfChecking.hidden = true;
      const selected = [...new Set([...state.themes, ...state.excludedThemes])].map((id) => [id, catalogName(id)]);
      const all = [...themes, ...selected.filter(([id]) => !themes.some(([themeId]) => Number(themeId) === id))];
      const counts = themeCountMap(state, all.map(([id]) => id));
      qfThemeWrap.innerHTML = all.map(([id, name]) => chipMarkup('themes', id, name, chipState(state.themes, state.excludedThemes, Number(id)), counts.get(Number(id)))).join('');
    }
    panel.querySelectorAll('.qa-step[data-step="filters"] .qf-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (!filterDraft) return;
        const group = chip.dataset.group;
        const id = chip.dataset.id;
        if (group === 'genres') {
          const genreId = Number(id);
          const next = cycleChipMode(filterDraft.genres, filterDraft.excludedGenres, genreId);
          if (genreId === HENTAI_GENRE) {
            renderFilterChips();
            panel.querySelector(`.qa-step[data-step="filters"] .qf-chip[data-group="genres"][data-id="${HENTAI_GENRE}"]`)?.focus();
            return;
          }
          updateChipElement(chip, next);
        } else if (group === 'themes') {
          updateChipElement(chip, cycleChipMode(filterDraft.themes, filterDraft.excludedThemes, Number(id)));
        } else if (group === 'tags') {
          updateChipElement(chip, cycleChipMode(filterDraft.tags, filterDraft.excludedTags, id));
        } else if (group === 'type') {
          const current = typeChipState(filterDraft, id);
          let next = 'none';
          if (current === 'none') {
            filterDraft.type = id;
            filterDraft.excludedType = '';
            next = 'include';
          } else if (current === 'include') {
            filterDraft.type = '';
            filterDraft.excludedType = id;
            next = 'exclude';
          } else {
            filterDraft.type = '';
            filterDraft.excludedType = '';
            next = 'none';
          }
          qfTypeWrap.querySelectorAll('.qf-chip').forEach((other) => {
            updateChipElement(other, other.dataset.id === id ? next : 'none');
          });
        }
      });
    });
    if (activeGroup !== undefined && activeId !== undefined) {
      const target = [...panel.querySelectorAll('.qa-step[data-step="filters"] .qf-chip')]
        .find((chip) => chip.dataset.group === activeGroup && chip.dataset.id === activeId);
      if (target) target.focus();
    }
  };

  const sortChip = (group, key, label, on, disabled = false) =>
    `<button type="button" class="qf-chip${on ? ' is-on' : ''}" data-${group}="${esc(key)}" aria-pressed="${on}"${disabled ? ' disabled' : ''}>${esc(label)}</button>`;

  const renderSortChips = () => {
    const active = document.activeElement;
    const activeChip = active instanceof Element ? active.closest('.qf-chip') : null;
    const activeField = activeChip && qsFieldWrap.contains(activeChip) ? activeChip.dataset.sortField : undefined;
    const activeDirection = activeChip && qsDirectionWrap.contains(activeChip) ? activeChip.dataset.sortDirection : undefined;
    qsFieldWrap.innerHTML = sortFields
      .map((field) => sortChip('sort-field', field.key, field.label, sortDraft.key === field.key))
      .join('');
    const noDirection = sortDraft.key === 'default';
    qsDirectionWrap.innerHTML = [['desc', 'Descending'], ['asc', 'Ascending']]
      .map(([key, label]) => sortChip('sort-direction', key, label, sortDraft.direction === key, noDirection))
      .join('');
    qsFieldWrap.querySelectorAll('.qf-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.sortField;
        sortDraft = {
          key,
          direction: key === 'default' ? 'desc' : (sortDefaults[key] || 'desc')
        };
        renderSortChips();
      });
    });
    qsDirectionWrap.querySelectorAll('.qf-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (sortDraft.key === 'default') return;
        sortDraft.direction = chip.dataset.sortDirection;
        renderSortChips();
      });
    });
    if (activeField !== undefined) {
      const target = [...qsFieldWrap.querySelectorAll('.qf-chip')].find((chip) => chip.dataset.sortField === activeField);
      if (target) target.focus();
    } else if (activeDirection !== undefined) {
      const target = [...qsDirectionWrap.querySelectorAll('.qf-chip')].find((chip) => chip.dataset.sortDirection === activeDirection);
      if (target) target.focus();
    }
  };

  const sortEntryValue = (entry, key) => {
    if (!entry) return null;
    if (key === 'release') return entry.airingStatus === 3 ? null : entry.releaseDate;
    if (key === 'added') return entry.addedAt || null;
    if (key === 'updated') return entry.updatedAt || null;
    if (key === 'title') return entry.title || null;
    if (key === 'score') return entry.score > 0 ? entry.score : null;
    if (key === 'myScore') return entry.myScore > 0 ? entry.myScore : null;
    if (key === 'progress') return entry.total > 0 ? entry.watched / entry.total : 0;
    if (key === 'episodes') return entry.total > 0 ? entry.total : null;
    return null;
  };

  const applySort = () => {
    if (!libraryReady) return;
    const table = document.querySelector('.list-table');
    if (!table) return;
    const items = [...table.querySelectorAll('.list-item')];
    if (!items.length) return;
    const currentOrder = items.slice();
    items.forEach((item, index) => {
      if (!item.dataset.puniOrder) item.dataset.puniOrder = String(index);
    });
    const original = (item) => Number(item.dataset.puniOrder) || 0;
    const entryFor = (item) => {
      const link = item.querySelector('.data.image a[href*="/anime/"]');
      const id = Number((link?.getAttribute('href') || '').match(/\/anime\/(\d+)/)?.[1]);
      return library.get(id) || null;
    };
    const titleFor = (item) => item.querySelector('.data.title .link')?.textContent.trim()
      || entryFor(item)?.title
      || '';
    if (sortState.key === 'default') {
      items.sort((a, b) => original(a) - original(b));
    } else {
      const direction = sortState.direction === 'asc' ? 1 : -1;
      const key = sortState.key;
      items.sort((a, b) => {
        const entryA = entryFor(a);
        const entryB = entryFor(b);
        const valueA = key === 'title' ? titleFor(a) : sortEntryValue(entryA, key);
        const valueB = key === 'title' ? titleFor(b) : sortEntryValue(entryB, key);
        const missingA = valueA === null || valueA === undefined || valueA === '';
        const missingB = valueB === null || valueB === undefined || valueB === '';
        if (missingA && missingB) return original(a) - original(b);
        if (missingA) return 1;
        if (missingB) return -1;
        const comparison = typeof valueA === 'string'
          ? valueA.localeCompare(valueB, undefined, { sensitivity: 'base' })
          : valueA - valueB;
        if (comparison !== 0) return comparison * direction;
        return original(a) - original(b);
      });
    }
    if (items.every((item, index) => item === currentOrder[index])) return;
    items.forEach((item) => table.append(item));
    tableObserver?.takeRecords();
  };

  const updateSortUi = () => {
    const active = sortState.key !== 'default';
    sortButton.classList.toggle('is-active', active);
    if (sortButtonState) {
      sortButtonState.textContent = active
        ? `${sortShort[sortState.key]} ${sortState.direction === 'asc' ? '↑' : '↓'}`
        : '';
    }
    sortButton.setAttribute('aria-label', active ? `Sort: ${sortShort[sortState.key]} ${sortState.direction}` : 'Sort');
  };

  const statusHeadings = {
    all: 'ALL ANIME',
    watching: 'CURRENTLY WATCHING',
    completed: 'COMPLETED',
    onhold: 'ON HOLD',
    dropped: 'DROPPED',
    plantowatch: 'PLAN TO WATCH'
  };
  const statusKeyFromCode = (code) => {
    if (!code || code === '7') return 'all';
    const status = statuses.find((item) => String(item.code) === String(code));
    return status ? status.key : 'all';
  };
  const hasServerQuery = () => {
    try {
      const query = JSON.parse(body.dataset.query || '{}');
      return Object.keys(query).some((key) => key !== 'status');
    } catch {
      return false;
    }
  };
  const hasCustomOrder = () => {
    const params = new URLSearchParams(location.search);
    return params.has('order') || params.has('order2');
  };
  const canClientSwitch = () => {
    if (!libraryReady || !library.size) return false;
    if (hasActiveFilters()) return false;
    if (hasServerQuery()) return false;
    return !hasCustomOrder();
  };
  const canClientFilterView = () => {
    if (!libraryReady || !library.size) return false;
    if (!hasActiveFilters()) return false;
    if (!hasCustomOrder()) return true;
    return hasClientOnlyFilters();
  };
  const retireNativeLoader = () => {
    if (nativeRetired) return;
    nativeRetired = true;
    const vue = document.querySelector('.list-table')?.__vue__;
    if (vue && typeof vue.loadItems === 'function') vue.loadItems = () => {};
    if (window.jQuery && typeof window.jQuery._data === 'function') {
      const handlers = window.jQuery._data(window, 'events')?.scroll || [];
      handlers
        .filter((entry) => /load\.json/.test(String(entry.handler || '')))
        .forEach((entry) => window.jQuery(window).off('scroll', entry.handler));
    }
  };
  const waitForNativeSettle = () => new Promise((resolve) => {
    const table = document.querySelector('.list-table');
    if (!table) {
      resolve(false);
      return;
    }
    let expected = 0;
    try {
      expected = JSON.parse(table.dataset.items || '[]').length;
    } catch {
      expected = 0;
    }
    const started = Date.now();
    const check = () => {
      const vue = table.__vue__;
      if (!vue) {
        if (Date.now() - started > 1000) {
          retireNativeLoader();
          resolve(false);
        } else {
          window.setTimeout(check, 30);
        }
        return;
      }
      retireNativeLoader();
      const count = Number(vue.items?.length) || 0;
      const rendered = table.querySelectorAll('.list-item').length;
      if ((count >= expected && rendered >= expected) || Date.now() - started > 1000) {
        resolve(true);
      } else {
        window.setTimeout(check, 30);
      }
    };
    check();
  });
  const cleanupForeignRows = () => {
    const table = document.querySelector('.list-table');
    if (!table || !takeOverActive) return;
    table.querySelectorAll('.list-item:not([data-puni-rendered])').forEach((item) => item.remove());
  };
  const ensureTakeOver = async (valid) => {
    const run = ++takeOverRun;
    if (!takeOverActive) {
      await waitForNativeSettle();
      if (run !== takeOverRun || !valid()) return false;
      takeOverActive = true;
    }
    return true;
  };
  const renderOwnerView = async (tab, key, push, scroll = false) => {
    if (!canClientSwitch()) return false;
    if (!await ensureTakeOver(canClientSwitch)) return false;
    const rendered = renderStatusView(tab, key, push, scroll);
    if (!rendered) takeOverActive = false;
    return rendered;
  };
  const renderFilteredView = async () => {
    if (!canClientFilterView()) return false;
    const run = ++filteredViewRun;
    themeMembershipFailed = false;
    const { failed } = await loadSelectedThemeMembers();
    if (run !== filteredViewRun || !canClientFilterView()) return false;
    if (failed) {
      themeMembershipFailed = true;
      updateFilterUi();
      return false;
    }
    const stillValid = () => run === filteredViewRun && canClientFilterView();
    if (!await ensureTakeOver(stillValid)) return false;
    if (!stillValid()) return false;
    const key = statusKeyFromCode(new URLSearchParams(location.search).get('status'));
    const tab = statusButtons.find((button) => statusTabKeys.get(button) === key) || null;
    const rendered = renderStatusView(tab, key, false, false);
    if (!rendered) takeOverActive = false;
    else updateFilterUi();
    return rendered;
  };
  const cardMarkup = (id, entry) => {
    const title = esc(entry.title);
    const image = esc(entry.image);
    const type = esc(entry.type || '');
    const progress = entry.total ? `${entry.watched} / ${entry.total}` : (entry.watched ? String(entry.watched) : '—');
    const href = esc(entry.url || `/anime/${id}/`);
    const adultClass = entry.genres.includes(HENTAI_GENRE) ? ' adult-entry' : '';
    return `<tbody class="list-item${adultClass}" data-puni-rendered="1" data-status="${entry.status}"><tr class="list-table-data"><td class="data status ${entry.status}"></td><td class="data image"><a href="${href}" class="link sort"><img src="${image}" alt="${title}" class="hover-info image" loading="lazy" decoding="async"></a></td><td class="data title clearfix"><a href="${href}" class="link sort">${title}</a></td><td class="data type">${type}</td><td class="data progress"><div class="progress-${id}"><span class="link">${esc(progress)}</span></div></td></tr></tbody>`;
  };
  const emptyStateMarkup = (key, filtered) => {
    const title = filtered ? 'No titles match these filters.' : 'No titles here yet.';
    const hint = filtered
      ? 'Adjust or clear filters to see more of your collection.'
      : key === 'all'
        ? 'Your library is empty.'
        : `Nothing is currently marked ${statusLabels[key] || key}.`;
    return `<tbody class="qa-empty-row" data-puni-empty="1"><tr class="qa-empty-line"><td colspan="5" class="qa-empty-cell"><div class="qa-empty-card" role="status"><strong class="qa-empty-title">${esc(title)}</strong><span class="qa-empty-hint">${esc(hint)}</span></div></td></tr></tbody>`;
  };
  const renderStatusView = (tab, key, push, scroll = true) => {
    const table = document.querySelector('.list-table');
    if (!table) return false;
    const previousScroll = window.scrollY;
    const header = table.querySelector('.list-table-header')?.parentElement?.cloneNode(true);
    const headerHtml = header ? header.outerHTML : '<tbody><tr class="list-table-header"><th class="header-title title">Anime Title</th></tr></tbody>';
    const filtered = canClientFilterView();
    const entries = filtered
      ? filteredStatusEntries(key, filterThemeSets())
      : key === 'all'
        ? [...library.entries()]
        : [...library.entries()].filter(([, entry]) => entry.status === key);
    const hasVisible = entries.some(([, entry]) => showsAdult() || !entry.genres.includes(HENTAI_GENRE));
    const emptyHtml = hasVisible ? '' : emptyStateMarkup(key, filtered);
    table.innerHTML = headerHtml + entries.map(([id, entry]) => cardMarkup(id, entry)).join('') + emptyHtml;
    const heading = document.querySelector('.list-unit .list-status-title .text');
    if (heading) heading.textContent = statusHeadings[key] || statusHeadings.all;
    const unit = table.closest('.list-unit');
    if (unit) unit.className = `list-unit ${key}`;
    statusButtons.forEach((button) => {
      const on = button === tab;
      button.classList.toggle('on', on);
      button.setAttribute('aria-current', on ? 'page' : 'false');
    });
    if (push && tab) {
      const url = new URL(tab.getAttribute('href') || tab.href, location.origin);
      history.pushState({ status: key }, '', url.href);
    }
    applySort();
    updateSortUi();
    if (scroll) window.scrollTo(0, 0);
    else window.scrollTo(0, previousScroll);
    return true;
  };
  const resetViewScroll = () => {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  };
  statusButtons.forEach((tab) => {
    tab.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!canClientSwitch()) {
        if (!panel.hidden || filterDraft) resetPanelState();
        return;
      }
      if (tab.classList.contains('on')) {
        event.preventDefault();
        window.scrollTo(0, 0);
        return;
      }
      const key = statusTabKeys.get(tab);
      if (!key) return;
      event.preventDefault();
      renderOwnerView(tab, key, true, true);
    });
  });
  window.addEventListener('popstate', () => {
    if (!canClientSwitch()) return;
    const key = statusKeyFromCode(new URLSearchParams(location.search).get('status'));
    const tab = statusButtons.find((item) => statusTabKeys.get(item) === key);
    if (!tab) return;
    renderOwnerView(tab, key, false, true).then((rendered) => {
      if (rendered) resetViewScroll();
    });
  });

  const persistSortState = () => {
    try {
      sessionStorage.setItem(sortStorageKey, JSON.stringify(sortState));
    } catch {
      return;
    }
  };

  const commitSort = () => {
    sortState.key = sortDraft.key;
    sortState.direction = sortDraft.key === 'default' ? 'desc' : sortDraft.direction;
    persistSortState();
    applySort();
    updateSortUi();
    close();
  };

  const resetSort = () => {
    sortDraft = { key: 'default', direction: 'desc' };
    commitSort();
  };

  const openSort = () => {
    filterDraft = null;
    sortDraft = { ...sortState };
    openShell(sortButton);
    panel.classList.remove('qa-panel-filters');
    panel.classList.add('qa-panel-sort');
    titleEl.textContent = 'Sort';
    panel.setAttribute('aria-label', 'Sort the collection');
    renderSortChips();
    showStep('sort');
    loadLibrary().then(() => {
      if (!panel.hidden && !steps.find((step) => step.dataset.step === 'sort')?.hidden) renderSortChips();
    });
  };

  const openFilters = () => {
    filterDraft = cloneFilterState(filterState);
    if (!themeMatches) themeCheckFailed = false;
    openShell(filterButton);
    panel.classList.remove('qa-panel-sort');
    panel.classList.add('qa-panel-filters');
    titleEl.textContent = 'Filters';
    panel.setAttribute('aria-label', 'Filter the collection');
    renderFilterChips();
    showStep('filters');
    loadLibrary().then(() => {
      renderFilterChips();
      loadThemeMatches().then(() => {
        if (!panel.hidden && !steps.find((step) => step.dataset.step === 'filters')?.hidden) renderFilterChips();
      });
    });
  };

  const updateLibraryViews = () => {
    markAdultEntries();
    if (!panel.hidden) {
      if (steps.find((step) => step.dataset.step === 'search')?.hidden === false) {
        if (input.value.trim()) renderResults(input.value);
        else render('');
      }
      if (steps.find((step) => step.dataset.step === 'filters')?.hidden === false) renderFilterChips();
    }
    let view;
    if (canClientSwitch()) {
      const key = statusKeyFromCode(new URLSearchParams(location.search).get('status'));
      const tab = statusButtons.find((button) => statusTabKeys.get(button) === key) || null;
      view = renderOwnerView(tab, key, false, false);
    } else if (canClientFilterView()) {
      view = renderFilteredView().then((rendered) => {
        if (!rendered && !takeOverActive) applySort();
      });
    } else {
      applySort();
    }
    updateSortUi();
    updateFilterUi();
    return view;
  };

  const resyncRestoredPage = () => {
    syncFilterStateFromLocation();
    resetPanelState();
    const storedSort = readStoredSort();
    sortState.key = storedSort.key;
    sortState.direction = storedSort.direction;
    sortDraft = { ...sortState };
    document.body.classList.toggle('show-adult', showsAdult());
    const view = updateLibraryViews();
    resetViewScroll();
    Promise.resolve(view).then(resetViewScroll);
  };

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    resyncRestoredPage();
  });

  const filterSummaryBuild = () => {
    const row = document.querySelector('.list-status-title');
    if (!row) return;
    filterSummary = document.createElement('div');
    filterSummary.id = 'filters-summary';
    filterSummary.className = 'filters-summary';
    filterSummary.hidden = true;
    filterSummary.innerHTML = `
      <span class="filters-summary-label">Filtered</span>
      <span class="filters-summary-chips" id="filters-summary-chips"></span>
      <span class="filters-summary-count" id="filters-summary-count"></span>
      <button type="button" class="filters-summary-clear" id="filters-summary-clear">Clear</button>`;
    row.after(filterSummary);
    filterSummaryChips = filterSummary.querySelector('#filters-summary-chips');
    filterSummaryCount = filterSummary.querySelector('#filters-summary-count');
    filterSummary.querySelector('#filters-summary-clear').addEventListener('click', () => {
      clearFilterState(filterState);
      applyFilterState();
    });
  };

  filterButton.addEventListener('click', openFilters);
  sortButton.addEventListener('click', openSort);
  qsApply.addEventListener('click', commitSort);
  qsReset.addEventListener('click', resetSort);
  searchButton.addEventListener('click', () => openSearch());
  panel.querySelector('.qa-close').addEventListener('click', close);
  backdrop.addEventListener('click', close);
  panel.querySelector('.qa-back').addEventListener('click', () => {
    setSearchMode();
    showStep('search');
    results.scrollTop = searchScroll;
  });
  qfApply.addEventListener('click', commitFilterDraft);
  qfClear.addEventListener('click', () => {
    clearFilterState(filterState);
    filterDraft = null;
    applyFilterState();
  });

  input.addEventListener('input', () => render(input.value));
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const imageLink = event.target.closest('.list-item .data.image a[href*="/anime/"]');
    if (!imageLink) return;
    event.preventDefault();
    event.stopPropagation();
    const id = Number((imageLink.getAttribute('href') || '').match(/\/anime\/(\d+)/)?.[1]);
    if (!id) return;
    const open = () => {
      const entry = library.get(id);
      if (!entry) {
        location.href = imageLink.href;
        return;
      }
      openShell(imageLink);
      panel.classList.remove('qa-panel-filters', 'qa-panel-sort');
      titleEl.textContent = 'Update status';
      panel.setAttribute('aria-label', 'Update anime status');
      input.value = '';
      pick({ kind: 'local', anime: localAnime(id, entry), owned: entry });
      searchScroll = 0;
    };
    if (libraryReady) open();
    else loadLibrary().then(open);
  });
  const isTyping = (event) => {
    const target = event.target;
    return target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable);
  };

  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      close();
      return;
    }
    if (!panel.hidden) return;
    if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event)) return;
    if (key === '/') {
      event.preventDefault();
      openSearch();
      return;
    }
    if (key.toLowerCase() === 'f') {
      event.preventDefault();
      openFilters();
      return;
    }
    if (key.toLowerCase() === 's') {
      event.preventDefault();
      openSort();
      return;
    }
    if (key === '?') {
      event.preventDefault();
      openSearch();
      return;
    }
    const statusKeys = { a: 0, w: 1, c: 2, h: 3, d: 4, p: 5 };
    const tabIndex = statusKeys[key.toLowerCase()];
    if (tabIndex !== undefined) {
      event.preventDefault();
      const tab = statusButtons[tabIndex];
      if (tab) tab.click();
    }
  });

  const markAdultEntries = () => {
    document.querySelectorAll('.list-item').forEach((item) => {
      if (item.classList.contains('adult-entry')) return;
      const link = item.querySelector('.data.image a[href*="/anime/"]');
      const id = Number((link?.getAttribute('href') || '').match(/\/anime\/(\d+)/)?.[1]);
      if (!id) return;
      const entry = library.get(id);
      if (entry?.genres.includes(HENTAI_GENRE)) item.classList.add('adult-entry');
    });
  };

  const init = () => {
    try {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    } catch {
    }
    filterSummaryBuild();
    if (showsAdult()) document.body.classList.add('show-adult');
    updateSortUi();
    updateFilterUi();
    loadLibrary();
    const table = document.querySelector('.list-table');
    if (table) {
      markAdultEntries();
      tableObserver = new MutationObserver((records) => {
        markAdultEntries();
        if (takeOverActive) {
          cleanupForeignRows();
          return;
        }
        const added = records.some((record) => [...record.addedNodes].some((node) => node.nodeType === 1 && (node.matches('.list-item') || Boolean(node.querySelector('.list-item')))));
        if (added && sortState.key !== 'default') applySort();
      });
      tableObserver.observe(table, { childList: true, subtree: true });
    }
  };

  window.qa = { openSearch, openFilters, openSort, close, library, filterState, sortState, applySort, statusCounts: libraryStatusCounts };
  init();
})();
