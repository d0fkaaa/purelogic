// ============================================================================
// KALBOS. Angliški tekstai yra index.html, kitos kalbos – aplanke js/lang.
// Kiekvienas failas užkraunamas tik tada, kai lankytojas pasirenka tą kalbą.
// {studio} pakeičiamas studijos pavadinimu iš config.js.
// ============================================================================
const LANGUAGES = {
  en: 'English', lt: 'Lietuvių', lv: 'Latviešu', et: 'Eesti', pl: 'Polski', de: 'Deutsch', fr: 'Français', es: 'Español', pt: 'Português', it: 'Italiano', nl: 'Nederlands',
  sv: 'Svenska', no: 'Norsk', fi: 'Suomi', cs: 'Čeština', uk: 'Українська', ru: 'Русский', tr: 'Türkçe', ar: 'العربية', ja: '日本語', ko: '한국어', zh: '简体中文',
};
// Pasiūlymas pirmą kartą atėjusiam: puslapis jo kalba
const READ = {
  lt: 'Rodyti lietuviškai', lv: 'Rādīt latviski', et: 'Näita eesti keeles', pl: 'Pokaż po polsku', de: 'Auf Deutsch anzeigen', fr: 'Afficher en français', es: 'Ver en español', pt: 'Ver em português', it: 'Mostra in italiano', nl: 'In het Nederlands',
  sv: 'Visa på svenska', no: 'Vis på norsk', fi: 'Näytä suomeksi', cs: 'Zobrazit česky', uk: 'Показати українською', ru: 'Показать на русском', tr: 'Türkçe göster', ar: 'العرض بالعربية', ja: '日本語で表示', ko: '한국어로 보기', zh: '用中文显示',
};
const TEXTS = {};
const LANGUAGE = (code, texts) => { TEXTS[code] = texts; };       // kviečia patys kalbų failai

const loadLanguage = (code) => new Promise((done) => {
  if (code === 'en' || TEXTS[code]) { done(); return; }
  const s = document.createElement('script');
  s.src = `js/lang/${code}.js`; s.onload = done; s.onerror = done;
  document.head.append(s);
});
