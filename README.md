# 🏝️ Vakace — jak zbuildovat APK (pro hlupáky)

## Co budeš potřebovat (jednou instalace, pak už ne)

1. **Node.js** — stáhni z https://nodejs.org (verze LTS, zelené tlačítko)
2. **Android Studio** — stáhni z https://developer.android.com/studio
   - Při instalaci zaškrtni vše co nabízí
   - Po spuštění klikni na "More Actions" → "SDK Manager" → zaškrtni "Android 14 (API 34)" → Apply
3. **Java JDK** — Android Studio ho nainstaluje automaticky, pokud ne:
   https://adoptium.net (verze 17, LTS)

---

## Postup — krok po kroku

### 1. Otevři terminál (příkazový řádek)
- Windows: stiskni `Win + R`, napiš `cmd`, Enter
- Mac: `Cmd + Mezerník`, napiš `Terminal`, Enter

### 2. Přejdi do složky projektu
Rozbal stažený ZIP a v terminálu napiš:
```
cd cesta/k/vakace-capacitor
```
Například:
```
cd C:\Users\TvéJméno\Downloads\vakace-capacitor
```

### 3. Nainstaluj závislosti (jednou)
```
npm install
```
Počkej, stáhne se ~50 MB. Uvidíš spoustu textu — to je normální.

### 4. Přidej Android platformu (jednou)
```
npx cap add android
```

### 5. Zkopíruj app do Android projektu
```
npx cap sync android
```
Toto opakuj VŽDY, když změníš `src/index.html`.

### 6. Otevři Android Studio
```
npx cap open android
```
Otevře se Android Studio s projektem.

### 7. Zbuilduj APK v Android Studiu
- Nahoře v menu klikni: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
- Počkej (první build trvá 3–5 minut, stahuje se Gradle)
- Zobrazí se: "APK(s) generated successfully" s odkazem **"locate"**
- Klikni na **"locate"** — otevře se složka s APK souborem

### 8. Přenes APK na telefon
- Připoj telefon USB kabelem
- Zkopíruj APK soubor do telefonu (nebo pošli přes Telegram/Email sám sobě)
- V telefonu otevři správce souborů, najdi APK, klepni na něj
- Android se zeptá "Chceš nainstalovat z neznámého zdroje?" → Povolit → Nainstalovat

---

## Aktualizace appky (když chceš změnit obsah)

1. Uprav soubor `src/index.html`
2. V terminálu: `npx cap sync android`
3. V Android Studiu: **Build → Build APK(s)**
4. Přenes nové APK na telefon

---

## Podepsání APK (volitelné, pro Google Play)

Pro instalaci jen pro sebe podepisování nepotřebuješ.
Pokud bys chtěl dát appku na Google Play, napiš — je to další krok navíc.

---

## Časté problémy

**"npm: command not found"**
→ Node.js není nainstalovaný nebo ho musíš restartovat terminál po instalaci.

**"JAVA_HOME is not set"**
→ Android Studio → Settings → Build Tools → Gradle → Gradle JDK → vybrat verzi

**Build se zasekl na "Downloading Gradle"**
→ Počkej, stahuje se ~100 MB. Jen jednou.

**"SDK location not found"**
→ V Android Studio: File → Project Structure → SDK Location → nastav cestu k Android SDK
