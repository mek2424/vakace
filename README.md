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
2. Otevři PWA: **Nastavení → 📋 Ze schránky → 📋 Vložit ze schránky → ⬆ Importovat**.
   Když tlačítko Vložit nefunguje, podrž prst v poli a dej **Vložit**.
3. Zkontroluj čísla na Přehledu. Teprve pak starou APK odinstaluj.

## Aktualizace aplikace

1. Nahraj změněné soubory na GitHub (do větve, ze které běží Pages).
2. V `sw.js` zvyš číslo v řádku `const VERZE = 'vakace-v1';` (např. na `vakace-v2`).
3. Na telefonu aplikaci zavři a otevři (při připojení k internetu). Napoprvé se může ukázat ještě stará verze, po dalším otevření nová.

**Pozor:** Nemaž v Chromu „data webu“ pro tuto adresu — smazala by se i dovolená. Appka požádá Chrome, aby data sám nemazal, ale ruční smazání to nezastaví.

## Cloud (Google)
1. **Nastavení → ☁️ Přihlásit Googlem** → vyber svůj účet. Přihlášení vydrží.
2. Každá změna se sama uloží do cloudu (Firebase projekt `vakace`). Karta **☁️ Záloha** na Přehledu: zeleně „v cloudu“, oranžově „čeká na internet“ (odešle se, až bude signál).
3. Nový telefon: nainstaluj appku, přihlas se stejným účtem → data se stáhnou.
4. Když se při prvním přihlášení liší data v telefonu a v cloudu, appka se zeptá, která ponechat.

## Záloha
1. **Přehled → karta 💾 Záloha** (nebo **Nastavení → 💾 Uložit zálohu**) → stáhne se soubor `vakace-zaloha-RRRR-MM-DD.txt` do složky **Stažené**.
2. Karta ukazuje, kdy byla poslední záloha. **Oranžově** = máš neuložené změny a záloha je starší než 7 dní (nebo žádná). ✅ = vše zálohované.
3. Soubor si občas nahraj na Google Disk nebo pošli e-mailem — ve Stažených zmizí se ztrátou telefonu.
4. Obnova: **Nastavení → ⬆ Import** → vyber soubor `.txt` (nebo starší `.json`).
