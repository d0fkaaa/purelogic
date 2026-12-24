// ============================================================================
// KALBOS. Angliški tekstai yra index.html, čia – visos kitos kalbos.
// Kiekviena eilutė atitinka TEXT_KEYS eilės tvarka, todėl eilučių netrink ir nekeisk vietomis.
// {studio} pakeičiamas studijos pavadinimu iš config.js.
// ============================================================================
const TEXT_KEYS = [
  'title', 'intro', 'install', 'download', 'language', 'hint',
  'fxAurora', 'fxCandy', 'fxFire', 'fxRainbow',
  'sP', 'sF1t', 'sF1d', 'sF2t', 'sF2d', 'sF3t', 'sF3d', 'sF4t', 'sF4d', 'sLang', 'sample', 'setup', 'portable',
  'lP', 'lF1t', 'lF1d', 'lF2t', 'lF2d', 'lF3t', 'lF3d', 'lF4t', 'lF4d', 'lPriv', 'lLang',
  'a1', 'a2', 'a3', 'w1', 'w2', 'w3', 'reqA', 'reqW', 'legal', 'soon',
  // paslaptys
  'secrets', 'found', 'typeHere', 'allFound', 'sound', 'close', 'fxGold', 'puzzle',
  'hBulb', 'hSay', 'hCord', 'hNova', 'hBlackout', 'hShake', 'hSleep', 'hAway', 'hSnake', 'hTwinkle', 'hLogic', 'hDisco', 'hGravity', 'hClock', 'hNight', 'hLost',
];

const LANGUAGES = {
  en: { name: 'English', text: '' },

  lt: { name: 'Lietuvių', text: `
Programėlės garsui ir šviesai
{studio} kuria muzikos grotuvą SoundZ ir šviesų valdymo programėlę Lumiqo.
Kaip įdiegti
Atsisiųsti
Kalba
Paspausk lemputes ir paleisk bangą.
Pašvaistė
Saldainių lazdelė
Ugnis
Vaivorykštė
Muzikos grotuvas Android ir Windows įrenginiams. Atsinešk savo grojaraščius ir pakeisk visą išvaizdą.
Atsinešk grojaraščius
Importuok juos iš Spotify, YouTube, SoundCloud, Deezer arba failo.
Tavo tema
Keisk spalvas, šriftus ir efektus, o savo tema dalinkis kaip kodu.
Dainos susilieja
Kita daina pradeda groti, kol ankstesnė dar baigia nutilti.
Miego laikmatis
Muzika pati sustoja po tavo pasirinkto laiko.
Programėlė kol kas tik lietuvių kalba.
Dainos ir viršeliai paveikslėlyje yra išgalvoti pavyzdžiai.
Diegimo failas
Veikia be diegimo
Valdyk namų šviesas Android telefonu: Lumiqo ir Twinkly lemputes bei daugelį LED juostų.
Skenavimas kamera
Telefonas suranda kiekvienos lemputės vietą, todėl efektai juda teisingai.
Šviesos pagal muziką
Telefonas klausosi kambaryje grojančios muzikos. Garsas neįrašomas.
Tavo efektai
Išsirink raštą ir spalvas arba nuspalvink lemputes pirštu.
Visos šviesos kartu
Eglutė, langas ir lentyna gali rodyti vieną efektą.
Jokių reklamų, sekimo ir jokio Lumiqo serverio.
Programėlė veikia lietuvių ir anglų kalbomis.
Atsisiųsk APK failą į telefoną ir jį atidaryk.
Jei Android paklaus, leisk naršyklei diegti programėles.
Paspausk „Įdiegti“.
Atsisiųsk diegimo failą ir jį atidaryk.
Windows gali parodyti įspėjimą, nes programėlė dar nepasirašyta. Jei failą atsisiuntei iš šio puslapio, spausk „Daugiau informacijos“, tada „Vis tiek vykdyti“.
Pasirink aplanką ir užbaik diegimą.
Reikia Android 7.0 arba naujesnės versijos.
Reikia 64 bitų Windows 10 arba naujesnės versijos.
SoundZ ir Lumiqo yra nepriklausomos programėlės. Jų nesukūrė Spotify, YouTube, SoundCloud, Deezer ar Twinkly ir jos su šiomis įmonėmis nesusijusios.
Netrukus
Paslaptys
Paslaptis rasta
Rašyk čia
Radai viską. Auksinės lemputės tavo.
Garsas
Uždaryti
Auksas
Kiekviena lemputė perjungia ir šalia esančias. Įjunk visas.
Viena lemputė atsilaisvinusi.
Parašyk bet kokį žodį.
Kažkas kabo iš viršaus.
Laikyk paspaudęs lemputes ir nepaleisk.
Penkis kartus paspausk logotipą.
Nukratyk lemputes nuo sienos.
Vieną minutę nieko nedaryk.
Nueik į kitą kortelę ir sugrįžk.
Senas slaptas kodas: ↑↑↓↓←→←→BA. Arba parašyk „snake“.
Skaičių klavišai yra natos. Pagrok 1155665.
Viena maža lemputė puslapio apačioje kalba Morzės abėcėle.
Parašyk, kaip vadinosi aštuntojo dešimtmečio šokių vakarėliai.
Parašyk, ką Niutonas atrado po obelimi.
Paspausk metus.
Užsuk po vidurnakčio.
Atidaryk puslapį, kurio nėra.` },

  lv: { name: 'Latviešu', text: `
Lietotnes skaņai un gaismai
{studio} veido mūzikas atskaņotāju SoundZ un gaismu vadības lietotni Lumiqo.
Kā instalēt
Lejupielādēt
Valoda
Piespied lampiņas un palaid vilni.
Ziemeļblāzma
Konfekšu spieķītis
Uguns
Varavīksne
Mūzikas atskaņotājs Android un Windows ierīcēm. Paņem līdzi savus atskaņošanas sarakstus un maini visu izskatu.
Paņem līdzi sarakstus
Importē tos no Spotify, YouTube, SoundCloud, Deezer vai faila.
Tava tēma
Maini krāsas, fontus un efektus, tad dalies ar savu tēmu kā kodu.
Dziesmas saplūst
Nākamā dziesma sākas, kamēr iepriekšējā vēl klusē nost.
Miega taimeris
Mūzika pati apstājas pēc tevis izvēlētā laika.
Lietotne pagaidām ir tikai lietuviešu valodā.
Dziesmas un vāciņi attēlā ir izdomāti piemēri.
Instalētājs
Darbojas bez instalēšanas
Vadi mājas gaismas ar Android tālruni: Lumiqo un Twinkly lampiņas un daudzas LED lentes.
Skenēšana ar kameru
Tālrunis atrod katras lampiņas vietu, tāpēc efekti kustas pareizi.
Gaismas seko mūzikai
Tālrunis klausās mūziku istabā. Skaņa netiek ierakstīta.
Tavi efekti
Izvēlies rakstu un krāsas vai izkrāso lampiņas ar pirkstu.
Visas gaismas kopā
Eglīte, logs un plaukts var rādīt vienu efektu.
Bez reklāmām, bez izsekošanas un bez Lumiqo servera.
Lietotne ir angļu un lietuviešu valodā.
Lejupielādē APK failu tālrunī un atver to.
Ja Android jautā, atļauj pārlūkam instalēt lietotnes.
Nospied “Instalēt”.
Lejupielādē instalētāju un atver to.
Windows var brīdināt, jo lietotne vēl nav parakstīta. Ja fails ir no šīs lapas, nospied “Papildinformācija”, tad “Tik un tā palaist”.
Izvēlies mapi un pabeidz instalēšanu.
Nepieciešama Android 7.0 vai jaunāka versija.
Nepieciešama 64 bitu Windows 10 vai jaunāka versija.
SoundZ un Lumiqo ir neatkarīgas lietotnes. Tās nav veidojuši Spotify, YouTube, SoundCloud, Deezer vai Twinkly, un tās nav ar tiem saistītas.
Drīzumā
Noslēpumi
Noslēpums atrasts
Raksti šeit
Viss atrasts. Zelta lampiņas ir tavas.
Skaņa
Aizvērt
Zelts
Katra lampiņa pārslēdz arī blakus esošās. Ieslēdz visas.
Viena lampiņa ir vaļīga.
Uzraksti jebkuru vārdu.
Kaut kas karājas no augšas.
Turi lampiņas nospiestas un nelaid vaļā.
Piespied logotipu piecas reizes.
Nokrati lampiņas no sienas.
Vienu minūti nedari neko.
Aizej uz citu cilni un atgriezies.
Vecs slepenais kods: ↑↑↓↓←→←→BA. Vai uzraksti “snake”.
Ciparu taustiņi ir notis. Nospēlē 1155665.
Viena maza lampiņa lapas apakšā runā Morzes ābecē.
Uzraksti, kā sauca septiņdesmito gadu deju ballītes.
Uzraksti, ko Ņūtons atklāja zem ābeles.
Piespied gadu.
Ienāc pēc pusnakts.
Atver lapu, kuras nav.` },

  et: { name: 'Eesti', text: `
Rakendused heli ja valguse jaoks
{studio} teeb muusikamängijat SoundZ ja valguste juhtimise rakendust Lumiqo.
Kuidas paigaldada
Laadi alla
Keel
Vajuta tulukesi ja saada laine teele.
Virmalised
Kommikepp
Tuli
Vikerkaar
Muusikamängija Androidile ja Windowsile. Võta oma esitusloendid kaasa ja muuda kogu välimust.
Võta loendid kaasa
Impordi need Spotifyst, YouTube’ist, SoundCloudist, Deezerist või failist.
Sinu oma teema
Muuda värve, fonte ja efekte ning jaga oma teemat koodina.
Laulud sulanduvad
Järgmine laul algab siis, kui eelmine alles vaibub.
Unetaimer
Muusika peatub ise sinu valitud aja pärast.
Rakendus on praegu ainult leedu keeles.
Pildil olevad laulud ja kaaned on väljamõeldud näidised.
Paigaldusfail
Töötab paigaldamata
Juhi kodu valgusteid Androidi telefoniga: Lumiqo ja Twinkly tulesid ning paljusid LED-ribasid.
Skaneeri kaameraga
Telefon leiab iga tulukese asukoha, nii et efektid liiguvad õigesti.
Valgus järgib muusikat
Telefon kuulab toas mängivat muusikat. Heli ei salvestata.
Sinu oma efektid
Vali muster ja värvid või värvi tulukesi sõrmega.
Kõik tuled koos
Kuusk, aken ja riiul võivad näidata sama efekti.
Ei mingeid reklaame, jälgimist ega Lumiqo serverit.
Rakendus on inglise ja leedu keeles.
Laadi APK-fail telefoni ja ava see.
Kui Android küsib, luba brauseril rakendusi paigaldada.
Vajuta „Installi“.
Laadi paigaldusfail alla ja ava see.
Windows võib hoiatada, sest rakendus pole veel allkirjastatud. Kui fail pärineb sellelt lehelt, vajuta „Lisateave“ ja siis „Käivita ikkagi“.
Vali kaust ja lõpeta paigaldamine.
Vajab Android 7.0 või uuemat.
Vajab 64-bitist Windows 10 või uuemat.
SoundZ ja Lumiqo on sõltumatud rakendused. Neid ei ole teinud Spotify, YouTube, SoundCloud, Deezer ega Twinkly ning need pole nendega seotud.
Varsti
Saladused
Saladus leitud
Kirjuta siia
Kõik leitud. Kuldsed tuled on sinu.
Heli
Sulge
Kuld
Iga tuli lülitab ka kõrvalolevaid. Pane kõik põlema.
Üks tuluke on lahti.
Kirjuta ükskõik mis sõna.
Midagi ripub ülevalt.
Hoia tulukesi all ja ära lase lahti.
Vajuta logole viis korda.
Raputa tulukesed seinalt maha.
Ära tee minut aega midagi.
Mine teisele vahelehele ja tule tagasi.
Vana salakood: ↑↑↓↓←→←→BA. Või kirjuta „snake“.
Numbriklahvid on noodid. Mängi 1155665.
Üks väike tuluke lehe allosas räägib morsekoodis.
Kirjuta, kuidas nimetati seitsmekümnendate tantsupidu.
Kirjuta, mille Newton õunapuu all avastas.
Vajuta aastaarvule.
Tule pärast südaööd.
Ava leht, mida pole olemas.` },

  pl: { name: 'Polski', text: `
Aplikacje do dźwięku i światła
{studio} tworzy odtwarzacz muzyki SoundZ i aplikację do sterowania światłami Lumiqo.
Jak zainstalować
Pobierz
Język
Naciśnij lampki i wyślij falę.
Zorza
Laska cukrowa
Ogień
Tęcza
Odtwarzacz muzyki na Androida i Windows. Przenieś swoje playlisty i zmień cały wygląd.
Przenieś playlisty
Zaimportuj je ze Spotify, YouTube, SoundCloud, Deezera lub z pliku.
Twój motyw
Zmieniaj kolory, czcionki i efekty, a potem udostępnij motyw jako kod.
Utwory się przenikają
Następny utwór zaczyna się, gdy poprzedni jeszcze cichnie.
Wyłącznik czasowy
Muzyka sama się zatrzyma po wybranym czasie.
Aplikacja jest na razie tylko po litewsku.
Utwory i okładki na obrazku to zmyślone przykłady.
Instalator
Działa bez instalacji
Steruj światłami w domu telefonem z Androidem: lampkami Lumiqo i Twinkly oraz wieloma taśmami LED.
Skanowanie aparatem
Telefon znajduje miejsce każdej lampki, więc efekty poruszają się prawidłowo.
Światła w rytm muzyki
Telefon słucha muzyki w pokoju. Dźwięk nie jest nagrywany.
Twoje efekty
Wybierz wzór i kolory albo pomaluj lampki palcem.
Wszystkie światła razem
Choinka, okno i półka mogą pokazywać jeden efekt.
Bez reklam, bez śledzenia i bez serwera Lumiqo.
Aplikacja jest po angielsku i litewsku.
Pobierz plik APK na telefon i otwórz go.
Jeśli Android zapyta, pozwól przeglądarce instalować aplikacje.
Naciśnij „Zainstaluj”.
Pobierz instalator i otwórz go.
Windows może wyświetlić ostrzeżenie, bo aplikacja nie jest jeszcze podpisana. Jeśli plik pochodzi z tej strony, naciśnij „Więcej informacji”, a potem „Uruchom mimo to”.
Wybierz folder i dokończ instalację.
Wymaga Androida 7.0 lub nowszego.
Wymaga 64-bitowego systemu Windows 10 lub nowszego.
SoundZ i Lumiqo to niezależne aplikacje. Nie stworzyły ich firmy Spotify, YouTube, SoundCloud, Deezer ani Twinkly i nie są one z nimi powiązane.
Wkrótce
Sekrety
Znaleziono sekret
Pisz tutaj
Wszystko znalezione. Złote światła są twoje.
Dźwięk
Zamknij
Złoto
Każda lampka przełącza też sąsiednie. Zapal wszystkie.
Jedna lampka jest poluzowana.
Napisz dowolne słowo.
Coś zwisa z góry.
Przytrzymaj lampki i nie puszczaj.
Naciśnij logo pięć razy.
Strząśnij lampki ze ściany.
Przez minutę nic nie rób.
Przejdź na inną kartę i wróć.
Stary tajny kod: ↑↑↓↓←→←→BA. Albo napisz „snake”.
Klawisze z cyframi to nuty. Zagraj 1155665.
Jedna mała lampka na dole strony mówi alfabetem Morse’a.
Napisz, jak nazywały się imprezy taneczne z lat siedemdziesiątych.
Napisz, co Newton odkrył pod jabłonią.
Naciśnij rok.
Zajrzyj po północy.
Otwórz stronę, która nie istnieje.` },

  de: { name: 'Deutsch', text: `
Apps für Klang und Licht
{studio} entwickelt den Musikplayer SoundZ und die Lichtsteuerungs-App Lumiqo.
So wird installiert
Herunterladen
Sprache
Drück auf die Lichter und schick eine Welle los.
Polarlicht
Zuckerstange
Feuer
Regenbogen
Ein Musikplayer für Android und Windows. Nimm deine Playlists mit und ändere das ganze Aussehen.
Playlists mitnehmen
Importiere sie aus Spotify, YouTube, SoundCloud, Deezer oder einer Datei.
Dein eigenes Design
Ändere Farben, Schriften und Effekte und teile dein Design als Code.
Songs gehen ineinander über
Der nächste Song setzt ein, während der letzte ausklingt.
Schlaf-Timer
Die Musik stoppt von selbst nach der gewählten Zeit.
Die App gibt es vorerst nur auf Litauisch.
Songs und Cover im Bild sind erfundene Beispiele.
Installationsdatei
Läuft ohne Installation
Steuert die Lichter zu Hause vom Android-Handy aus: Lichter von Lumiqo und Twinkly und viele LED-Streifen.
Scannen mit der Kamera
Das Handy findet die Position jedes Lämpchens, damit Effekte richtig laufen.
Licht folgt der Musik
Das Handy hört die Musik im Raum. Der Ton wird nicht aufgenommen.
Deine eigenen Effekte
Wähle Muster und Farben oder male die Lichter mit dem Finger an.
Alle Lichter zusammen
Baum, Fenster und Regal können denselben Effekt zeigen.
Keine Werbung, kein Tracking und kein Lumiqo-Server.
Die App gibt es auf Englisch und Litauisch.
Lade die APK-Datei auf dein Handy und öffne sie.
Falls Android fragt, erlaube deinem Browser, Apps zu installieren.
Tippe auf „Installieren“.
Lade die Installationsdatei herunter und öffne sie.
Windows warnt eventuell, weil die App noch nicht signiert ist. Wenn die Datei von dieser Seite stammt, klick auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.
Wähle einen Ordner und schließe die Installation ab.
Benötigt Android 7.0 oder neuer.
Benötigt Windows 10 (64 Bit) oder neuer.
SoundZ und Lumiqo sind unabhängige Apps. Sie stammen nicht von Spotify, YouTube, SoundCloud, Deezer oder Twinkly und stehen nicht mit ihnen in Verbindung.
Demnächst
Geheimnisse
Geheimnis gefunden
Hier schreiben
Alles gefunden. Die goldenen Lichter gehören dir.
Ton
Schließen
Gold
Jedes Licht schaltet auch die Lichter daneben um. Schalte alle ein.
Eines der Lichter sitzt locker.
Schreib irgendein Wort.
Etwas hängt von oben herab.
Halte die Lichter gedrückt und lass nicht los.
Drück fünfmal auf das Logo.
Schüttle die Lichter von der Wand.
Tu eine Minute lang nichts.
Wechsle in einen anderen Tab und komm zurück.
Ein alter Geheimcode: ↑↑↓↓←→←→BA. Oder schreib „snake“.
Die Zifferntasten sind Noten. Spiel 1155665.
Ein kleines Licht ganz unten spricht Morsecode.
Schreib, wie Tanzpartys in den Siebzigern hießen.
Schreib, was Newton unter dem Apfelbaum entdeckte.
Drück auf die Jahreszahl.
Komm nach Mitternacht vorbei.
Öffne eine Seite, die es nicht gibt.` },

  fr: { name: 'Français', text: `
Des applis pour le son et la lumière
{studio} crée SoundZ, un lecteur de musique, et Lumiqo, une appli qui pilote vos lumières.
Comment installer
Télécharger
Langue
Appuyez sur les ampoules pour lancer une vague.
Aurore
Sucre d’orge
Feu
Arc-en-ciel
Un lecteur de musique pour Android et Windows. Emportez vos playlists et changez toute l’apparence.
Emportez vos playlists
Importez-les depuis Spotify, YouTube, SoundCloud, Deezer ou un fichier.
Votre propre thème
Changez les couleurs, les polices et les effets, puis partagez votre thème sous forme de code.
Des morceaux enchaînés
Le morceau suivant commence pendant que le précédent s’éteint.
Minuterie de sommeil
La musique s’arrête toute seule après la durée choisie.
L’appli est pour l’instant en lituanien.
Les morceaux et pochettes de l’image sont des exemples inventés.
Programme d’installation
Fonctionne sans installation
Pilote les lumières de la maison depuis un téléphone Android : guirlandes Lumiqo et Twinkly et de nombreux rubans LED.
Scan avec l’appareil photo
Le téléphone repère chaque ampoule, et les effets se déplacent dans le bon sens.
Des lumières qui suivent la musique
Le téléphone écoute la musique de la pièce. Le son n’est pas enregistré.
Vos propres effets
Choisissez un motif et des couleurs, ou peignez les ampoules du doigt.
Toutes les lumières ensemble
Le sapin, la fenêtre et l’étagère peuvent jouer le même effet.
Ni publicité, ni pistage, ni serveur Lumiqo.
L’appli est en anglais et en lituanien.
Téléchargez le fichier APK sur votre téléphone et ouvrez-le.
Si Android le demande, autorisez votre navigateur à installer des applis.
Appuyez sur « Installer ».
Téléchargez le programme d’installation et ouvrez-le.
Windows peut afficher un avertissement, car l’appli n’est pas encore signée. Si le fichier vient de cette page, cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ».
Choisissez un dossier et terminez l’installation.
Nécessite Android 7.0 ou plus récent.
Nécessite Windows 10 64 bits ou plus récent.
SoundZ et Lumiqo sont des applis indépendantes. Elles ne sont ni créées par Spotify, YouTube, SoundCloud, Deezer ou Twinkly, ni liées à ces entreprises.
Bientôt
Secrets
Secret trouvé
Écris ici
Tout est trouvé. Les lumières dorées sont à toi.
Son
Fermer
Or
Chaque lumière change aussi ses voisines. Allume-les toutes.
Une des lumières est mal vissée.
Écris n’importe quel mot.
Quelque chose pend d’en haut.
Appuie sur les lumières et ne lâche pas.
Appuie cinq fois sur le logo.
Secoue les lumières pour les décrocher du mur.
Ne fais rien pendant une minute.
Va sur un autre onglet, puis reviens.
Un vieux code secret : ↑↑↓↓←→←→BA. Ou écris « snake ».
Les touches de chiffres sont des notes. Joue 1155665.
Une petite lumière en bas de page parle en morse.
Écris le nom des soirées dansantes des années soixante-dix.
Écris ce que Newton a découvert sous un pommier.
Appuie sur l’année.
Passe après minuit.
Ouvre une page qui n’existe pas.` },

  es: { name: 'Español', text: `
Apps para el sonido y la luz
{studio} crea SoundZ, un reproductor de música, y Lumiqo, una app que controla tus luces.
Cómo instalar
Descargar
Idioma
Pulsa las luces para lanzar una onda.
Aurora
Bastón de caramelo
Fuego
Arcoíris
Un reproductor de música para Android y Windows. Trae tus listas y cambia todo su aspecto.
Trae tus listas
Impórtalas desde Spotify, YouTube, SoundCloud, Deezer o un archivo.
Tu propio tema
Cambia colores, fuentes y efectos, y comparte tu tema como un código.
Canciones enlazadas
La siguiente canción entra mientras la anterior se apaga.
Temporizador de sueño
La música se detiene sola tras el tiempo que elijas.
Por ahora la app está solo en lituano.
Las canciones y portadas de la imagen son ejemplos inventados.
Instalador
Funciona sin instalar
Controla las luces de casa desde tu móvil Android: luces Lumiqo y Twinkly y muchas tiras LED.
Escaneo con la cámara
El móvil encuentra dónde está cada bombilla y los efectos se mueven bien.
Luces que siguen la música
El móvil escucha la música de la habitación. El sonido no se graba.
Tus propios efectos
Elige un patrón y colores, o pinta las luces con el dedo.
Todas las luces juntas
El árbol, la ventana y la estantería pueden mostrar el mismo efecto.
Sin anuncios, sin rastreo y sin servidor de Lumiqo.
La app está en inglés y lituano.
Descarga el archivo APK en tu móvil y ábrelo.
Si Android pregunta, permite que tu navegador instale apps.
Pulsa «Instalar».
Descarga el instalador y ábrelo.
Windows puede mostrar un aviso porque la app aún no está firmada. Si el archivo es de esta página, pulsa «Más información» y luego «Ejecutar de todas formas».
Elige una carpeta y termina la instalación.
Requiere Android 7.0 o posterior.
Requiere Windows 10 de 64 bits o posterior.
SoundZ y Lumiqo son apps independientes. No están creadas por Spotify, YouTube, SoundCloud, Deezer ni Twinkly, ni tienen relación con ellos.
Próximamente
Secretos
Secreto encontrado
Escribe aquí
Lo encontraste todo. Las luces doradas son tuyas.
Sonido
Cerrar
Oro
Cada luz también cambia las de al lado. Enciéndelas todas.
Una de las luces está floja.
Escribe cualquier palabra.
Algo cuelga desde arriba.
Mantén pulsadas las luces y no las sueltes.
Pulsa el logo cinco veces.
Sacude las luces hasta que caigan de la pared.
No hagas nada durante un minuto.
Ve a otra pestaña y vuelve.
Un viejo código secreto: ↑↑↓↓←→←→BA. O escribe «snake».
Las teclas de números son notas. Toca 1155665.
Una lucecita al pie de la página habla en código morse.
Escribe cómo se llamaban las fiestas de baile de los setenta.
Escribe lo que Newton descubrió bajo un manzano.
Pulsa el año.
Ven después de medianoche.
Abre una página que no existe.` },

  pt: { name: 'Português', text: `
Apps para som e luz
{studio} cria o SoundZ, um leitor de música, e o Lumiqo, uma app que controla as suas luzes.
Como instalar
Transferir
Idioma
Prima as luzes para lançar uma onda.
Aurora
Bengala doce
Fogo
Arco-íris
Um leitor de música para Android e Windows. Traga as suas playlists e mude todo o visual.
Traga as suas playlists
Importe-as do Spotify, YouTube, SoundCloud, Deezer ou de um ficheiro.
O seu próprio tema
Mude cores, tipos de letra e efeitos, e partilhe o tema como um código.
Músicas sem pausas
A música seguinte entra enquanto a anterior se apaga.
Temporizador
A música para sozinha após o tempo escolhido.
Por agora a app está apenas em lituano.
As músicas e capas na imagem são exemplos inventados.
Instalador
Funciona sem instalar
Controla as luzes de casa a partir do telemóvel Android: luzes Lumiqo e Twinkly e muitas fitas LED.
Leitura com a câmara
O telemóvel encontra o lugar de cada lâmpada e os efeitos movem-se bem.
Luzes que seguem a música
O telemóvel ouve a música da sala. O som não é gravado.
Os seus efeitos
Escolha um padrão e cores, ou pinte as luzes com o dedo.
Todas as luzes juntas
A árvore, a janela e a estante podem mostrar o mesmo efeito.
Sem anúncios, sem rastreio e sem servidor Lumiqo.
A app está em inglês e lituano.
Transfira o ficheiro APK para o telemóvel e abra-o.
Se o Android perguntar, permita que o navegador instale apps.
Toque em “Instalar”.
Transfira o instalador e abra-o.
O Windows pode mostrar um aviso, porque a app ainda não está assinada. Se o ficheiro veio desta página, clique em “Mais informações” e depois em “Executar mesmo assim”.
Escolha uma pasta e conclua a instalação.
Requer Android 7.0 ou mais recente.
Requer Windows 10 de 64 bits ou mais recente.
SoundZ e Lumiqo são apps independentes. Não foram criadas por Spotify, YouTube, SoundCloud, Deezer ou Twinkly, nem têm ligação a eles.
Em breve
Segredos
Segredo encontrado
Escreve aqui
Encontraste tudo. As luzes douradas são tuas.
Som
Fechar
Ouro
Cada luz também muda as do lado. Acende-as todas.
Uma das luzes está solta.
Escreve uma palavra qualquer.
Há algo pendurado lá em cima.
Carrega nas luzes e não largues.
Carrega cinco vezes no logótipo.
Sacode as luzes da parede.
Não faças nada durante um minuto.
Vai a outro separador e volta.
Um velho código secreto: ↑↑↓↓←→←→BA. Ou escreve “snake”.
As teclas dos números são notas. Toca 1155665.
Uma luzinha no fundo da página fala em código Morse.
Escreve como se chamavam as festas de dança dos anos setenta.
Escreve o que Newton descobriu debaixo de uma macieira.
Carrega no ano.
Passa por cá depois da meia-noite.
Abre uma página que não existe.` },

  it: { name: 'Italiano', text: `
App per il suono e la luce
{studio} crea SoundZ, un lettore musicale, e Lumiqo, un’app che controlla le tue luci.
Come installare
Scarica
Lingua
Premi le luci per lanciare un’onda.
Aurora
Bastoncino di zucchero
Fuoco
Arcobaleno
Un lettore musicale per Android e Windows. Porta con te le tue playlist e cambia tutto l’aspetto.
Porta le tue playlist
Importale da Spotify, YouTube, SoundCloud, Deezer o da un file.
Il tuo tema
Cambia colori, caratteri ed effetti, poi condividi il tema come codice.
Brani senza stacchi
Il brano successivo entra mentre il precedente sfuma.
Timer di spegnimento
La musica si ferma da sola dopo il tempo che scegli.
Per ora l’app è solo in lituano.
I brani e le copertine nell’immagine sono esempi inventati.
Programma di installazione
Funziona senza installazione
Controlla le luci di casa dal telefono Android: luci Lumiqo e Twinkly e molte strisce LED.
Scansione con la fotocamera
Il telefono trova la posizione di ogni lampadina e gli effetti si muovono bene.
Luci che seguono la musica
Il telefono ascolta la musica nella stanza. Il suono non viene registrato.
I tuoi effetti
Scegli un motivo e i colori, o dipingi le luci con il dito.
Tutte le luci insieme
L’albero, la finestra e lo scaffale possono mostrare lo stesso effetto.
Niente pubblicità, niente tracciamento e nessun server Lumiqo.
L’app è in inglese e lituano.
Scarica il file APK sul telefono e aprilo.
Se Android lo chiede, permetti al browser di installare app.
Premi “Installa”.
Scarica il programma di installazione e aprilo.
Windows potrebbe mostrare un avviso, perché l’app non è ancora firmata. Se il file viene da questa pagina, premi “Ulteriori informazioni” e poi “Esegui comunque”.
Scegli una cartella e completa l’installazione.
Richiede Android 7.0 o successivo.
Richiede Windows 10 a 64 bit o successivo.
SoundZ e Lumiqo sono app indipendenti. Non sono create da Spotify, YouTube, SoundCloud, Deezer o Twinkly, né collegate a loro.
Prossimamente
Segreti
Segreto trovato
Scrivi qui
Hai trovato tutto. Le luci dorate sono tue.
Suono
Chiudi
Oro
Ogni luce cambia anche quelle accanto. Accendile tutte.
Una delle luci è allentata.
Scrivi una parola qualsiasi.
Qualcosa pende dall’alto.
Tieni premute le luci e non lasciarle.
Premi il logo cinque volte.
Scuoti le luci giù dal muro.
Non fare nulla per un minuto.
Vai in un’altra scheda e poi torna.
Un vecchio codice segreto: ↑↑↓↓←→←→BA. Oppure scrivi “snake”.
I tasti dei numeri sono note. Suona 1155665.
Una piccola luce in fondo alla pagina parla in codice Morse.
Scrivi come si chiamavano le feste da ballo degli anni Settanta.
Scrivi che cosa scoprì Newton sotto un melo.
Premi l’anno.
Torna dopo mezzanotte.
Apri una pagina che non esiste.` },

  nl: { name: 'Nederlands', text: `
Apps voor geluid en licht
{studio} maakt SoundZ, een muziekspeler, en Lumiqo, een app die je lampjes bedient.
Zo installeer je
Downloaden
Taal
Druk op de lampjes om een golf te sturen.
Noorderlicht
Zuurstok
Vuur
Regenboog
Een muziekspeler voor Android en Windows. Neem je afspeellijsten mee en verander het hele uiterlijk.
Neem je afspeellijsten mee
Importeer ze uit Spotify, YouTube, SoundCloud, Deezer of een bestand.
Je eigen thema
Verander kleuren, lettertypen en effecten en deel je thema als code.
Nummers lopen in elkaar over
Het volgende nummer begint terwijl het vorige wegsterft.
Slaaptimer
De muziek stopt vanzelf na de tijd die jij kiest.
De app is voorlopig alleen in het Litouws.
De nummers en hoezen op de afbeelding zijn verzonnen voorbeelden.
Installatiebestand
Werkt zonder installatie
Bedient de lampjes thuis vanaf je Android-telefoon: verlichting van Lumiqo en Twinkly en veel ledstrips.
Scannen met de camera
De telefoon vindt de plek van elk lampje, zodat effecten goed bewegen.
Licht volgt de muziek
De telefoon luistert naar de muziek in de kamer. Het geluid wordt niet opgenomen.
Je eigen effecten
Kies een patroon en kleuren, of kleur de lampjes met je vinger.
Alle lampjes samen
De boom, het raam en de plank kunnen één effect tonen.
Geen reclame, geen tracking en geen Lumiqo-server.
De app is in het Engels en Litouws.
Download het APK-bestand op je telefoon en open het.
Als Android erom vraagt, sta je browser toe om apps te installeren.
Druk op ‘Installeren’.
Download het installatiebestand en open het.
Windows kan waarschuwen, omdat de app nog niet is ondertekend. Komt het bestand van deze pagina, klik dan op ‘Meer informatie’ en daarna op ‘Toch uitvoeren’.
Kies een map en rond de installatie af.
Vereist Android 7.0 of nieuwer.
Vereist 64-bits Windows 10 of nieuwer.
SoundZ en Lumiqo zijn onafhankelijke apps. Ze zijn niet gemaakt door en niet verbonden met Spotify, YouTube, SoundCloud, Deezer of Twinkly.
Binnenkort
Geheimen
Geheim gevonden
Typ hier
Alles gevonden. De gouden lampjes zijn van jou.
Geluid
Sluiten
Goud
Elk lampje schakelt ook de lampjes ernaast. Zet ze allemaal aan.
Een van de lampjes zit los.
Typ een willekeurig woord.
Er hangt iets aan de bovenkant.
Houd de lampjes ingedrukt en laat niet los.
Druk vijf keer op het logo.
Schud de lampjes van de muur.
Doe een minuut lang niets.
Ga naar een ander tabblad en kom terug.
Een oude geheime code: ↑↑↓↓←→←→BA. Of typ “snake”.
De cijfertoetsen zijn noten. Speel 1155665.
Eén klein lampje onderaan de pagina spreekt morse.
Typ hoe dansfeesten in de jaren zeventig heetten.
Typ wat Newton onder een appelboom ontdekte.
Druk op het jaartal.
Kom na middernacht langs.
Open een pagina die niet bestaat.` },

  sv: { name: 'Svenska', text: `
Appar för ljud och ljus
{studio} gör musikspelaren SoundZ och Lumiqo, en app som styr dina lampor.
Så installerar du
Ladda ner
Språk
Tryck på lamporna för att skicka en våg.
Norrsken
Polkagris
Eld
Regnbåge
En musikspelare för Android och Windows. Ta med dina spellistor och ändra hela utseendet.
Ta med dina spellistor
Importera dem från Spotify, YouTube, SoundCloud, Deezer eller en fil.
Ditt eget tema
Ändra färger, typsnitt och effekter och dela ditt tema som en kod.
Låtar som flyter ihop
Nästa låt börjar medan den förra tonar ut.
Insomningstimer
Musiken stannar av sig själv efter den tid du väljer.
Appen finns än så länge bara på litauiska.
Låtarna och omslagen på bilden är påhittade exempel.
Installationsfil
Fungerar utan installation
Styr lamporna hemma från din Android-telefon: ljus från Lumiqo och Twinkly och många LED-slingor.
Skanna med kameran
Telefonen hittar var varje lampa sitter, så att effekterna rör sig rätt.
Ljus som följer musiken
Telefonen lyssnar på musiken i rummet. Ljudet spelas inte in.
Dina egna effekter
Välj mönster och färger, eller måla lamporna med fingret.
Alla lampor tillsammans
Granen, fönstret och hyllan kan visa samma effekt.
Ingen reklam, ingen spårning och ingen Lumiqo-server.
Appen finns på engelska och litauiska.
Ladda ner APK-filen till telefonen och öppna den.
Om Android frågar, tillåt webbläsaren att installera appar.
Tryck på ”Installera”.
Ladda ner installationsfilen och öppna den.
Windows kan varna eftersom appen ännu inte är signerad. Om filen kommer från den här sidan, tryck på ”Mer information” och sedan ”Kör ändå”.
Välj en mapp och slutför installationen.
Kräver Android 7.0 eller nyare.
Kräver 64-bitars Windows 10 eller nyare.
SoundZ och Lumiqo är fristående appar. De är inte gjorda av eller kopplade till Spotify, YouTube, SoundCloud, Deezer eller Twinkly.
Kommer snart
Hemligheter
Hemlighet hittad
Skriv här
Allt är hittat. De gyllene lamporna är dina.
Ljud
Stäng
Guld
Varje lampa ändrar också lamporna bredvid. Tänd alla.
En av lamporna sitter löst.
Skriv vilket ord som helst.
Något hänger där uppe.
Håll in lamporna och släpp inte.
Tryck fem gånger på logotypen.
Skaka ner lamporna från väggen.
Gör ingenting i en minut.
Gå till en annan flik och kom tillbaka.
En gammal hemlig kod: ↑↑↓↓←→←→BA. Eller skriv ”snake”.
Siffertangenterna är toner. Spela 1155665.
En liten lampa längst ner talar morse.
Skriv vad dansfesterna på sjuttiotalet kallades.
Skriv vad Newton upptäckte under ett äppelträd.
Tryck på årtalet.
Kom hit efter midnatt.
Öppna en sida som inte finns.` },

  no: { name: 'Norsk', text: `
Apper for lyd og lys
{studio} lager musikkspilleren SoundZ og Lumiqo, en app som styrer lysene dine.
Slik installerer du
Last ned
Språk
Trykk på lysene for å sende en bølge.
Nordlys
Sukkerstang
Ild
Regnbue
En musikkspiller for Android og Windows. Ta med spillelistene dine og endre hele utseendet.
Ta med spillelistene
Importer dem fra Spotify, YouTube, SoundCloud, Deezer eller en fil.
Ditt eget tema
Endre farger, skrifter og effekter, og del temaet ditt som en kode.
Sanger som glir sammen
Neste sang begynner mens den forrige toner ut.
Innsovningstimer
Musikken stopper av seg selv etter tiden du velger.
Appen finnes foreløpig bare på litauisk.
Sangene og omslagene på bildet er oppdiktede eksempler.
Installasjonsfil
Fungerer uten installasjon
Styrer lysene hjemme fra Android-telefonen: lys fra Lumiqo og Twinkly og mange LED-striper.
Skann med kameraet
Telefonen finner hvor hver pære er, så effektene beveger seg riktig.
Lys som følger musikken
Telefonen lytter til musikken i rommet. Lyden blir ikke tatt opp.
Dine egne effekter
Velg mønster og farger, eller mal lysene med fingeren.
Alle lysene sammen
Treet, vinduet og hyllen kan vise samme effekt.
Ingen reklame, ingen sporing og ingen Lumiqo-server.
Appen er på engelsk og litauisk.
Last ned APK-filen til telefonen og åpne den.
Hvis Android spør, la nettleseren installere apper.
Trykk på «Installer».
Last ned installasjonsfilen og åpne den.
Windows kan vise en advarsel fordi appen ikke er signert ennå. Hvis filen kommer fra denne siden, trykk på «Mer informasjon» og så «Kjør likevel».
Velg en mappe og fullfør installasjonen.
Krever Android 7.0 eller nyere.
Krever 64-biters Windows 10 eller nyere.
SoundZ og Lumiqo er uavhengige apper. De er ikke laget av eller knyttet til Spotify, YouTube, SoundCloud, Deezer eller Twinkly.
Kommer snart
Hemmeligheter
Hemmelighet funnet
Skriv her
Alt er funnet. De gylne lysene er dine.
Lyd
Lukk
Gull
Hvert lys endrer også lysene ved siden av. Slå på alle.
Ett av lysene sitter løst.
Skriv et hvilket som helst ord.
Noe henger ned fra toppen.
Hold inne lysene og ikke slipp.
Trykk fem ganger på logoen.
Rist lysene ned fra veggen.
Ikke gjør noe i ett minutt.
Gå til en annen fane og kom tilbake.
En gammel hemmelig kode: ↑↑↓↓←→←→BA. Eller skriv «snake».
Talltastene er toner. Spill 1155665.
Et lite lys nederst på siden snakker morse.
Skriv hva dansefestene på syttitallet het.
Skriv hva Newton oppdaget under et epletre.
Trykk på årstallet.
Kom innom etter midnatt.
Åpne en side som ikke finnes.` },

  fi: { name: 'Suomi', text: `
Sovelluksia äänelle ja valolle
{studio} tekee SoundZ-musiikkisoittimen ja Lumiqon, sovelluksen valojen ohjaamiseen.
Näin asennat
Lataa
Kieli
Paina valoja ja lähetä aalto.
Revontulet
Karkkikeppi
Tuli
Sateenkaari
Musiikkisoitin Androidille ja Windowsille. Tuo soittolistasi mukaan ja muuta koko ulkoasu.
Tuo soittolistasi
Tuo ne Spotifysta, YouTubesta, SoundCloudista, Deezeristä tai tiedostosta.
Oma teemasi
Muuta värejä, fontteja ja tehosteita ja jaa teemasi koodina.
Kappaleet liukuvat yhteen
Seuraava kappale alkaa, kun edellinen vielä vaimenee.
Uniajastin
Musiikki pysähtyy itsestään valitsemasi ajan jälkeen.
Sovellus on toistaiseksi vain liettuaksi.
Kuvan kappaleet ja kannet ovat keksittyjä esimerkkejä.
Asennustiedosto
Toimii ilman asennusta
Ohjaa kodin valoja Android-puhelimella: Lumiqo- ja Twinkly-valoja sekä monia LED-nauhoja.
Skannaus kameralla
Puhelin löytää jokaisen lampun paikan, joten tehosteet liikkuvat oikein.
Valot seuraavat musiikkia
Puhelin kuuntelee huoneessa soivaa musiikkia. Ääntä ei tallenneta.
Omat tehosteesi
Valitse kuvio ja värit tai maalaa valot sormella.
Kaikki valot yhdessä
Kuusi, ikkuna ja hylly voivat näyttää samaa tehostetta.
Ei mainoksia, ei seurantaa eikä Lumiqo-palvelinta.
Sovellus on englanniksi ja liettuaksi.
Lataa APK-tiedosto puhelimeen ja avaa se.
Jos Android kysyy, salli selaimen asentaa sovelluksia.
Paina ”Asenna”.
Lataa asennustiedosto ja avaa se.
Windows voi varoittaa, koska sovellusta ei ole vielä allekirjoitettu. Jos tiedosto on tältä sivulta, paina ”Lisätietoja” ja sitten ”Suorita joka tapauksessa”.
Valitse kansio ja viimeistele asennus.
Vaatii Android 7.0:n tai uudemman.
Vaatii 64-bittisen Windows 10:n tai uudemman.
SoundZ ja Lumiqo ovat itsenäisiä sovelluksia. Spotify, YouTube, SoundCloud, Deezer tai Twinkly eivät ole tehneet niitä eivätkä liity niihin.
Tulossa pian
Salaisuudet
Salaisuus löytyi
Kirjoita tähän
Kaikki löytyi. Kultaiset valot ovat sinun.
Ääni
Sulje
Kulta
Jokainen valo vaihtaa myös viereiset valot. Sytytä kaikki.
Yksi valoista on löysällä.
Kirjoita mikä tahansa sana.
Ylhäällä roikkuu jotain.
Pidä valoja painettuna äläkä päästä irti.
Paina logoa viisi kertaa.
Ravista valot alas seinältä.
Älä tee mitään minuuttiin.
Käy toisella välilehdellä ja palaa takaisin.
Vanha salainen koodi: ↑↑↓↓←→←→BA. Tai kirjoita ”snake”.
Numeronäppäimet ovat nuotteja. Soita 1155665.
Yksi pieni valo sivun alareunassa puhuu morsea.
Kirjoita, millaisissa tanssibileissä käytiin 70-luvulla.
Kirjoita, mitä Newton keksi omenapuun alla.
Paina vuosilukua.
Tule käymään keskiyön jälkeen.
Avaa sivu, jota ei ole olemassa.` },

  cs: { name: 'Čeština', text: `
Aplikace pro zvuk a světlo
{studio} vytváří hudební přehrávač SoundZ a Lumiqo, aplikaci na ovládání světel.
Jak nainstalovat
Stáhnout
Jazyk
Stiskni světýlka a pošli vlnu.
Polární záře
Cukrová hůlka
Oheň
Duha
Hudební přehrávač pro Android a Windows. Vezmi si své playlisty a změň celý vzhled.
Vezmi si playlisty
Importuj je ze Spotify, YouTube, SoundCloudu, Deezeru nebo ze souboru.
Tvůj vlastní motiv
Měň barvy, písma a efekty a sdílej svůj motiv jako kód.
Skladby se prolínají
Další skladba začne, zatímco předchozí ještě doznívá.
Časovač spánku
Hudba se sama zastaví po zvolené době.
Aplikace je zatím jen v litevštině.
Skladby a obaly na obrázku jsou smyšlené ukázky.
Instalační soubor
Funguje bez instalace
Ovládá světla doma z telefonu s Androidem: světýlka Lumiqo a Twinkly a mnoho LED pásků.
Skenování fotoaparátem
Telefon najde místo každého světýlka, takže se efekty pohybují správně.
Světla podle hudby
Telefon poslouchá hudbu v místnosti. Zvuk se nenahrává.
Tvé vlastní efekty
Vyber vzor a barvy, nebo světýlka vybarvi prstem.
Všechna světla společně
Stromeček, okno i police mohou ukazovat jeden efekt.
Žádné reklamy, žádné sledování a žádný server Lumiqo.
Aplikace je v angličtině a litevštině.
Stáhni soubor APK do telefonu a otevři ho.
Pokud se Android zeptá, povol prohlížeči instalovat aplikace.
Stiskni „Instalovat“.
Stáhni instalační soubor a otevři ho.
Windows může zobrazit varování, protože aplikace ještě není podepsaná. Pokud je soubor z této stránky, klikni na „Další informace“ a pak na „Přesto spustit“.
Vyber složku a dokonči instalaci.
Vyžaduje Android 7.0 nebo novější.
Vyžaduje 64bitový Windows 10 nebo novější.
SoundZ a Lumiqo jsou nezávislé aplikace. Nevytvořily je společnosti Spotify, YouTube, SoundCloud, Deezer ani Twinkly a nejsou s nimi spojené.
Již brzy
Tajemství
Tajemství nalezeno
Piš sem
Všechno nalezeno. Zlatá světla jsou tvoje.
Zvuk
Zavřít
Zlato
Každé světlo přepne i ta vedle. Rozsviť všechna.
Jedno světýlko je uvolněné.
Napiš libovolné slovo.
Něco visí shora.
Podrž světýlka a nepouštěj.
Pětkrát stiskni logo.
Setřes světýlka ze zdi.
Minutu nic nedělej.
Přejdi na jinou kartu a vrať se.
Starý tajný kód: ↑↑↓↓←→←→BA. Nebo napiš „snake“.
Klávesy s čísly jsou noty. Zahraj 1155665.
Jedno malé světýlko dole na stránce mluví morseovkou.
Napiš, jak se říkalo tanečním večírkům v sedmdesátých letech.
Napiš, co Newton objevil pod jabloní.
Stiskni letopočet.
Přijď po půlnoci.
Otevři stránku, která neexistuje.` },

  uk: { name: 'Українська', text: `
Застосунки для звуку і світла
{studio} створює музичний плеєр SoundZ і Lumiqo, застосунок для керування світлом.
Як встановити
Завантажити
Мова
Натисни на лампочки, щоб пустити хвилю.
Полярне сяйво
Різдвяний льодяник
Вогонь
Веселка
Музичний плеєр для Android і Windows. Перенеси свої плейлисти та зміни весь вигляд.
Перенеси плейлисти
Імпортуй їх зі Spotify, YouTube, SoundCloud, Deezer або з файлу.
Твоя власна тема
Змінюй кольори, шрифти й ефекти, а потім ділися темою як кодом.
Пісні переходять одна в одну
Наступна пісня починається, поки попередня ще стихає.
Таймер сну
Музика сама зупиниться через обраний час.
Застосунок поки що лише литовською мовою.
Пісні та обкладинки на зображенні є вигаданими прикладами.
Файл встановлення
Працює без встановлення
Керує світлом удома з телефона Android: гірляндами Lumiqo і Twinkly та багатьма LED-стрічками.
Сканування камерою
Телефон знаходить місце кожної лампочки, тож ефекти рухаються правильно.
Світло в ритмі музики
Телефон слухає музику в кімнаті. Звук не записується.
Твої власні ефекти
Обери візерунок і кольори або розфарбуй лампочки пальцем.
Усе світло разом
Ялинка, вікно й полиця можуть показувати один ефект.
Без реклами, без стеження і без сервера Lumiqo.
Застосунок працює англійською та литовською мовами.
Завантаж APK-файл на телефон і відкрий його.
Якщо Android запитає, дозволь браузеру встановлювати застосунки.
Натисни «Установити».
Завантаж файл встановлення і відкрий його.
Windows може показати попередження, бо застосунок ще не підписано. Якщо файл із цієї сторінки, натисни «Докладніше», а потім «Усе одно виконати».
Обери папку і заверши встановлення.
Потрібен Android 7.0 або новіший.
Потрібна 64-розрядна Windows 10 або новіша.
SoundZ і Lumiqo є незалежними застосунками. Їх не створювали Spotify, YouTube, SoundCloud, Deezer чи Twinkly, і вони з ними не пов’язані.
Незабаром
Секрети
Секрет знайдено
Пиши тут
Усе знайдено. Золоті вогники твої.
Звук
Закрити
Золото
Кожен вогник перемикає і сусідні. Увімкни всі.
Один із вогників розхитався.
Напиши будь-яке слово.
Щось звисає згори.
Затисни вогники й не відпускай.
Натисни на логотип п’ять разів.
Струси вогники зі стіни.
Хвилину нічого не роби.
Перейди на іншу вкладку й повернися.
Старий секретний код: ↑↑↓↓←→←→BA. Або напиши «snake».
Клавіші з цифрами — це ноти. Зіграй 1155665.
Один маленький вогник унизу сторінки говорить азбукою Морзе.
Напиши, як називали танцювальні вечірки сімдесятих.
Напиши, що Ньютон відкрив під яблунею.
Натисни на рік.
Завітай після півночі.
Відкрий сторінку, якої не існує.` },

  ru: { name: 'Русский', text: `
Приложения для звука и света
{studio} создаёт музыкальный плеер SoundZ и Lumiqo, приложение для управления светом.
Как установить
Скачать
Язык
Нажми на лампочки, чтобы пустить волну.
Северное сияние
Карамельная трость
Огонь
Радуга
Музыкальный плеер для Android и Windows. Перенеси свои плейлисты и измени весь внешний вид.
Перенеси плейлисты
Импортируй их из Spotify, YouTube, SoundCloud, Deezer или из файла.
Твоя собственная тема
Меняй цвета, шрифты и эффекты, а потом делись темой в виде кода.
Песни переходят одна в другую
Следующая песня начинается, пока предыдущая ещё затихает.
Таймер сна
Музыка сама остановится через выбранное время.
Приложение пока только на литовском языке.
Песни и обложки на картинке являются вымышленными примерами.
Файл установки
Работает без установки
Управляет светом дома с телефона Android: гирляндами Lumiqo и Twinkly и многими LED-лентами.
Сканирование камерой
Телефон находит место каждой лампочки, поэтому эффекты движутся правильно.
Свет в ритме музыки
Телефон слушает музыку в комнате. Звук не записывается.
Твои собственные эффекты
Выбери узор и цвета или раскрась лампочки пальцем.
Весь свет вместе
Ёлка, окно и полка могут показывать один эффект.
Без рекламы, без слежки и без сервера Lumiqo.
Приложение работает на английском и литовском языках.
Скачай APK-файл на телефон и открой его.
Если Android спросит, разреши браузеру устанавливать приложения.
Нажми «Установить».
Скачай файл установки и открой его.
Windows может показать предупреждение, потому что приложение ещё не подписано. Если файл с этой страницы, нажми «Подробнее», затем «Выполнить в любом случае».
Выбери папку и заверши установку.
Нужен Android 7.0 или новее.
Нужна 64-разрядная Windows 10 или новее.
SoundZ и Lumiqo являются независимыми приложениями. Их не создавали Spotify, YouTube, SoundCloud, Deezer или Twinkly, и они с ними не связаны.
Скоро
Секреты
Секрет найден
Пиши здесь
Всё найдено. Золотые огоньки твои.
Звук
Закрыть
Золото
Каждый огонёк переключает и соседние. Включи все.
Один из огоньков разболтался.
Напиши любое слово.
Что-то свисает сверху.
Зажми огоньки и не отпускай.
Нажми на логотип пять раз.
Стряхни огоньки со стены.
Минуту ничего не делай.
Перейди на другую вкладку и вернись.
Старый секретный код: ↑↑↓↓←→←→BA. Или напиши «snake».
Клавиши с цифрами — это ноты. Сыграй 1155665.
Один маленький огонёк внизу страницы говорит азбукой Морзе.
Напиши, как назывались танцевальные вечеринки семидесятых.
Напиши, что Ньютон открыл под яблоней.
Нажми на год.
Загляни после полуночи.
Открой страницу, которой не существует.` },

  tr: { name: 'Türkçe', text: `
Ses ve ışık için uygulamalar
{studio}, müzik çalar SoundZ’yi ve ışıklarını kontrol eden Lumiqo uygulamasını geliştirir.
Nasıl kurulur
İndir
Dil
Dalga göndermek için ışıklara bas.
Kutup ışığı
Şeker baston
Ateş
Gökkuşağı
Android ve Windows için müzik çalar. Çalma listelerini yanında getir ve tüm görünümü değiştir.
Listelerini getir
Spotify, YouTube, SoundCloud, Deezer veya bir dosyadan içe aktar.
Kendi teman
Renkleri, yazı tiplerini ve efektleri değiştir, temanı kod olarak paylaş.
Şarkılar iç içe geçer
Önceki şarkı kısılırken sonraki şarkı başlar.
Uyku zamanlayıcısı
Müzik, seçtiğin süre sonunda kendiliğinden durur.
Uygulama şimdilik yalnızca Litvanca.
Resimdeki şarkılar ve kapaklar uydurma örneklerdir.
Kurulum dosyası
Kurulum gerektirmez
Evdeki ışıkları Android telefonundan kontrol eder: Lumiqo ve Twinkly ışıkları ile birçok LED şerit.
Kamerayla tarama
Telefon her ampulün yerini bulur, böylece efektler doğru hareket eder.
Müziği izleyen ışıklar
Telefon odadaki müziği dinler. Ses kaydedilmez.
Kendi efektlerin
Bir desen ve renkler seç ya da ışıkları parmağınla boya.
Tüm ışıklar birlikte
Ağaç, pencere ve raf aynı efekti gösterebilir.
Reklam yok, izleme yok, Lumiqo sunucusu yok.
Uygulama İngilizce ve Litvanca.
APK dosyasını telefonuna indir ve aç.
Android sorarsa tarayıcının uygulama yüklemesine izin ver.
“Yükle”ye bas.
Kurulum dosyasını indir ve aç.
Uygulama henüz imzalı olmadığı için Windows uyarı gösterebilir. Dosya bu sayfadan geldiyse “Ek bilgi”ye, ardından “Yine de çalıştır”a bas.
Bir klasör seç ve kurulumu tamamla.
Android 7.0 veya üstü gerekir.
64 bit Windows 10 veya üstü gerekir.
SoundZ ve Lumiqo bağımsız uygulamalardır. Spotify, YouTube, SoundCloud, Deezer veya Twinkly tarafından yapılmamıştır ve onlarla bağlantılı değildir.
Yakında
Sırlar
Sır bulundu
Buraya yaz
Hepsini buldun. Altın ışıklar senin.
Ses
Kapat
Altın
Her ışık yanındakileri de değiştirir. Hepsini yak.
Işıklardan biri gevşemiş.
Herhangi bir kelime yaz.
Yukarıdan bir şey sarkıyor.
Işıklara basılı tut ve bırakma.
Logoya beş kez bas.
Işıkları silkeleyip duvardan düşür.
Bir dakika boyunca hiçbir şey yapma.
Başka bir sekmeye git, sonra geri dön.
Eski bir gizli kod: ↑↑↓↓←→←→BA. Ya da “snake” yaz.
Rakam tuşları birer nota. 1155665 çal.
Sayfanın altındaki küçük bir ışık Mors alfabesiyle konuşuyor.
Yetmişlerin dans partilerine ne dendiğini yaz.
Newton’ın elma ağacının altında ne keşfettiğini yaz.
Yıla bas.
Gece yarısından sonra uğra.
Var olmayan bir sayfa aç.` },

  ar: { name: 'العربية', text: `
تطبيقات للصوت والضوء
يطوّر {studio} مشغّل الموسيقى SoundZ وتطبيق Lumiqo الذي يتحكم في أضوائك.
طريقة التثبيت
تنزيل
اللغة
اضغط على الأضواء لإرسال موجة.
الشفق القطبي
عصا الحلوى
نار
قوس قزح
مشغّل موسيقى لنظامي Android وWindows. أحضر قوائمك وغيّر المظهر بالكامل.
أحضر قوائم التشغيل
استوردها من Spotify أو YouTube أو SoundCloud أو Deezer أو من ملف.
مظهرك الخاص
غيّر الألوان والخطوط والتأثيرات، ثم شارك مظهرك على شكل رمز.
أغانٍ متصلة
تبدأ الأغنية التالية بينما يخفت صوت السابقة.
مؤقّت النوم
تتوقف الموسيقى تلقائيًا بعد الوقت الذي تختاره.
التطبيق متاح حاليًا باللغة الليتوانية فقط.
الأغاني والأغلفة في الصورة أمثلة خيالية.
ملف التثبيت
يعمل دون تثبيت
يتحكم في أضواء المنزل من هاتف Android: أضواء Lumiqo وTwinkly والعديد من أشرطة LED.
المسح بالكاميرا
يحدد الهاتف مكان كل مصباح، فتتحرك التأثيرات بشكل صحيح.
أضواء تتبع الموسيقى
يستمع الهاتف إلى الموسيقى في الغرفة. لا يتم تسجيل الصوت.
تأثيراتك الخاصة
اختر نمطًا وألوانًا، أو لوّن الأضواء بإصبعك.
كل الأضواء معًا
يمكن للشجرة والنافذة والرف عرض تأثير واحد.
لا إعلانات ولا تتبّع ولا خادم لـ Lumiqo.
التطبيق متاح بالإنجليزية والليتوانية.
نزّل ملف APK على هاتفك وافتحه.
إذا سألك Android، فاسمح للمتصفح بتثبيت التطبيقات.
اضغط على «تثبيت».
نزّل ملف التثبيت وافتحه.
قد يعرض Windows تحذيرًا لأن التطبيق غير موقّع بعد. إذا كان الملف من هذه الصفحة، فاضغط على «مزيد من المعلومات» ثم «التشغيل على أي حال».
اختر مجلدًا وأكمل التثبيت.
يتطلب Android 7.0 أو أحدث.
يتطلب Windows 10 بنظام 64 بت أو أحدث.
SoundZ وLumiqo تطبيقان مستقلان، وليسا من إنتاج Spotify أو YouTube أو SoundCloud أو Deezer أو Twinkly ولا يرتبطان بها.
قريبًا
الأسرار
عُثر على سر
اكتب هنا
عثرت على كل شيء. الأضواء الذهبية لك.
الصوت
إغلاق
ذهبي
كل ضوء يغيّر الأضواء المجاورة أيضًا. أشعلها كلها.
أحد الأضواء غير مثبّت جيدًا.
اكتب أي كلمة.
هناك شيء يتدلى من الأعلى.
اضغط على الأضواء ولا تتركها.
اضغط على الشعار خمس مرات.
هزّ الأضواء حتى تسقط عن الجدار.
لا تفعل شيئًا لمدة دقيقة.
انتقل إلى علامة تبويب أخرى ثم عد.
رمز سري قديم: ⁦↑↑↓↓←→←→BA⁩. أو اكتب ⁦snake⁩.
مفاتيح الأرقام نغمات. اعزف 1155665.
ضوء صغير في أسفل الصفحة يتحدث بشفرة مورس.
اكتب اسم حفلات الرقص في السبعينيات.
اكتب ما اكتشفه نيوتن تحت شجرة التفاح.
اضغط على السنة.
زرنا بعد منتصف الليل.
افتح صفحة غير موجودة.` },

  ja: { name: '日本語', text: `
音と光のアプリ
{studio}は、音楽プレーヤー「SoundZ」と、ライトを操作するアプリ「Lumiqo」を作っています。
インストール方法
ダウンロード
言語
ライトを押すと波が広がります。
オーロラ
キャンディケイン
炎
虹
AndroidとWindows向けの音楽プレーヤー。プレイリストを取り込んで、見た目を自由に変えられます。
プレイリストを取り込む
Spotify、YouTube、SoundCloud、Deezer、またはファイルから取り込めます。
自分だけのテーマ
色、フォント、エフェクトを変えて、テーマをコードで共有できます。
曲がなめらかにつながる
前の曲が小さくなる間に、次の曲が始まります。
スリープタイマー
選んだ時間が過ぎると、音楽が自動で止まります。
アプリは現在リトアニア語のみです。
画像の曲とジャケットは架空のサンプルです。
インストーラー
インストール不要
Androidスマホで家のライトを操作できます。LumiqoとTwinklyのライト、多くのLEDテープに対応しています。
カメラでスキャン
スマホが電球の位置を見つけるので、エフェクトが正しく動きます。
音楽に合わせて光る
スマホが部屋の音楽を聞き取ります。音は録音されません。
自分だけのエフェクト
模様と色を選ぶか、指でライトに色を塗れます。
すべてのライトを一緒に
ツリー、窓、棚で同じエフェクトを表示できます。
広告なし、追跡なし、Lumiqoのサーバーもありません。
アプリは英語とリトアニア語に対応しています。
APKファイルをスマホにダウンロードして開きます。
Androidに確認されたら、ブラウザーにアプリのインストールを許可します。
「インストール」を押します。
インストーラーをダウンロードして開きます。
アプリがまだ署名されていないため、Windowsが警告を出すことがあります。このページのファイルであれば、「詳細情報」、「実行」の順に押します。
フォルダーを選んでインストールを完了します。
Android 7.0以降が必要です。
64ビット版のWindows 10以降が必要です。
SoundZとLumiqoは独立したアプリです。Spotify、YouTube、SoundCloud、Deezer、Twinklyが作ったものではなく、これらの会社とは関係ありません。
近日公開
ひみつ
ひみつを発見
ここに入力
すべて発見。金色のライトはあなたのものです。
サウンド
閉じる
ゴールド
ライトを押すと、となりのライトも切り替わります。全部つけてください。
ライトがひとつゆるんでいます。
好きな言葉を入力してみてください。
上から何かがぶら下がっています。
ライトを押したまま、はなさないで。
ロゴを5回押してください。
ライトを壁から振り落としてください。
1分間、何もしないでください。
別のタブに移動して、戻ってきてください。
昔の隠しコマンド：↑↑↓↓←→←→BA。または「snake」と入力。
数字キーは音符です。1155665を弾いてみて。
ページの下の小さなライトがモールス信号で話しています。
70年代のダンスパーティーの名前を入力してください。
ニュートンがリンゴの木の下で発見したものを入力してください。
年を押してください。
真夜中を過ぎてから来てください。
存在しないページを開いてください。` },

  ko: { name: '한국어', text: `
소리와 빛을 위한 앱
{studio}은 음악 플레이어 SoundZ와 조명을 제어하는 앱 Lumiqo를 만듭니다.
설치 방법
다운로드
언어
조명을 누르면 물결이 퍼집니다.
오로라
캔디 케인
불꽃
무지개
Android와 Windows용 음악 플레이어입니다. 재생목록을 가져오고 전체 모양을 바꿔 보세요.
재생목록 가져오기
Spotify, YouTube, SoundCloud, Deezer 또는 파일에서 가져올 수 있습니다.
나만의 테마
색상, 글꼴, 효과를 바꾸고 테마를 코드로 공유하세요.
자연스럽게 이어지는 노래
앞 노래가 작아지는 동안 다음 노래가 시작됩니다.
취침 타이머
선택한 시간이 지나면 음악이 저절로 멈춥니다.
앱은 현재 리투아니아어로만 제공됩니다.
그림 속 노래와 표지는 가상의 예시입니다.
설치 파일
설치 없이 실행
Android 휴대전화로 집 안의 조명을 제어합니다. Lumiqo와 Twinkly 조명, 다양한 LED 스트립을 지원합니다.
카메라로 스캔
휴대전화가 전구의 위치를 모두 찾아 효과가 올바르게 움직입니다.
음악을 따라가는 조명
휴대전화가 방 안의 음악을 듣습니다. 소리는 녹음되지 않습니다.
나만의 효과
무늬와 색을 고르거나 손가락으로 조명을 칠하세요.
모든 조명을 함께
트리, 창문, 선반이 하나의 효과를 보여 줄 수 있습니다.
광고도, 추적도, Lumiqo 서버도 없습니다.
앱은 영어와 리투아니아어로 제공됩니다.
휴대전화에 APK 파일을 다운로드하고 엽니다.
Android가 물으면 브라우저의 앱 설치를 허용합니다.
‘설치’를 누릅니다.
설치 파일을 다운로드하고 엽니다.
앱이 아직 서명되지 않아 Windows가 경고를 표시할 수 있습니다. 이 페이지에서 받은 파일이라면 ‘추가 정보’를 누른 다음 ‘실행’을 누르세요.
폴더를 선택하고 설치를 마칩니다.
Android 7.0 이상이 필요합니다.
64비트 Windows 10 이상이 필요합니다.
SoundZ와 Lumiqo는 독립적인 앱입니다. Spotify, YouTube, SoundCloud, Deezer, Twinkly가 만들지 않았으며 이들과 관련이 없습니다.
곧 공개
비밀
비밀 발견
여기에 입력
모두 찾았어요. 황금 조명은 당신의 것입니다.
소리
닫기
골드
조명을 누르면 옆의 조명도 바뀝니다. 모두 켜 보세요.
조명 하나가 헐거워요.
아무 단어나 입력해 보세요.
위에 무언가 매달려 있어요.
조명을 누른 채 놓지 마세요.
로고를 다섯 번 누르세요.
조명을 흔들어 벽에서 떨어뜨리세요.
1분 동안 아무것도 하지 마세요.
다른 탭에 갔다가 돌아오세요.
오래된 비밀 코드: ↑↑↓↓←→←→BA. 또는 “snake”를 입력하세요.
숫자 키는 음표예요. 1155665를 연주해 보세요.
페이지 아래의 작은 조명 하나가 모스 부호로 말하고 있어요.
70년대 댄스 파티의 이름을 입력하세요.
뉴턴이 사과나무 아래에서 발견한 것을 입력하세요.
연도를 누르세요.
자정이 지난 뒤에 방문하세요.
존재하지 않는 페이지를 여세요.` },

  zh: { name: '简体中文', text: `
为声音与灯光而做的应用
{studio} 开发音乐播放器 SoundZ 和灯光控制应用 Lumiqo。
如何安装
下载
语言
按一下灯珠，送出一道波浪。
极光
拐杖糖
火焰
彩虹
适用于 Android 和 Windows 的音乐播放器。带上你的歌单，随意改变整个外观。
带上你的歌单
可从 Spotify、YouTube、SoundCloud、Deezer 或文件导入。
你自己的主题
更改颜色、字体和效果，再用代码分享你的主题。
歌曲自然衔接
上一首渐弱时，下一首就会响起。
睡眠定时器
到了你选择的时间，音乐会自动停止。
该应用目前仅有立陶宛语版本。
图中的歌曲和封面均为虚构示例。
安装程序
无需安装即可运行
用 Android 手机控制家中的灯光：Lumiqo 和 Twinkly 灯串，以及多种 LED 灯带。
用相机扫描
手机会找到每颗灯珠的位置，让效果正确移动。
灯光跟随音乐
手机会聆听房间里的音乐，不会录音。
你自己的效果
选择图案和颜色，或用手指给灯珠上色。
所有灯光同步
圣诞树、窗户和架子可以显示同一个效果。
没有广告，没有跟踪，也没有 Lumiqo 服务器。
该应用提供英语和立陶宛语版本。
将 APK 文件下载到手机并打开。
如果 Android 询问，请允许浏览器安装应用。
点按“安装”。
下载安装程序并打开。
由于应用尚未签名，Windows 可能会显示警告。如果文件来自本页面，请点击“更多信息”，再点击“仍要运行”。
选择文件夹并完成安装。
需要 Android 7.0 或更高版本。
需要 64 位 Windows 10 或更高版本。
SoundZ 和 Lumiqo 是独立应用，并非由 Spotify、YouTube、SoundCloud、Deezer 或 Twinkly 开发，也与它们无关。
即将推出
秘密
发现秘密
在这里输入
全部找到了。金色灯光归你了。
声音
关闭
金色
每盏灯也会切换旁边的灯。把它们全部点亮。
有一盏灯松了。
输入任意一个词。
上面挂着什么东西。
按住灯光，不要松手。
连按五次标志。
把灯从墙上摇下来。
一分钟内什么都不要做。
切换到别的标签页，再回来。
一个古老的秘籍：↑↑↓↓←→←→BA。或者输入“snake”。
数字键就是音符。弹奏 1155665。
页面底部有一盏小灯在用摩尔斯电码说话。
输入七十年代舞会的名称。
输入牛顿在苹果树下发现的东西。
按一下年份。
午夜之后再来。
打开一个不存在的页面。` },
};
