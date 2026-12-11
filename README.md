# 🏝️ Vakace — počítadlo dovolené (PWA)

Webová aplikace, která se dá „nainstalovat“ na plochu telefonu a funguje i bez internetu.
Žádné Android Studio, žádné APK: stačí nahrát soubory na GitHub.

## Co je v repozitáři

| soubor | k čemu je |
|---|---|
| `index.html` | celá aplikace (HTML + CSS + JS v jednom souboru) |
| `manifest.webmanifest` | název, ikona a barvy pro instalaci na plochu |
| `sw.js` | service worker: uloží aplikaci do telefonu, aby šla offline |
| `icons/` | ikony palmového ostrova (192, 512, maskovací 512, Apple 180) |
| `fonts/` | písma Nunito a Comfortaa uložená lokálně (fungují offline) |
| `CLAUDE.md` | předání pro další chat s Claudem |

Větev `main` obsahuje původní verzi pro Capacitor APK (pro případ návratu).

## Zapnutí GitHub Pages (jednou)

1. Na github.com otevři repozitář **vakace**.
2. Nahoře klikni na **Settings**.
3. Vlevo klikni na **Pages**.
4. U **Source** vyber **Deploy from a branch**.
5. U **Branch** vyber větev (`pwa`, později `main`) a složku **/ (root)**, klikni **Save**.
6. Počkej 1–2 minuty, obnov stránku. Nahoře se objeví adresa, např. `https://mek2424.github.io/vakace/`.

GitHub Pages zdarma funguje jen u **veřejného** repozitáře. Soukromý se přepne v
**Settings → General → úplně dole Danger Zone → Change visibility → Make public**.
V repozitáři jsou jen soubory aplikace, tvoje data (dny dovolené) v něm nejsou — ta zůstávají v telefonu.

## Instalace na telefon (Android, Chrome)

1. V Chromu otevři adresu z kroku 6.
2. Vpravo nahoře klepni na **⋮** (tři tečky).
3. Klepni na **Přidat na plochu** → **Instalovat**.
4. Na ploše se objeví ikona palmy **Vakace**. Od teď ji otevírej odtud.

## Přenos dat ze staré APK

Data APK a PWA jsou v telefonu oddělená, samy se nepřenesou.

1. Ve staré APK: **Nastavení → ⬇ Export → 📋 Kopírovat do schránky**.
2. Text ulož jako soubor `vakace.json` (např. pošli si ho e-mailem jako přílohu a stáhni).
3. V PWA: **Nastavení → ⬆ Import** → vyber soubor `vakace.json`.
4. Zkontroluj čísla na Přehledu. Teprve pak starou APK odinstaluj.

## Aktualizace aplikace

1. Nahraj změněné soubory na GitHub (do větve, ze které běží Pages).
2. V `sw.js` zvyš číslo v řádku `const VERZE = 'vakace-v1';` (např. na `vakace-v2`).
3. Na telefonu aplikaci zavři a otevři (při připojení k internetu). Napoprvé se může ukázat ještě stará verze, po dalším otevření nová.

**Pozor:** Nemaž v Chromu „data webu“ pro tuto adresu — smazala by se i dovolená. Zálohuj přes Export.
