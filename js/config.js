// ============================================================================
// NUSTATYMAI: čia keiti pavadinimą, logotipą ir atsisiuntimo failus.
//
// Nauja programėlės versija:
//   1. įkelk naują failą į GitHub: https://github.com/d0fkaaa/purelogic/releases
//   2. čia pakeisk „from“ (leidimo adresą), „version“, „file“, „mb“ ir „sha“
// ============================================================================
const MAC = 'https://github.com/d0fkaaa/purelogic/releases/download/v1.1/';   // Mac failai lieka 1.1 leidime
const V15 = 'https://github.com/d0fkaaa/purelogic/releases/download/v1.5/';   // „SoundZ“ 1.5
const V16 = 'https://github.com/d0fkaaa/purelogic/releases/download/v1.6/';   // „Lumiqo“ 1.6 „Windows“ kompiuteriams; „Android“ lieka 1.4 leidime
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
    soundz: { name: 'SoundZ', version: '1.5', files: [
      { system: 'Android', note: 'APK', from: V15, file: 'SoundZ-1.5.apk', mb: 24, sha: '8ef559d39820d6e318b8192226a81b144b8d70c9a7d7d47c1f62e192da2c84a5' },
      { system: 'Windows', note: 'setup', from: V15, file: 'SoundZ-Setup-1.5.exe', mb: 74, sha: 'bf57dba77b1b711a89f2629f80af1845da868815914748c6f6c53d0e1ac7ef42' },
      { system: 'Windows', note: 'portable', from: V15, file: 'SoundZ-Portable-1.5.exe', mb: 74, sha: '3a0a21c9fc445456d254c15f10c9e08529b5d5c28a01bf124ae54f19e50e900c' },
      { system: 'Mac', note: 'Apple M1+, v1.1', from: MAC, file: 'SoundZ-Mac-Apple-1.1.dmg', mb: 101, sha: 'bece80f576314d29ddd07c07bb61e9a4ce63d903a473f753066fc48b0a2b20c0' },
      { system: 'Mac', note: 'Intel, v1.1', from: MAC, file: 'SoundZ-Mac-Intel-1.1.dmg', mb: 107, sha: '4f1ca435a99d52afcf76c0fc58c5d687736489b5893ed7f1b24b586b7fd21c44' },
    ] },
    lumiqo: { name: 'Lumiqo', version: '1.6', files: [
      { system: 'Android', note: 'APK, v1.4', file: 'Lumiqo-1.4.apk', mb: 23, sha: '20841e56fa3bb56b686915269f6dd05400b381fe1ed639c8c870175a047cb6db' },
      { system: 'Windows', note: 'setup', from: V16, file: 'Lumiqo-Setup-1.6.exe', mb: 71, sha: '0a0bcdbee15adcdec6061aba1fd5c18900519f69737f2d570a81def2075966cf' },
      { system: 'Windows', note: 'portable', from: V16, file: 'Lumiqo-Portable-1.6.exe', mb: 71, sha: '79f344e35e68521cd3efce6c4297792c798b4f9db6d12a877fa21dded0fa4b70' },
    ] },
  },
};
