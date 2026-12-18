/* =========================================================
   CONFIGURAZIONE — modifica qui testi, file e punteggi.
   ========================================================= */
window.CONFIG = {
  titolo: 'Il Giro del Mondo delle 3 Befane',

  /* ---------- File multimediali ---------- */
  media: {
    introVideo: null,                       // es. 'assets/video/intro.mp4' per usare un video vero al posto dell'animazione
    zioVideo: 'assets/video/zio.mp4',       // il video dello zio (da aggiungere)
    riseUp: 'assets/musica/rise-up.mp3'     // la canzone della presentazione finale (da aggiungere)
  },

  /* ---------- Tappe sulla mappa (lon, lat) ---------- */
  tappe: [
    { id: 'intro',  nome: 'Casa delle Befane', luogo: 'Modena',            icona: '🏠', lon: 10.9,  lat: 44.6 },
    { id: 'game1',  nome: 'Guess the Xmas Track', luogo: 'Lapponia',       icona: '🎵', lon: 25.7,  lat: 66.5,  colore: '#ff4f8b' },
    { id: 'game2',  nome: 'Trivial Natalizio', luogo: 'Tokyo',             icona: '🎄', lon: 139.7, lat: 35.7,  colore: '#1fa8ff' },
    { id: 'game3',  nome: 'Indovina il Mercatino', luogo: 'Sydney',        icona: '🏘️', lon: 151.2, lat: -33.9, colore: '#ff8a00' },
    { id: 'zio',    nome: 'Messaggio Segreto', luogo: 'Isola Misteriosa',  icona: '📼', lon: 78,    lat: -28,   colore: '#7b5cff' }
  ],
  destinazione: { lon: -43.2, lat: -22.9, paeseId: '076' }, // rivelata solo alla fine 🤫

  /* ---------- Intro ---------- */
  intro: [
    { t: 'Attenzione, attenzione!', s: 'Chiamata urgente per le 3 Befane…' },
    { t: 'Quest\'anno c\'è un regalo speciale', s: '…ma è nascosto da qualche parte nel mondo! 🌍' },
    { t: 'Per scoprirlo dovrete superare 3 prove', s: '', giochi: true },
    { t: 'Befane, siete pronte?', s: 'Risolvete i giochi per scoprire il regalo!', big: true }
  ],

  /* ---------- GIOCO 1: Guess the Xmas Track ---------- */
  game1: {
    sogliaVittoria: 14,  // punti minimi su 20
    brani: [
      { file: 'assets/musica/Wham! - Last Christmas (Official Video).mp3', titolo: 'Last Christmas', artista: 'Wham!', start: 0, emoji: '💔' },
      { file: 'assets/musica/felicità.mp3', titolo: 'Felicità', artista: 'Al Bano & Romina Power', start: 0, emoji: '☀️' },
      { file: 'assets/musica/Mariah Carey - All I Want for Christmas Is You (Make My Wish Come True Edition).mp3', titolo: 'All I Want for Christmas Is You', artista: 'Mariah Carey', start: 0, emoji: '🎁' },
      { file: 'assets/musica/white-christmas.mp3', titolo: 'White Christmas', artista: 'Bing Crosby', start: 0, emoji: '⛄' },
      { file: 'assets/musica/Dean Martin - Let It Snow! Let It Snow! Let It Snow!.mp3', titolo: 'Let It Snow! Let It Snow! Let It Snow!', artista: 'Dean Martin', nota: 'valida anche Frank Sinatra', start: 0, emoji: '❄️' },
      { file: 'assets/musica/Ricchi E Poveri - Sara Perche Ti Amo (Testo  Lyrics).mp3', titolo: 'Sarà perché ti amo', artista: 'Ricchi e Poveri', start: 0, emoji: '💃' },
      { file: 'assets/musica/feliz-navidad.mp3', titolo: 'Feliz Navidad', artista: 'José Feliciano', start: 0, emoji: '🎅' },
      { file: 'assets/musica/happy-xmas.mp3', titolo: 'Happy Xmas (War Is Over)', artista: 'John Lennon & Yoko Ono', start: 0, emoji: '🕊️' },
      { file: 'assets/musica/Michael Bublé - Its Beginning To Look A Lot Like Christmas [Official HD Audio].mp3', titolo: 'It\'s Beginning to Look a Lot Like Christmas', artista: 'Michael Bublé', start: 0, emoji: '🎄' },
      { file: 'assets/musica/lanno-che-verra.mp3', titolo: 'L\'anno che verrà', artista: 'Lucio Dalla', start: 0, emoji: '🥂' }
    ]
  },

  /* ---------- GIOCO 2: Trivial Natalizio ---------- */
  game2: {
    sogliaVittoria: 6,   // risposte giuste minime su 10
    secondiTimer: 30,    // timer visivo (non blocca il gioco)
    domande: [
      { cat: '🎬 Film', d: 'Mamma, ho perso l\'aereo: come si chiamano i due ladri della "Banda del Buco"?',
        r: ['Harry e Marv', 'Joe e Frank', 'Ale e Franz', 'Buzz e Woody'], ok: 0,
        fun: 'Erano interpretati da Joe Pesci (Harry) e Daniel Stern (Marv).' },
      { cat: '🚀 Musica', d: 'Quale brano natalizio è stato la prima canzone in assoluto trasmessa dallo spazio, nel 1965?',
        r: ['Silent Night', 'White Christmas', 'Jingle Bells', 'We Wish You a Merry Christmas'], ok: 2,
        fun: 'Gli astronauti della Gemini 6 la suonarono con un\'armonica e dei campanellini portati a bordo di nascosto!' },
      { cat: '🎤 Musica', d: 'Quale record detiene "All I Want for Christmas Is You" di Mariah Carey?',
        r: ['È il singolo più venduto della storia in vinile', 'È la canzone natalizia rimasta più a lungo al n°1 della Billboard Hot 100', 'È l\'unico brano di Natale ad aver vinto il Grammy come disco dell\'anno', 'È il brano con più visualizzazioni su YouTube in 24 ore'], ok: 1,
        fun: 'Uscita nel 1994, è arrivata al n°1 solo nel 2019, 25 anni dopo, e da allora ci torna quasi ogni Natale.' },
      { cat: '🍰 Dolci', d: 'Qual è il dolce natalizio veronese, creato da Domenico Melegatti, a forma di stella a otto punte?',
        r: ['Panettone', 'Pandoro', 'Zelten', 'Panforte'], ok: 1,
        fun: 'Melegatti lo brevettò nel 1894: il nome viene da "pan de oro", il pane d\'oro.' },
      { cat: '🍯 Dolci', d: 'Quale dolce toscano a base di mandorle, miele e spezie veniva preparato dagli speziali di Siena?',
        r: ['Cavallucci', 'Ricciarelli', 'Panforte', 'Buccellato'], ok: 2,
        fun: 'Si racconta che già nel Medioevo i senesi lo portassero con sé come "barretta energetica".' },
      { cat: '🍲 Cucina', d: 'Qual è la pasta ripiena emiliana immancabile nel brodo di cappone il giorno di Natale?',
        r: ['Tortellini', 'Agnolotti', 'Culurgiones', 'Cappelletti romagnoli'], ok: 0,
        fun: 'Eterna sfida: sono nati a Bologna o a Modena? Una leggenda li vuole a Castelfranco Emilia, proprio nel mezzo!' },
      { cat: '🐟 Tradizioni', d: 'Cosa prevede la tradizione sul numero di portate (o pesci) alla cena della Vigilia?',
        r: ['Devono essere sempre in numero pari', 'Un numero dispari (spesso 7 o 9)', 'Esattamente 12, come gli Apostoli', 'Un solo piatto a base di maiale'], ok: 1,
        fun: 'Il numero dispari porta fortuna: famosissima la "cena dei 7 pesci".' },
      { cat: '🥂 Capodanno', d: 'Quale piatto di carne insaccata si mangia con le lenticchie la notte di Capodanno?',
        r: ['Cotechino (o Zampone)', 'Salama da sugo', 'Musetto', 'Soppressata'], ok: 0,
        fun: 'Lo Zampone è di Modena! Le lenticchie, a forma di monetina, porterebbero soldi per tutto l\'anno.' },
      { cat: '🌎 Mondo', d: 'A Caracas, in Venezuela, con quale insolito mezzo si va a messa la mattina presto prima di Natale?',
        r: ['In monociclo', 'Sui pattini a rotelle', 'In skateboard', 'A cavallo'], ok: 1,
        fun: 'Alcune strade vengono chiuse alle auto per lasciar sfrecciare i pattinatori fino alla chiesa!' },
      { cat: '🏘️ Mercatini', d: 'Qual è considerato il mercatino di Natale più antico d\'Europa, documentato già nel 1434?',
        r: ['Christkindelsmärik di Strasburgo', 'Striezelmarkt di Dresda', 'Christkindlesmarkt di Norimberga', 'Mercatino di Vienna'], ok: 1,
        fun: 'Il nome viene da "Striezel", l\'antico nome dello Stollen, il dolce natalizio di Dresda.' }
    ]
  },

  /* ---------- GIOCO 3: Indovina il Mercatino ---------- */
  game3: {
    sogliaVittoria: 6,   // abbinamenti giusti minimi su 10
    // l'ordine qui = numero della cartolina (1..10)
    foto: [
      { file: 'assets/mercatini/mercatino-vienna.jpg',     citta: 'Vienna',     indizio: 'Il Rathaus neogotico e l\'arco di luci del Wiener Christkindlmarkt' },
      { file: 'assets/mercatini/mercatino-colmar.jpg',     citta: 'Colmar',     indizio: 'Le case a graticcio colorate dell\'Alsazia' },
      { file: 'assets/mercatini/mercatino-new-york.jpg',   citta: 'New York',   indizio: 'La pista di pattinaggio e l\'albero del Rockefeller Center' },
      { file: 'assets/mercatini/mercatino-dresda.png',     citta: 'Dresda',     indizio: 'La piramide natalizia e la cupola della Frauenkirche' },
      { file: 'assets/mercatini/mercatino-bolzano.jpg',    citta: 'Bolzano',    indizio: 'Piazza Walther, il Duomo e le montagne' },
      { file: 'assets/mercatini/mercatino-stoccolma.jpg',  citta: 'Stoccolma',  indizio: 'Le case colorate di Stortorget, a Gamla Stan' },
      { file: 'assets/mercatini/mercatino-praga.jpg',      citta: 'Praga',      indizio: 'La Piazza della Città Vecchia vista dall\'alto' },
      { file: 'assets/mercatini/mercatino-colonia.jpg',    citta: 'Colonia',    indizio: 'Le guglie gotiche del Duomo sullo sfondo' },
      { file: 'assets/mercatini/mercatino-londra.jpg',     citta: 'Londra',     indizio: 'Casette di legno e street food in pieno stile londinese' },
      { file: 'assets/mercatini/mercatino-norimberga.jpg', citta: 'Norimberga', indizio: 'La Frauenkirche e le casette a righe bianche e rosse' }
    ]
  },

  /* ---------- PRESENTAZIONE FINALE (durate in secondi) ---------- */
  show: {
    durate: [14, 16, 22, 18, 18, 22, 22, 20, 20, 22, 16, 18, 30]
  }
};
