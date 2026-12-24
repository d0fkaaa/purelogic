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
  downloadsReady: true,

  // Iš kur siunčiami failai
  from: 'https://github.com/d0fkaaa/purelogic/releases/download/v1.1/',

  // note: 'setup' = „Diegimo failas“, 'portable' = „Veikia be diegimo“, kitoks tekstas rodomas toks, koks yra
  // sha: failo SHA-256 kodas (PowerShell: Get-FileHash failas)
  downloads: {
    soundz: { name: 'SoundZ', version: '1.1', files: [
      { system: 'Android', note: 'APK', file: 'SoundZ-1.1.apk', mb: 24, sha: 'c46982a1b292a894e3042d1f7f5bcded85833e802d8419359d2c36afe586d6b5' },
      { system: 'Windows', note: 'setup', file: 'SoundZ-Setup-1.1.exe', mb: 74, sha: '01e1e2b663ba4b10160b8a7073fddb3b4e763cd11fe8040b5f6d21ee59ed17a8' },
      { system: 'Windows', note: 'portable', file: 'SoundZ-Portable-1.1.exe', mb: 74, sha: '2f3d30722701fc8fd4d08d65f771d70a95d5970a261f44fc94c952380578c994' },
    ] },
    lumiqo: { name: 'Lumiqo', version: '1.1', files: [
      { system: 'Android', note: 'APK', file: 'Lumiqo-1.1.apk', mb: 22, sha: 'e3ae9074c78f221e3a09ed7f9c5d5170de1852d7b12d0bdfdadd4e409bb31b35' },
    ] },
  },
};
