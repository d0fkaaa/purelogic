// ============================================================================
// NUSTATYMAI: čia keiti pavadinimą, logotipą ir atsisiuntimo failus.
//
// Nauja programėlės versija:
//   1. įkelk naują failą į GitHub: https://github.com/d0fkaaa/purelogic/releases
//   2. čia pakeisk „from“ (leidimo adresą), „version“, „file“, „mb“ ir „sha“
// ============================================================================
const SITE = {
  studio: 'Pure Logic',   // rodoma viršuje, tekste ir apačioje
  sign: 'Pure Logic',     // užrašas iš lempučių; siaurame ekrane žodžiai rašomi atskirose eilutėse

  // Logotipas 100×100 lauke: viena 19 storio linija, kuri parašo ir P, ir L
  logo: 'M90 85.5H19.5V14.5H53a21.5 21.5 0 0 1 0 43H38',

  // Ar jau galima atsisiųsti programėles?
  // false – vietoj mygtukų rodoma „Netrukus“, true – rodomi atsisiuntimo mygtukai
  downloadsReady: false,

  // Iš kur siunčiami failai
  from: 'https://github.com/d0fkaaa/purelogic/releases/download/v1.0/',

  // note: 'setup' = „Diegimo failas“, 'portable' = „Veikia be diegimo“, kitoks tekstas rodomas toks, koks yra
  // sha: failo SHA-256 kodas (PowerShell: Get-FileHash failas)
  downloads: {
    soundz: { name: 'SoundZ', version: '1.0', files: [
      { system: 'Android', note: 'APK', file: 'SoundZ-1.0.apk', mb: 25, sha: 'c536d1e9a0f6a3889afb1e4666bd668c7aad2c453decf524deaa10cd2f99ec02' },
      { system: 'Windows', note: 'setup', file: 'SoundZ-Setup-1.0.0.exe', mb: 74, sha: 'a09dfa2070a102c83e2810be7116f819461a66384d7b1bb10f7adb7d1aff7e61' },
      { system: 'Windows', note: 'portable', file: 'SoundZ-Portable-1.0.0.exe', mb: 74, sha: 'd2676fa2a6fad349d618e0ba5bb0197fc2c8a42bb0122e9e4ae49f28daff2c0e' },
    ] },
    lumiqo: { name: 'Lumiqo', version: '1.0', files: [
      { system: 'Android', note: 'APK', file: 'Lumiqo-1.0.apk', mb: 23, sha: '7e611cf2e21e603ad2cdf9e22ddcc5a61e286e2c8d3809de883b562dc81af781' },
    ] },
  },
};
