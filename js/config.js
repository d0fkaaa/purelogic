// ============================================================================
// NUSTATYMAI: čia keiti pavadinimą, logotipą ir atsisiuntimo failus.
//
// Nauja programėlės versija:
//   1. įkelk naują failą į GitHub: https://github.com/d0fkaaa/purelogic/releases
//   2. čia pakeisk „from“ (leidimo adresą), „version“, „file“, „mb“ ir „sha“
// ============================================================================
const MAC = 'https://github.com/d0fkaaa/purelogic/releases/download/v1.1/';   // Mac failai lieka 1.1 leidime
const SITE = {
  studio: 'Pure Logic',   // rodoma viršuje, tekste ir apačioje
  sign: 'Pure Logic',     // užrašas iš lempučių; siaurame ekrane žodžiai rašomi atskirose eilutėse

  // Logotipas 100×100 lauke: viena 19 storio linija, kuri parašo ir P, ir L
  logo: 'M90 85.5H19.5V14.5H53a21.5 21.5 0 0 1 0 43H38',

  // Ar jau galima atsisiųsti programėles?
  // false – vietoj mygtukų rodoma „Netrukus“, true – rodomi atsisiuntimo mygtukai
  downloadsReady: true,

  // Iš kur siunčiami failai. Failas gali turėti ir savo „from“ (Mac versija kol kas senesnė)
  from: 'https://github.com/d0fkaaa/purelogic/releases/download/v1.4/',

  // note: 'setup' = „Diegimo failas“, 'portable' = „Veikia be diegimo“, kitoks tekstas rodomas toks, koks yra
  // sha: failo SHA-256 kodas (PowerShell: Get-FileHash failas)
  downloads: {
    soundz: { name: 'SoundZ', version: '1.4', files: [
      { system: 'Android', note: 'APK', file: 'SoundZ-1.4.apk', mb: 24, sha: '2afecaeb51a8def5b585af66b51f69275bb32267314c4b8cd36c8b07ff901842' },
      { system: 'Windows', note: 'setup', file: 'SoundZ-Setup-1.4.exe', mb: 84, sha: '4e3b116b7a95fd3fa2ce3248e89d5f6b393ece8b3a90385c90ff316c0c6d78c5' },
      { system: 'Windows', note: 'portable', file: 'SoundZ-Portable-1.4.exe', mb: 74, sha: 'ac3b66008ab8c98ce9c67016e57c9eb8dc0671f1f157230b56ffa5caab5ba545' },
      { system: 'Mac', note: 'Apple M1+, v1.1', from: MAC, file: 'SoundZ-Mac-Apple-1.1.dmg', mb: 101, sha: 'bece80f576314d29ddd07c07bb61e9a4ce63d903a473f753066fc48b0a2b20c0' },
      { system: 'Mac', note: 'Intel, v1.1', from: MAC, file: 'SoundZ-Mac-Intel-1.1.dmg', mb: 107, sha: '4f1ca435a99d52afcf76c0fc58c5d687736489b5893ed7f1b24b586b7fd21c44' },
    ] },
    lumiqo: { name: 'Lumiqo', version: '1.4', files: [
      { system: 'Android', note: 'APK', file: 'Lumiqo-1.4.apk', mb: 23, sha: '20841e56fa3bb56b686915269f6dd05400b381fe1ed639c8c870175a047cb6db' },
      { system: 'Windows', note: 'setup', file: 'Lumiqo-Setup-1.4.exe', mb: 71, sha: 'fbfc26650ddc880549216d574d780d76d5ed59bbf848ddfc0e156a77592c39f8' },
      { system: 'Windows', note: 'portable', file: 'Lumiqo-Portable-1.4.exe', mb: 71, sha: 'f4e204b79c137a80a1a51d5a920b6c98802e0e53467c0b225da2901f655befb5' },
    ] },
  },
};
