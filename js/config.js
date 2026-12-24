// ============================================================================
// NUSTATYMAI: čia keiti pavadinimą ir atsisiuntimo failus.
//
// Nauja programėlės versija:
//   1. įkelk naują failą į aplanką „downloads“
//   2. čia pakeisk „file“ (failo pavadinimą) ir „mb“ (dydį megabaitais)
// ============================================================================
const SITE = {
  studio: 'Pure Logic',   // rodoma viršuje, tekste ir apačioje
  sign: 'Pure Logic',     // užrašas iš lempučių; siaurame ekrane žodžiai rašomi atskirose eilutėse

  // Ar jau galima atsisiųsti programėles?
  // false – vietoj mygtukų rodoma „Netrukus“, o skyrius „Kaip įdiegti“ paslepiamas
  // true  – rodomi atsisiuntimo mygtukai (failai turi būti aplanke „downloads“)
  downloadsReady: false,

  // note: 'setup' = „Diegimo failas“, 'portable' = „Veikia be diegimo“, kitoks tekstas rodomas toks, koks yra
  downloads: {
    soundz: [
      { system: 'Android', note: 'APK', file: 'SoundZ-1.0.apk', mb: 25 },
      { system: 'Windows', note: 'setup', file: 'SoundZ-Setup-1.0.0.exe', mb: 74 },
      { system: 'Windows', note: 'portable', file: 'SoundZ-Portable-1.0.0.exe', mb: 74 },
    ],
    lumiqo: [
      { system: 'Android', note: 'APK', file: 'Lumiqo-1.0.apk', mb: 23 },
    ],
  },
};
