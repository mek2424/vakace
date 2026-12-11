# Předání session — Vakace: záloha do souboru, cloud Firebase, předpověď Hodin se směnami, průvodce Nový rok (11. 12. 2026)

**ČTI JAKO PRVNÍ.** Předávka podle skillu `session-handoff`. Kdo předává příště, ať tento dokument PŘEPÍŠE aktuálním stavem (nepřidávat další).

## Kde to začalo
Mek (Čech, není vývojář, testuje na reálném Androidu, často z telefonu) má počítadlo dovolené „Vakace“ (PWA na GitHub Pages). Zaměstnavatel vede dovolenou v hodinách, Mek ji chce vidět ve dnech. Session začala „lepším ukládáním dat“ (data byla jen v IndexedDB Chromu) a pokračovala hlídáním hodin dopředu: Mek přecházel z listopadu s +9 h a stejně skončil v mínusu, protože fond zaměstnavatele počítá i svátky ve všední den. Vše níže je nasazené a Mek potvrdil, že funguje.

## Pravidla komunikace a vzhledu
### Komunikace (obecná pravidla Meka, platí napříč projekty)
- Česky, věcně, krátce. Bez omáčky, bez chválení, bez opakování.
- Mek pracuje z telefonu: každá závěrečná zpráva stojí sama o sobě (co se stalo, co je vidět kde, otázka přímo v textu). Žádné „viz výše“.
- Odkazy celé a klikací. Čísla, verze a velikosti přesně. Jedna zpráva = jeden jasný stav: nahoře výsledek, pod tím podrobnosti, na konci otázka.
- Když něco trvá, jednou větou napsat, co právě děláš.
- **Číslované otázky** průběžně přes projekt (poslední použité číslo: **24**). Každá má možnosti A/B/C, každá dělá něco jiného, u každé poctivá nevýhoda, na konci doporučení. Mek odpovídá písmenem („25A“). Dvojznačná nebo volná odpověď → zeptat se znovu (ale když Mek otázku přeskočí vlastní zprávou, znovu se neptat, rozhodnout a uvést v „Co jsem určil sám“). Mek má rád klikací dotazník (AskUserQuestion, max 4 otázky, doporučená volba první).
- Ptát se jen na to, co rozhoduje; drobnosti rozhodnout sám a vypsat v „Co jsem určil sám“.
- Návody pro Meka po bodech pro úplné začátečníky (Windows, telefon Android, Chrome). Konzole Firebase je u Meka anglicky a v novém rozložení (menu „Databases & Storage“, „Security“).

### Postup práce
- **Nejdřív probrat, pak stavět.** U výpočtů a logiky nejdřív návrh ke schválení. Větší novinku ukázat jako klikací náhled (artifact).
- Po malých kolech; každé kolo v samostatné větvi.
- **Nasazení jen na výslovné „nasaď“.** Souhlas s jedním krokem neplatí pro další.
- Neměnit víc, než je potřeba. Odstraněné věci nevracet.
- Ověřovat (Playwright v kontejneru, u datových logik `page.clock.setFixedTime`), psát jen ověřené. Poctivě říct, co prošlo, co selhalo, co je neověřené. Kriticky upozornit na slabý nápad.
- Mazání a rušení s možností vrátit / s potvrzením.

### Vzhled (platí napořád)
- Tmavý večerní Frutiger Aero, skleněné karty (`.glass`), písma Nunito + Comfortaa, CSS proměnné (`--text2 #9ecce0`, `--text3 #5a8faa`, `--aqua #00c8f0`, `--green #40d060`, `--orange #ffaa30`, `--red #ff5050`); fialová `#c58cff` pro mimořádné směny.
- Velký kruh (230 px, číslo 72 px) se zbývajícími dny.
- **Dny primárně, hodiny malé v závorce.** Desetinná čárka, max 2 desetinná místa, koncové nuly pryč (`fmtD`).
- Show, don't tell: stav ikonou, barvou, štítkem, ne větami. Nové prvky skládat z existujících komponent.
- Popup na den `taken` (doslovně): „Vypni to. Neřeš to. Užívej.“ / „Debílku, seš na 🏝️ Vakaci!“ / „Klepni kamkoliv a zavři tuhle appku 🤙“.
- Název obsahuje emoji palmy (🏝️ Vakace).

### Co Mek výslovně odstranil nebo nechtěl (NEVRACET)
- Půlden dovolené. Právní info box v Nastavení. Celé propojení s kalendářem (export .ics, Google Calendar, Web Share). Nastavení „Upozornit pod X dní“ (pole `si-alert` v kódu ale zůstalo).
- Řádek „🎯 +X min každý pracovní den“ v Hodinách (Mek: „jen to opakuje, co už tam je“).
- Na Přehledu nesmí svítit upozornění na hodiny k oběma termínům — jen k nejbližšímu.

## Aplikace — kde co je
Repo **https://github.com/mek2424/vakace** (veřejné). GitHub Pages z větve `main`, kořen: **https://mek2424.github.io/vakace/**. Nasazení = fast-forward merge pracovní větve do `main` + push (až po „nasaď“). Session nedosáhne na `mek2424.github.io` ani `www.gstatic.com` (proxy) → živý web ověřuje Mek. `firestore.googleapis.com` z kontejneru dosažitelný je.

Větev `main` @ `b086f32` před tímto předáním (ověřeno `git ls-remote`); commit s tímto předáním je hned po něm.

| soubor | velikost | popis |
|---|---|---|
| `index.html` | 86 058 B, 1 489 ř. | celá aplikace (vanilla HTML/CSS/JS, bez buildu) |
| `sw.js` | 1 512 B | service worker, `const VERZE = 'vakace-v13'`; stránka network-first, ostatní cache-first, cizí domény neřeší. **Při každé změně aplikace zvýšit VERZE.** |
| `lib/firebase-11.10.0.js` | 231 499 B | Firebase SDK přibalený lokálně (ESM, esbuild): app, auth (Google popup), firestore/lite. V cache SW → appka i offline. |
| `tools/firebase-entry.js` | 479 B | zdroj a příkaz pro znovusestavení `lib/firebase-11.10.0.js` |
| `manifest.webmanifest` | 584 B | Vakace, `start_url`/`scope` `./`, standalone, #0d2a42 |
| `icons/`, `fonts/` | | ikony; Nunito + Comfortaa woff2 lokálně (offline) |
| `README.md` | 3 773 B | návod pro Meka: Pages, instalace, přenos z APK, aktualizace, Cloud, Záloha |
| `CLAUDE.md` | | toto předání |

### Firebase (projekt `vakace`, plán Spark zdarma, vlastník Mekův Google účet)
- Config je v `index.html` jako `FB_CONFIG` (není tajný; repo veřejné je v pořádku).
- Authentication: přihlášení Google zapnuté; autorizovaná doména `mek2424.github.io`.
- Firestore (Standard, Evropa), produkční režim, pravidla: `match /users/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }`. Ověřeno z kontejneru: čtení bez přihlášení → `permission-denied`.
- Data: dokument `users/{uid}` = `{data: <JSON text celé zálohy>, updatedAt: <ISO>}`. Jedna verze, přepisuje se, bez historie.

### Struktura `index.html`
- 4 záložky: Přehled `sc-overview`, Kalendář `sc-cal`, Hodiny `sc-hours`, Nastavení `sc-settings`; `showTab(name, el)`.
- **Úložiště:** IndexedDB `vakace-v2`, store `kv` (keyPath `k`), objekt `DB` (`open/get/set/del`). `DB.set/del` u klíčů z `DATA_KEYS` zároveň zapíše meta `backup` (přes `markChanged()`). Datové klíče `DATA_KEYS = ['entries','cfg','sickDays','hours','hoursLog','shifts','cfgArchive']`:
  - `entries` = `{"RRRR-MM-DD": "taken"|"planned"|"sick"}`
  - `cfg` = `{totalHours, hoursPerDay, year, carriedHours, carriedDeadline1, carriedDeadline2, alertDaysBefore, sickAllowance}`
  - `sickDays` = starý počet nemoci bez data (`clearLegacySick()`)
  - `hours` = `{month:'RRRR-MM', prev, fond, work}` (texty)
  - `hoursLog` = `{'RRRR-MM': převod na konci měsíce}` — zapisuje `rollHours` při přechodu měsíce (od nasazení; starší měsíce chybí)
  - `shifts` = `{'RRRR-MM-DD': hodiny}` — mimořádné směny o víkendech a svátcích
  - `cfgArchive` = `{RRRR: cfg}` — nastavení předchozích let (pojistka „Vrátit rok“)
  - nedatové klíče: `backup` = `{savedAt, changedAt, dirty, cloudAt, cloudUid}`, `yearSnooze` = datum „Připomenout zítra“
- `currentData()` = všechny datové klíče; používají ho Export, soubor `.txt` i cloud. `applyData(data)` = společný import (soubor, schránka, cloud).
- **Záloha do souboru:** `saveBackupFile()` stáhne `vakace-zaloha-RRRR-MM-DD.txt`; `#file-imp` přijímá `.txt` i `.json`. Karta **💾 Záloha** (`#bk-chip`, `updateBackupChip()`) je na Přehledu úplně dole: bez cloudu „nikdy/dnes/před X dny“, oranžově při neuložených změnách a záloze starší 7 dní; s cloudem „☁️ v cloudu“ zeleně / „odesílám…“ / „čeká na internet“ oranžově. Klepnutí = stáhnout `.txt`. Init volá `navigator.storage.persist()`.
- **Cloud:** `cloudInit()` (dynamický import lib), `cloudLoginToggle()` (Nastavení → ☁️ Cloud (Google), `#cloud-btn`, `#cloud-who`), `cloudPull()` při startu/návratu do appky/online, `cloudPush()` 2 s po změně (`scheduleCloudPush`). Rozhodování podle příznaků, ne hodin zařízení: `dirty` (neodeslaná změna) a `remoteChanged` (`remote.updatedAt !== backup.cloudAt`); obojí → vyhrává novější `updatedAt`; první přihlášení s rozdílnými daty → `confirm` (OK = cloud, Zrušit = telefon). `cloudApplying` potlačí označení změny při aplikaci dat z cloudu.
- **Kalendář** `toggleDay(d)`: pracovní den nic → `taken`/`planned` → `sick` → nic. Víkend a svátek → `editShift(d)` (okno s hodinami, výchozí `hoursPerDay`; Smazat s potvrzením); směna fialově `.cd.shift` s hodinami. Svátky `czechHolidays(y)` (v této session doplněn **28. 9.**).
- **`compute()`**: přenesená dovolená se čerpá přednostně (11A): `carriedLeftH`, `carriedAtRiskH`, po termínu `carriedLostH`. Záznamy filtrovány podle `cfg.year`.
- **`updateOverview()`**: kruh, karty, přenesená, sick days, upozornění — mezi nimi `⏱️ Hodiny: k <termín> bude chybět X h` jen pro `hoursForecast()[0]` (nejbližší termín); na konci volá `updateHours()` a `updateBackupChip()`.
- **Hodiny**: `computeHours`, `rollHours` (nový měsíc: výsledek → `hoursLog` a `prev`; po měsíci 06 nebo 12 je `prev = '0'`, i při přeskočení termínu), `updateHours`, `hoursInput`. Převod = prev + odpracováno + dovolená (taken+planned × hpd) + nemoc − fond.
  - **Předpověď** `hoursForecast()`: aktuální a příští pololetí (termíny `HOURS_DEADLINE_MONTHS = ['06','12']`, 30. 6. a 31. 12.). Budoucí měsíc: `monthDelta` = + směny − svátky ve všední den × hpd (fond zaměstnavatele = všechny všední dny vč. svátků). Aktuální měsíc s vyplněným fondem = výsledek výkazu + jen směny po dnešku (svátky už ve výkazu); bez fondu = odhad. Minulé měsíce z `hoursLog`, předchozí měsíc případně z `prev`.
  - `renderHoursStrip()`: karta „Převod na konci měsíce“ (`#h-halves`), dvě řady s rokem, čárkované = odhad, u termínu ✅/⚠️/⏳ s číslem; `#h-why` rozpis „svátky ve všední den N × 7,75 = −X h (data), směny +Y h“.
- **Průvodce Nový rok**: `maybeOfferNewYear()` při startu, když `new Date().getFullYear() > cfg.year` a není `yearSnooze` dnes; `newYearWizard()` (okno `#ny-modal`, rozpis zbytku roku, předvyplní nárok, přeneseno = `compute().remH`, termíny o rok dál; „Přejít na RRRR“ / „Připomenout zítra“); `undoNewYear()` z `cfgArchive`. V Nastavení `#ny-btn` „🎆 Přejít na rok cfg.year+1“ a `#ny-undo` „↩ Vrátit rok cfg.year−1“ (`updateNewYearButtons()` z `loadSettingsUI`).
- `showVacPopup()` dynamicky (inline styly), volá ho `checkVacationDay()` 800 ms po startu.

## Co se rozhodlo a nasadilo
- 12B + 13A: `storage.persist()` + záloha do souboru `.txt` jedním klepnutím, karta Záloha s hlídáním stáří; import `.txt`. Nasazeno (`0af3ff5`).
- 14A (+16A): cloud přes Firebase (přihlášení Googlem, Firestore), automatická synchronizace; Firebase SDK přibalen lokálně (gstatic z kontejneru blokovaný, navíc offline). Nasazeno (`a18c8e8`), Mek ověřil: „svítí zeleně v cloudu“.
- 15A: záloha nasazena před cloudem. Karta Záloha přesunuta na konec Přehledu (Mekovo přání, `13c0a9c`).
- 17A + 18A + Mekova info „první termín konec června, červenec začíná s nulou“: proužek měsíců, termíny 30. 6. a 31. 12., po termínu převod 0 (i plus). Řádek s minutami Mek zrušil. Nasazeno (`38afda6`).
- 19 nezodpovězeno (co přesně zadává do „Odpracováno“) → ponecháno: „Převod do příštího“ = výsledek celého měsíce.
- 22A + 23A: předpověď do termínu se svátky a mimořádnými směnami, upozornění na Přehledu, oprava svátku 28. 9. Nasazeno (`060582e`). Upozornění jen k nejbližšímu termínu (`0e42623`).
- 24A: průvodce Nový rok. Nasazeno (`b086f32`), Mek ověřil („sedí, funguje“). Čísla v okně dnes: zbytek 2026 = 8 d (62 h).
- Mekova čísla (hpd 7,75): nárok 178,5 h + přeneseno 77,25 h (fáze 2 = 31. 12. 2026) = 33 d, čerpáno 20 d, plánováno 5 d, zbývá 8 d (62 h); sick days 4/4; Hodiny: listopad +9 h, prosinec −3 h; bez směn k 30. 6. 2027 −23,25 h (svátky 1. 1., 26. 3., 29. 3.).
- Ke sdílení s kolegy (otázka 21, Mek neodpověděl, zatím nic): funguje každému s vlastním Google účtem; termíny Hodin pevně v kódu; popup „Debílku…“; Mek jako vlastník projektu vidí data kolegů ve Firestore.

## Klíčové dokumenty pro další session
1. `CLAUDE.md` v repu `mek2424/vakace` (toto předání; v projektu na claude.ai má být jako `claude/vakace-predani-session.md` — Mek ho tam nahrává sám).
2. `index.html` — podle oddílu „Struktura“ výše.
3. `README.md` — návod pro Meka (při změně ukládání/Hodin aktualizovat).
4. `sw.js` — při každé změně zvýšit `VERZE`.
5. Náhled Hodin (artifact, verze 2: předpověď + směny): https://claude.ai/artifact/USE6FrmVo78qhdUoxnovRa ; starší náhled Hodin: https://claude.ai/artifact/AFYHFwe8nrQaXpe7ZMmaxe

## Běžící stav
- Procesy na pozadí, naplánované úlohy: žádné.
- Rozpracovaná práce: žádná, `main` čistý a pushnutý.
- Dočasné: lokální klon `/home/user/vakace`, scratchpad (testovací skripty, `fb/` s npm firebase) zaniknou; vše podstatné je na GitHubu.

## Ověření, že všechno sedí
- `git ls-remote https://github.com/mek2424/vakace` → `refs/heads/main` = commit s tímto předáním (rodič `b086f32`).
- Vytáhnout `<script>` z `index.html` a `node --check` → bez chyby.
- `<div` / `</div>` v HTML části (od `<body>` po `<script>`): 196 / 196.
- Počty po 1: `function saveBackupFile`, `function cloudPull`, `function cloudPush`, `function hoursForecast`, `function renderHoursStrip`, `function editShift`, `function newYearWizard`, `function undoNewYear`, `function showVacPopup`, `${y}-09-28`.
- `sw.js` obsahuje `vakace-v13` a `./lib/firebase-11.10.0.js`.
- Na telefonu (ověřuje Mek): Přehled dole „☁️ Záloha · v cloudu“; Hodiny proužek 2026 (Čvc–Pro) + 2027 (Led–Čer); Kalendář víkend → fialové okno směny; Nastavení „🎆 Přejít na rok 2027“.

## Odložené a otevřené
- Otevřené — mzdová: čerpá se přenesená dovolená opravdu první? Nárok 178,5 h vs. dříve uváděných 194 h?
- Otevřené — otázka 19: zadává Mek do „Odpracováno“ celý měsíc z výkazu, nebo jen k dnešku? Ovlivňuje předpověď aktuálního měsíce (a zda se směny aktuálního měsíce nepočítají dvakrát).
- Otevřené — otázka 21 (kolegové): nic neupraveno; doporučení bylo „A — nic, dokud se někdo neozve“.
- Odložené — omezit API klíč Firebase na doménu `mek2424.github.io` v Google Cloud (pojistka navíc, ~5 min).
- Odložené — úklid: mrtvý kód `spawnBubbles`, CSS `.notif-btn`, `.cal-gcal-btn`, `.law-card`, pole `si-alert`; staré větve na GitHubu `pwa`, `hodiny`, `nemoc`, `sickdays`, `prenesena`, `zaloha`, `cloud`, `zaloha-dolu`, `hodiny-rok`, `smeny`, `varovani-jedno`, `novy-rok` (všechny sloučené).
- Odložené — systémové notifikace (Notification API / push), v PWA nikdy nezkoušeno.
- Odložené — směny jen na víkend/svátek; delší směna v běžný pracovní den se nedá zadat.

## Kde pokračovat
Počkat, co Mek přinese od mzdové (pořadí čerpání přenesené dovolené, nárok, význam „Odpracováno“), a podle toho případně upravit výpočty; jinak je appka hotová.
