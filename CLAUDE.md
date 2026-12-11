# Předání session — Vakace: PWA na GitHub Pages hotová a ověřená, další krok lepší ukládání dat (11. 12. 2026)

**ČTI JAKO PRVNÍ.** Předávka podle skillu `session-handoff`. Kdo předává příště, ať tento dokument PŘEPÍŠE aktuálním stavem (nepřidávat další).

## Kde to začalo
Mek (Čech, není vývojář, testuje na reálném Androidu, často z telefonu) má počítadlo dovolené „Vakace“. Zaměstnavatel vede dovolenou v hodinách, Mek ji chce vidět ve dnech. Aplikace byla Capacitor APK; v této session se převedla na PWA na GitHub Pages a přibyly Hodiny (hlídání výkazu), nemoc v kalendáři, roční nárok sick days a přednostní čerpání přenesené dovolené. Vše nasazeno a Mekem ověřeno na telefonu. Mek chce teď řešit **lepší ukládání dat**.

## Pravidla komunikace a vzhledu
### Komunikace (obecná pravidla Meka, platí napříč projekty)
- Česky, věcně, krátce. Bez omáčky, bez chválení, bez opakování.
- Mek pracuje z telefonu: každá závěrečná zpráva stojí sama o sobě (co se stalo, co je vidět kde, otázka přímo v textu). Žádné „viz výše“.
- Odkazy celé a klikací. Čísla, verze a velikosti přesně. Jedna zpráva = jeden jasný stav: nahoře výsledek, pod tím podrobnosti, na konci otázka.
- Když něco trvá, jednou větou napsat, co právě děláš.
- **Číslované otázky** průběžně přes projekt (poslední použité číslo: **11**). Každá má možnosti A/B/C, každá dělá něco jiného, u každé poctivá nevýhoda, na konci doporučení. Mek odpovídá písmenem („12A“). Dvojznačná nebo volná odpověď → zeptat se znovu. Mek má rád klikací dotazník (AskUserQuestion, max 4 otázky, doporučená volba první).
- Ptát se jen na to, co rozhoduje; drobnosti rozhodnout sám a vypsat v „Co jsem určil sám“.
- Návody pro Meka po bodech pro úplné začátečníky (Windows, telefon Android, Chrome).

### Postup práce
- **Nejdřív probrat, pak stavět.** U výpočtů a logiky nejdřív návrh ke schválení. Větší novinku ukázat jako klikací náhled (artifact).
- Po malých kolech; každé kolo v samostatné větvi.
- **Nasazení jen na výslovné „nasaď“.** Souhlas s jedním krokem neplatí pro další.
- Neměnit víc, než je potřeba. Odstraněné věci nevracet.
- Ověřovat (Playwright v kontejneru), psát jen ověřené. Poctivě říct, co prošlo, co selhalo, co je neověřené. Kriticky upozornit na slabý nápad.
- Mazání a rušení s možností vrátit / s potvrzením.

### Vzhled (platí napořád)
- Tmavý večerní Frutiger Aero, skleněné karty (`.glass`), písma Nunito + Comfortaa, CSS proměnné (`--text2 #9ecce0`, `--text3 #5a8faa`, `--aqua #00c8f0`, `--green #40d060`, `--orange #ffaa30`, `--red #ff5050`).
- Velký kruh (230 px, číslo 72 px) se zbývajícími dny.
- **Dny primárně, hodiny malé v závorce.** Desetinná čárka, max 2 desetinná místa, koncové nuly pryč (`fmtD`).
- Show, don't tell: stav ikonou, barvou, štítkem, ne větami. Nové prvky skládat z existujících komponent.
- Popup na den `taken` (doslovně): „Vypni to. Neřeš to. Užívej.“ / „Debílku, seš na 🏝️ Vakaci!“ / „Klepni kamkoliv a zavři tuhle appku 🤙“.
- Název obsahuje emoji palmy (🏝️ Vakace).

### Co Mek výslovně odstranil (NEVRACET)
- Půlden dovolené. Právní info box v Nastavení. Celé propojení s kalendářem (export .ics, Google Calendar, Web Share). Nastavení „Upozornit pod X dní“ (pole `si-alert` v kódu ale zůstalo).

## Aplikace — kde co je
Repo **https://github.com/mek2424/vakace** (veřejné). GitHub Pages z větve `main`, kořen: **https://mek2424.github.io/vakace/**. Nasazení = fast-forward merge pracovní větve do `main` + push (až po „nasaď“). Session NESMÍ zakládat repa ani měnit Pages přes API a nedosáhne na `mek2424.github.io` (proxy) → živý web neověří, ověřuje Mek.

Větev `main` @ `5f81b29` před tímto předáním (ověřeno `git ls-remote`); commit s tímto předáním je hned po něm. Staré větve `pwa`, `hodiny`, `nemoc`, `sickdays`, `prenesena` jsou sloučené (lze smazat). Původní Capacitor verze je v historii, commit `54cf504`.

| soubor | velikost | popis |
|---|---|---|
| `index.html` | 59 942 B, 1080 ř. | celá aplikace (vanilla HTML/CSS/JS, bez buildu) |
| `sw.js` | 1 480 B | service worker, `const VERZE = 'vakace-v6'`; stránka network-first, ostatní cache-first. **Při každé změně aplikace zvýšit VERZE.** |
| `manifest.webmanifest` | 584 B | Vakace, `start_url`/`scope` `./`, standalone, #0d2a42 |
| `icons/` | | `icon-180/192/512.png`, `maskable-512.png` (512 zvětšené z 192, mírně měkčí) |
| `fonts/` | | Nunito + Comfortaa woff2 (latin, latin-ext) + `fonts.css` — fungují offline |
| `README.md` | 2 653 B | návod pro Meka: Pages, instalace na plochu, přenos z APK, aktualizace |
| `CLAUDE.md` | | toto předání |

### Struktura `index.html`
- 4 záložky: Přehled `sc-overview`, Kalendář `sc-cal`, Hodiny `sc-hours`, Nastavení `sc-settings`; `showTab(name, el)`.
- **Úložiště:** IndexedDB `vakace-v2`, store `kv` (keyPath `k`), objekt `DB` (`open/get/set/del`). Klíče:
  - `entries` = `{"RRRR-MM-DD": "taken"|"planned"|"sick"}`
  - `cfg` = `{totalHours, hoursPerDay, year, carriedHours, carriedDeadline1, carriedDeadline2, alertDaysBefore, sickAllowance}` (výchozí `sickAllowance` 4)
  - `sickDays` = starý počet nemoci bez data (dřív zadávaný ±); na Přehledu odkaz „z toho N bez data ✕“ → `clearLegacySick()`
  - `hours` = `{month:'RRRR-MM', prev, fond, work}` (texty, čárka i tečka)
- **Kalendář** `toggleDay(d)`: nic → `taken` (dnes/minulost) nebo `planned` (budoucnost) → `sick` → nic. Víkendy a svátky (`czechHolidays`, `easterSunday`) se nedají klepnout.
- **`compute()`**: přenesená dovolená se čerpá **přednostně** (11A): `taken` do posledního termínu ji ubírají → `carriedLeftH`; s `planned` → `carriedAtRiskH`; po termínu propadne jen nevyčerpaná část `carriedLostH`. Záznamy filtrovány podle `cfg.year`.
- **`updateOverview()`**: kruh, karty, karta přenesené („✓ vyčerpáno“ / „zbývá X d (Y h)“ / „✕ propadlo“), chip sick days „použito / nárok“ + proužek, červeně „vyčerpáno“ (`.sick-chip.over`), upozornění (přenesená jen při `carriedAtRiskH > 0`); na konci volá `updateHours()`.
- **Hodiny**: `rollHours`, `computeHours`, `updateHours`, `loadHoursUI`, `hoursInput`. Převod do příštího = převod z minula + odpracováno + dovolená (taken+planned v měsíci × hoursPerDay) + nemoc (sick v měsíci × hoursPerDay) − fond. Zeleně ≥ 0, červeně „chybí ti X h“; bez fondu „—“. Nový měsíc: výsledek minulého → `prev`, ostatní vynulovat.
- **Záloha**: `exportData()` (okno s `textarea#export-ta`, kopírovat do schránky; JSON `{entries, cfg, sickDays, hours}`), `importData()` (soubor), `importFromClipboard()` (okno `textarea#import-ta`, čte schránku, jinak ruční vložení), společná `applyImport(text)`. `clearAll()` maže entries, sickDays, hours (cfg ne).
- `showVacPopup()` dynamicky (inline styly), volá ho `checkVacationDay()` 800 ms po startu.

## Co se rozhodlo a nasadilo
- PWA nahradila APK (4A) — aktualizace bez Android Studia. Data APK a PWA jsou oddělená; Mek je přenesl přes Export → schránka → „📋 Ze schránky“ (7A), ověřeno.
- Repo veřejné kvůli Pages zdarma (6A); `pwa` sloučena do `main`, Pages z `main` (8A).
- Písma lokálně (offline).
- Hodiny: náhled https://claude.ai/artifact/AFYHFwe8nrQaXpe7ZMmaxe schválen (1A náhled, 2A jen aktuální měsíc); nasazeno, ověřeno.
- Nemoc jen v kalendáři (9A), ± tlačítka odstraněna; nasazeno, ověřeno („nemoc sedí“).
- Roční nárok sick days v Nastavení `si-sick` (0 = nesledovat), na Přehledu „2 / 4“ + proužek (10A); nasazeno, ověřeno.
- Přenesená dovolená přednostně (11A); nasazeno, ověřeno („funguje“).
- Mekova čísla (hpd 7,75): nárok 33 d = 255,75 h, z toho přeneseno 77,25 h (termín fáze 2 = 31. 12. 2026), čerpáno 20 d, plánováno 5 d, zbývá 8 d (62 h), sick days 4/4.

## Klíčové dokumenty pro další session
1. `CLAUDE.md` v repu `mek2424/vakace` (toto předání; v projektu na claude.ai má být jako `claude/vakace-predani-session.md`).
2. `index.html` — hlavně objekt `DB`, `exportData`, `applyImport`, `importFromClipboard` a Init na konci skriptu (místo, kde se řeší ukládání).
3. `README.md` — návod pro Meka (při změně ukládání aktualizovat oddíl o záloze).
4. `sw.js` — při každé změně zvýšit `VERZE`.

## Běžící stav
- Procesy na pozadí, naplánované úlohy: žádné.
- Rozpracovaná práce: žádná, `main` čistý a pushnutý.
- Dočasné: lokální klon této session `/home/user/vakace/repo` a scratchpad zaniknou; vše podstatné je na GitHubu. Náhled Hodin (artifact) zůstává.

## Ověření, že všechno sedí
- `git ls-remote https://github.com/mek2424/vakace` → `refs/heads/main` = commit s tímto předáním (rodič `5f81b29`).
- Vytáhnout `<script>` z `index.html` a `node --check` → bez chyby.
- `<div` / `</div>` v HTML části (od `<body>` po `<script>`): 179 / 179.
- Počty: `function showVacPopup` 1, `export-ta` 2, `import-ta` 2, `function rollHours` 1, `function clearLegacySick` 1, `changeSick` 0, `changeHoursSick` 0.
- `sw.js` obsahuje `vakace-v6`.
- Na telefonu (ověřuje Mek): 4 záložky, karta přenesené „✓ vyčerpáno“, sick days „4 / 4 VYČERPÁNO“, Hodiny počítají nemoc z kalendáře.

## Odložené a otevřené
- **Otevřené — lepší ukládání dat (Mek: „lépe vyřešit ukládání dat“, chce řešit jako další).** Dnes vše jen v IndexedDB Chromu v telefonu; smazání dat webu / odinstalace = ztráta; záloha jen ručním Exportem. Možnosti k návrhu jako otázka 12 (A/B/C s nevýhodami):
  - `navigator.storage.persist()` — prohlížeč data sám nesmaže; malá změna, nechrání před ručním smazáním.
  - Připomínka zálohy (např. 1× měsíčně) — nic nového nepotřebuje, ale stále ruční.
  - Automatická záloha / synchronizace do cloudu (Google Disk, Firebase, GitHub Gist…) — nejbezpečnější, vyžaduje přihlášení a víc práce; repo je veřejné, žádné klíče do kódu.
  - Kombinace (persist + připomínka hned, cloud později).
- Otevřené — mzdová: čerpá se přenesená dovolená opravdu první? Letošní nárok 178,5 h (v Nastavení) vs. dříve uváděných 194 h?
- Otevřené — Hodiny: zaměstnavatel nezapočítal svátek 17. 11.; prosinec vychází −3 h, se svátky 24./25. 12. by bylo +12,50 h. Mek měl zjistit u mzdové.
- Odložené — systémové notifikace (horní lišta): v PWA by šly přes Notification API / push, v PWA nikdy nezkoušeno.
- Odložené — přechod na rok 2027: žádný automatický přenos (Mek ručně změní rok, přenesené hodiny a termíny).
- Odložené — mrtvý kód k úklidu: `spawnBubbles`, CSS `.notif-btn`, `.cal-gcal-btn`, `.law-card`; pole `si-alert`.
- Odložené — staré větve na GitHubu (`pwa`, `hodiny`, `nemoc`, `sickdays`, `prenesena`) lze smazat.

## Kde pokračovat
Navrhnout Mekovi otázku 12 k lepšímu ukládání dat (varianty výše s nevýhodami a doporučením) a bez jeho odpovědi nic nestavět.
