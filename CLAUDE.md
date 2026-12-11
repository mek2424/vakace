# Předání session — Vakace: PWA nasazená (Hodiny, nemoc v kalendáři, sick days, přenesená přednostně) (11. 12. 2026)

**ČTI JAKO PRVNÍ.** Předávka pro Claude Code, psaná podle skillu `session-handoff`. Kdo předává příště, ať tento dokument PŘEPÍŠE aktuálním stavem.

Stav 11. 12. 2026: větev `main` = `pwa` = PWA nasazená na telefonu (`index.html` v kořeni; původní Capacitor verze je v historii, commit `54cf504`). Hodiny nasazeny (merge `hodiny` → `main`), Mek potvrdil, že na telefonu fungují. Nemoc v kalendáři (9A) nasazena, Mek potvrdil („nemoc sedí“). Sick days nárok (10A) nasazen. Přenesená dovolená přednostně (11A) nasazena; na telefonu zatím neověřeno. GitHub: https://github.com/mek2424/vakace (veřejné). Pages: https://mek2424.github.io/vakace/ . Pages běží z `main` (8A). Nasazení = fast-forward merge větve do `main` + push, jen na Mekovo „nasaď“. **Mek potvrdil 11. 12.: PWA na telefonu běží, import dat z APK přes schránku se povedl.** (Session nesmí zakládat repa ani zapínat Pages přes API.)

---

## Kde to začalo
Mek (Čech, testuje na reálném Androidu, není vývojář, chce návody „po bodech pro úplné začátečníky“) chtěl počítadlo dovolené. Zaměstnavatel vede dovolenou v **hodinách**, Mek ji chce vidět ve **dnech**, hodiny jen malé v závorce. Vývoj: jednoduchý tracker → mobilní PWA s IndexedDB → tmavý styl Frutiger Aero / Webcore / XP → APK přes Capacitor 6. APK je postavené a běží na Mekově telefonu. Poslední požadavek: kompletní předávka pro Claude Code.

## Pravidla komunikace a vzhledu
### Komunikace
1. Jen česky, přímo, věcně. Návody pro Meka krok za krokem (Windows, PowerShell).
2. Měnit jen to, co Mek zmínil. Odstraněné věci nevracet (viz níže).
3. Upřímnost před uklidňováním. Když se spletu (stalo se u přepočtu nároku), přiznat to.
4. Při nejednoznačnosti se zeptat, netipovat. Mek před zápisem do kódu rád odpovídá na krátké otázky s variantami.
5. Doporučení k ověření: Mek testuje sám na telefonu a posílá screenshoty; číst je pozorně.

### Vzhled (platí napořád)
- Tmavý večerní Frutiger Aero, skleněné karty, písma Nunito + Comfortaa, CSS proměnné (`--text2 #9ecce0`, `--text3 #5a8faa`, zesvětlené kvůli čitelnosti).
- Velký kruh (230 px, číslo 72 px) se zbývajícími dny; malý čtvereček/chip s nemocenskou.
- **Dny primárně, hodiny malé v závorce.** Desetinná **čárka**, max 2 desetinná místa, koncové nuly pryč (`fmtD`).
- Text popupu na dovolené (doslovně): „Vypni to. Neřeš to. Užívej.“ / „Debílku, seš na 🏝️ Vakaci!“ / „Klepni kamkoliv a zavři tuhle appku 🤙“. Zobrazuje se na dny `taken` včetně dneška.
- Název aplikace obsahuje emoji palmy (Vakace).

### Co Mek výslovně odstranil (NEVRACET)
- Půlden dovolené.
- Nastavení „Upozornit pod X dní“ v UI (pole `si-alert` zůstalo, viz otevřené).
- Právní info box v Nastavení.
- **Celé propojení s kalendářem** (export .ics, Google Calendar, Web Share): „necháme to jednoduchým počítadlem“.

## PWA (větev `pwa`, rozhodnutí 4A: PWA nahradí APK)
| soubor | popis |
|---|---|
| `index.html` | aplikace; oproti `main` jen: odkaz na manifest, ikony, lokální `fonts/fonts.css` místo Google Fonts, registrace `sw.js` na konci skriptu |
| `manifest.webmanifest` | `short_name` Vakace, `start_url`/`scope` `./`, standalone, portrait, barvy #0d2a42 |
| `sw.js` | cache `vakace-v1` (12 souborů); stránka network-first, ostatní cache-first. **Při každé změně zvýšit `VERZE`.** |
| `icons/` | `icon-180/192/512.png` z `ic_launcher` 192 px (512 je zvětšená, mírně měkčí), `maskable-512.png` = foreground na černé |
| `fonts/` | Nunito + Comfortaa (variabilní woff2, subsety latin + latin-ext) |
| `README.md` | návod pro Meka: GitHub Pages, instalace na plochu, přenos dat z APK, aktualizace |
Hosting: GitHub Pages z kořene větve; zdarma jen u veřejného repa. Ověřeno v Chromiu (Playwright): SW aktivní, 12 souborů v cache, písma lokálně, offline načtení i uložení dne do IndexedDB funguje, žádné chyby konzole, žádné externí požadavky. Na telefonu ověřeno Mekem.
Data PWA a APK jsou v telefonu oddělená → přenos přes Export (schránka) → v PWA Nastavení › „📋 Ze schránky“ (otázka 7A: `importFromClipboard()` = okno s `textarea#import-ta`, tlačítko čte `navigator.clipboard.readText()`, jinak ruční vložení; společná `applyImport(text)` i pro soubor). Ověřeno v Chromiu: export → schránka → import v čisté instanci přenese dny i nemoc; neplatný text = „❌ Chyba importu“, okno zůstane. `sw.js` VERZE = `vakace-v2`.

Náhled záložky Hodiny (odpovědi 1A náhled, 2A jen aktuální měsíc): https://claude.ai/artifact/AFYHFwe8nrQaXpe7ZMmaxe — vstupy převod z minula, fond, odpracováno; dovolená z kalendáře (d, h); nemoc ± (d, h); výsledek zeleně/červeně „chybí ti X h“. Čeká na Mekovy komentáře.

## Aplikace — kde co je (popis platí pro `main`; v `pwa` je `src/index.html` → `index.html`)
Jednosouborová aplikace (vanilla JS/CSS, bez buildu) zabalená do Capacitor 6 (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli` ^6.0.0). `appId cz.vakace.app`, `appName Vakace`, `webDir src`, `androidScheme https`, `backgroundColor #0d2a42`.

### Soubory v balíčku
| soubor | popis |
|---|---|
| `src/index.html` | NEJNOVĚJŠÍ aplikace (46 153 B, 873 ř.) = `outputs/vakace.html` |
| `package.json`, `capacitor.config.json`, `README.md` | Capacitor projekt (README je starší, popisuje první postup) |
| `res-icons/` | ikony palmového ostrova: `mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}` (ic_launcher, ic_launcher_round, ic_launcher_foreground), `mipmap-anydpi-v26/ic_launcher*.xml` (adaptivní), `values/ic_launcher_background.xml` (#000000) |
Mek je už zkopíroval do `android\app\src\main\res\` a potvrdil.

### Struktura `src/index.html`
- Tři záložky: Přehled (`sc-overview`), Kalendář (`sc-cal`), Nastavení (`sc-settings`). `#app` je obsahuje; `alerts-wrap` je hned pod hlavičkou, pak banner prošlých, kruh, karty, přenesená dovolená, chip nemocenské, progress. Lišta `.tabs` dole.
- Pole Nastavení: `si-total`, `si-hpd`, `si-year`, `si-carried`, `si-cdead1`, `si-cdead2`, `si-alert`; tlačítko Uložit, export/import/smazat, `s-equiv` (živý přepočet); Uložit i v kalendáři (`saveFromCal`).
- `cfg` default: `{totalHours:160, hoursPerDay:8, year:<aktuální>, carriedHours:0, carriedDeadline1:'', carriedDeadline2:'', alertDaysBefore:30}`.
- Úložiště: IndexedDB `vakace-v2`, store `kv` (keyPath `k`), klíče `entries` (`{"RRRR-MM-DD":"taken"|"planned"}`), `cfg`, `sickDays`.
- Svátky: `easterSunday(y)` (anonymní gregoriánský algoritmus) + pevné dny, `czechHolidays(y)`, `getHolidays(y)` s cache.
- `todayStr()` používá LOKÁLNÍ čas (dřív UTC, bylo to chyba).
- `compute()`: `totalD = totalHours/hoursPerDay`, `carriedD = carriedHours/hoursPerDay`; přenesené hodiny propadnou, až když je POSLEDNÍ nastavený termín před dneškem (`carriedExpired`); záznamy se filtrují podle `cfg.year`.
- `toggleDay(d)`: `taken` když `d <= todayStr()`, jinak `planned`; druhé klepnutí smaže.
- `updateOverview()`: upozornění na termíny fází přenesené dovolené (v rámci `alertDaysBefore`; červené při ≤ 14 dnech, jinak oranžové), upozornění „vše vyčerpáno“.
- `showVacPopup()` staví popup dynamicky (inline styly, z-index 999999, `document.body.appendChild`), zavře se klepnutím. Volá se přes `checkVacationDay()` po `setTimeout(..., 800)` na konci Init.
- `exportData()`: celoobrazovkové okno s `textarea#export-ta` + „Kopírovat do schránky“ + „Zavřít“. `importData()`: FileReader nad JSON `{entries, cfg, sickDays}`.
- Kalendář varuje, když prohlížený rok ≠ `cfg.year` (`cal-year-warn`).

## Co se rozhodlo a nasadilo
- **Capacitor APK**, ne čisté PWA: Mek chtěl „plnohodnotnou aplikaci“. Data žijí ve WebView telefonu — **odinstalace APK data smaže**. APK podepsané jiným debug klíčem (jiný počítač) nejde nainstalovat přes staré → před tím zálohovat JSON.
- **Popup jen dynamicky v JS**: přepínání CSS tříd (`display`/`visibility`/`opacity`) ve WebView nefungovalo (zkoušeno 4×); fungovalo až vytvoření prvku v JS s inline styly. Potvrzeno Mekem („pop up funguje“).
- **Export JSON přes modální okno s textarea a kopírováním do schránky**: `navigator.share`, data-URI a blob download ve WebView nefungují. Po poslední změně na telefonu NEOVĚŘENO.
- **Notifikace přes Web Notification API nefungují** v APK → tlačítko odstraněno, upozornění jsou jen uvnitř aplikace (nahoře pod hlavičkou).
- **`#app` bez `overflow:hidden`**, `.screen` má padding-bottom `calc(var(--tab) + env(safe-area-inset-bottom,0px) + 24px)`.
- **Výchozí stav: dnes NENÍ dovolená** (Mek chtěl, aby v defaultu nebyla).
- Referenční čísla zaměstnavatele (testovací data pro kontrolu): hoursPerDay **7,75**; nárok = 194 h letošní + 77,25 h přenesená = **271,25 h**; zbývá 100,75 h = 271,25 − 170,5 h (22 dní × 7,75). Zaměstnavatel přenesené hodiny k 30. 6. nepropadl, proto fáze 2 = 31. 12. 2026. Aplikace ukazovala 20 vyčerpaných dnů (5 taken + 15 planned) → v kalendáři chyběly pravděpodobně 2 dny dovolené.

## Klíčové dokumenty pro další session
1. `CLAUDE.md` (tento dokument; v projektu `claude/vakace-predani-session.md`).
2. `src/index.html` (v projektu `claude/vakace-index.html`).
3. `res-icons/` — ikony.
4. Vzor formátu předávky: `claude/trener-predani-session.md`, `claude/SKILL-session-handoff.md` v projektu „Aplikace“.

## Běžící stav
- Procesy na pozadí, naplánované úlohy: žádné.
- Rozpracovaná práce: žádná. Kód „Hodiny“ nebyl psán.
- **Dočasné:** prostředí session bylo resetováno, pracovní složka `/home/claude` je prázdná; spolehlivě přežívá jen `/mnt/user-data/outputs/` (`vakace.html`, `vakace-icons-complete.zip`, `vakace-capacitor.zip` = STARÝ index.html, `dovolena.html` a `dovolena-tracker.jsx` = zastaralé rané verze).
- Mekovo prostředí: Windows, PowerShell (kvůli npm skriptům `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`), projekt `C:\Users\tomho\OneDrive\Plocha\vakace-capacitor\vakace-capacitor` (ZIP se rozbalil o úroveň hlouběji), Android projekt v podsložce `android\`. Android Studio; Gradle 8.2.1 nesnese JBR 21 → nastaven JDK 17 (Eclipse Temurin 17.0.18) v Settings > Build Tools > Gradle. Sestavení: Build > Generate App Bundles or APKs > Generate APKs. Aktualizace: nahradit `src/index.html`, `npx cap sync android`, znovu sestavit, nainstalovat APK.
- Neznámé: zda je APK v Mekově telefonu stejné jako `src/index.html`.

## Ověření, že všechno sedí
Spustit nad `src/index.html`:
- Vytáhnout obsah `<script>` do souboru a `node --check` → bez chyby.
- Počet `<div` a `</div>` v `<body>`: 141 / 141.
- Počty značek: `function showVacPopup` = 1; `export-ta` = 2; `exportToGcal`, `requestNotifPermission`, `scheduleNotifCheck`, `halfDaysEnabled` = 0 (správně odstraněno).
- Mrtvé zbytky (jen CSS / nevolané): `notif-btn` 2, `law-card` 2, `cal-gcal-btn` 2, `function spawnBubbles` 1 (odkazuje na neexistující `#vp-bubbles`, nikdy se nevolá).
- `getElementById` bez `id` v HTML: pouze `vac-popup` (vzniká dynamicky) a `vp-bubbles` (mrtvý kód).
- Na telefonu: Přehled ukáže kruh s dny; Kalendář vybere den; na den `taken` vyskočí popup.

## Odložené a otevřené
- **Mekova poznámka „pro příště: lépe vyřešit ukládání dat“.** Dnes data žijí jen v IndexedDB prohlížeče na telefonu (smazání dat webu / odinstalace = ztráta, záloha jen ručním Exportem). Možnosti k probrání: `navigator.storage.persist()` (prohlížeč data nesmaže sám), připomínka zálohy, automatická záloha do cloudu (Google Disk / Firebase, vyžaduje přihlášení). Nejdřív návrh s variantami, nic nestavět bez souhlasu.
- **Sick days nárok (10A) — NASAZENO.** `cfg.sickAllowance` (výchozí 4, pole `si-sick` v Nastavení › Základní nárok, 0 = nesledovat). Chip na Přehledu: „použito / nárok“ + oranžový proužek; při vyčerpání `.sick-chip.over` červeně + „vyčerpáno“ (nad nárok „vyčerpáno · o N víc“). `sw.js` VERZE `vakace-v5`. Ověřeno v Chromiu (2/4, 4/4, 5/4, 0, uložení).
- **Přenesená dovolená přednostně (11A) — NASAZENO, na telefonu neověřeno.** `compute()`: dny `taken` v `cfg.year` do posledního termínu ubírají přenesenou jako první → `carriedLeftH`; s `planned` do termínu → `carriedAtRiskH`; po termínu propadne jen nevyčerpaná část (`carriedLostH`, počítá taken+planned do termínu), nárok se sníží jen o ni (dřív o celé přenesené). Karta: „✓ vyčerpáno“ / „zbývá X d (Y h)“ (+„· naplánováno ✓“) + řádky termínů jen když zbývá / „✕ propadlo“. Upozornění na termín jen při `carriedAtRiskH > 0`, s počtem hodin. Banner prošlé jen při `carriedLostH > 0`. Mek byl upozorněn ověřit u mzdové, že se přenesená opravdu čerpá první, a nesoulad letošního nároku 178,5 h vs. dříve 194 h. `sw.js` VERZE `vakace-v6`. Ověřeno v Chromiu 5 scénářů (Mekův = ✓ vyčerpáno, bez upozornění, zbývá 8 d).
- **Otázka 11 — podklad:** Mekův screenshot: nárok 33 d = 255,75 h (hpd 7,75), z toho přeneseno 77,25 h → letošní 178,5 h (pozor: dřív uváděl 194 h — ověřit), čerpáno 20 d (155 h), plánováno 5 d, zbývá 8 d (62 h), fáze 2 = 31. 12. Aplikace upozorňuje na expiraci, i když 155 h > 77,25 h; neví, co se čerpá dřív. Návrh: počítat přenesenou jako čerpanou přednostně (karta „vyčerpáno ✓“ / „zbývá X h do 31. 12.“, upozornění jen když zbývá).
- **Nemoc v kalendáři (9A) — NASAZENO, ověřeno Mekem.** Mekovi vadila nemoc na dvou místech. Kalendář: klepnutí nic → dovolená (`taken`/`planned`) → `sick` (oranžová `.cd.sick`, legenda „Nemoc“, info text upraven) → nic. Přehled: chip bez ±, číslo = `sick` dny v `cfg.year` + `sickDays` (starý počet bez data); je-li `sickDays` > 0, pod chipem odkaz „z toho N bez data ✕“ → `clearLegacySick()` s potvrzením ho vynuluje. Hodiny: nemoc = `sick` dny v `hours.month`, bez ±; `hours.sick` se už nepoužívá. Funkce `changeSick`, `changeHoursSick` odstraněny. `sw.js` VERZE `vakace-v4`. Ověřeno v Chromiu: prosincový scénář s nemocí 9.–10. 12. v kalendáři = −3 h; přehled sčítá kalendář + staré; vynulování starých funguje; bez chyb.
- **Hodiny — nasazeno, na telefonu ověřeno.** Mek náhled schválil („hodiny jsou ok“). Kód: obrazovka `sc-hours`, 4. tab ⏱️ (tabs padding 2px 10px, aby se 4 vešly), funkce `rollHours/computeHours/updateHours/loadHoursUI/hoursInput/changeHoursSick`; IndexedDB klíč `hours` = `{month:'RRRR-MM', prev, fond, work (texty, čárka i tečka), sick (dny v měsíci, NEZÁVISLÉ na ročním chipu nemoci)}`; dovolená = počet `taken`+`planned` v měsíci × hoursPerDay; `updateHours()` volá `updateOverview()`. Nový měsíc: výsledek minulého → `prev`, fond/odpracováno/nemoc na nulu. Export/Import nese i `hours`; Smazat vše maže i `hours`. Bez vyplněného fondu výsledek „—“. `sw.js` VERZE `vakace-v3`. Ověřeno v Chromiu: prosincový scénář (9 + 112 + 5 d dovolené + 2 d nemoci − 178,25, hpd 7,75) = −3 h „chybí ti 3 h“; reload drží data; změna v kalendáři přepočítá; export→import přenese; přechod měsíce funguje; bez chyb konzole.
- Původní záznam: čtvrtá záložka „Hodiny“ hlídající výkaz zaměstnavatele. Návrh: převod do příštího = převod z minulého + odpracované + omluvené (nemoc × hoursPerDay + dovolená z kalendáře) − fond; zeleně ≥ 0, červeně < 0 s „chybí ti X h“. Psát až po připomínkách k náhledu. Omezení: měsíční čísla by Mek přepisoval ručně a aplikace nezná pravidla zaměstnavatele.
- Kontext k Hodinám (Mek: „šéf nás hrotí, abych měl na konci roku v kolonce Převod do příštího období 0 nebo kladné číslo“). Listopad: fond 162,75, odpracováno 152,00, omluvené 7,75, rozdíl −3,00, převod 12,00 → 9,00 (svátek 17. 11. se nezapočetl). Prosinec: fond 178,25 (23 × 7,75), odpracováno 112,00, omluvené 15,50, převod z minula 9,00. Scénář 9.–10. 12. nemoc + 28.–30. 12. dovolená: součet 166,25, rozdíl −12,00, **převod do příštího = −3,00 h**; kdyby systém započetl svátky 24./25. 12. (15,50 h), vyjde +12,50 h. Předpoklad: nemoc se píše jako 7,75 h jako dovolená. Řešení: 3 h navíc (ne přesčas) nebo zjistit u mzdové, proč svátky nezapočítává.
- **Systémové notifikace** (horní lišta, cca 2× měsíc + připomenutí termínu) nikdy nedoručeny; vyžaduje `@capacitor/local-notifications`. Mek je původně chtěl.
- **Export JSON** na telefonu neověřen; správně přes Capacitor Filesystem + Share.
- ~~Písma z CDN~~ — v `pwa` vyřešeno (lokální `fonts/`).
- **Mrtvý kód k úklidu:** `spawnBubbles`, CSS `.notif-btn`, `.cal-gcal-btn`, `.law-card`.
- **Přechod roku 2027:** žádný automatický přenos; Mek musí ručně změnit rok a zadat přenesené hodiny a termíny.
- Pole `si-alert` (alertDaysBefore) v UI dál existuje, přestože Mek „Upozornit pod X dní“ nechápal; případně ověřit, zda je ještě viditelné.

## Kde pokračovat
Čeká se na Mekovo ověření 11A na telefonu (karta „✓ vyčerpáno“, bez upozornění) a odpověď mzdové (pořadí čerpání, nárok 178,5 vs 194 h). Potom návrh lepšího ukládání dat (poslední číslo otázky = 11).
