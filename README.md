# 🧹 Il Giro del Mondo delle 3 Befane

Apri **index.html** con Chrome o Edge (doppio clic), premi **F** per lo schermo intero e proietta.
Funziona anche offline: font, mappa e foto sono tutti in locale.

## Da aggiungere
| File | Cosa |
|---|---|
| `assets/video/zio.mp4` | il video dello zio (step "Messaggio segreto") |
| `assets/musica/rise-up.mp3` | la canzone della presentazione finale (riparte da capo se finisce) |
| `assets/musica/white-christmas.mp3` | Bing Crosby – White Christmas (brano 4) |
| `assets/musica/feliz-navidad.mp3` | José Feliciano – Feliz Navidad (brano 7) |
| `assets/musica/happy-xmas.mp3` | John Lennon & Yoko Ono – Happy Xmas (War Is Over) (brano 8) |
| `assets/musica/lanno-che-verra.mp3` | Lucio Dalla – L'anno che verrà (brano 10) |

Si possono cambiare i percorsi in `js/config.js` (sezione `media`).
Per usare un video vero come intro, metti il percorso in `introVideo`.

## Percorso
1. **Intro** animata: "Befane, siete pronte?" + conto alla rovescia
2. **Mappa** → Tappa 1 *Guess the Xmas Track* (Lapponia)
3. Tappa 2 *Trivial Natalizio* (Tokyo)
4. Tappa 3 *Indovina il Mercatino* (Sydney)
5. Tappa 4 *Messaggio segreto*: video dello zio (Isola misteriosa)
6. **🎁 Scopri la destinazione**: il regalo si apre, le befane volano in Brasile, poi parte la presentazione con Rise Up

Dopo ogni gioco le befane volano sulla mappa verso la tappa successiva. Il Brasile non compare mai prima della rivelazione.

## Comandi (premi **H** in qualsiasi momento)
- **→ / Invio**: avanti · **Spazio**: play/pausa · **F**: schermo intero · **M**: effetti sonori on/off
- **Canzoni**: Spazio play/stop (il brano suona intero, lo fermi tu) · R rivela · T titolo · A artista (clic sul tabellone per saltare a un brano)
- **Trivial**: A B C D = risposta data dalle befane
- **Mercatini**: clic su una cartolina per lo zoom, poi trascina (o clicca) la città dall'elenco a destra · ← → cartolina precedente/successiva · Esc chiude · V verifica (tutte insieme)
- **Presentazione**: ← → cambia slide · Spazio pausa

I progressi e i punteggi restano salvati anche se ricarichi la pagina.
Dal pannello **H** puoi saltare a qualsiasi step o azzerare tutto (utile per fare una prova prima della sera).

## Personalizzare
Tutto in `js/config.js`: testi dell'intro, canzoni (con `start` in secondi se vuoi far partire il brano più avanti),
domande, abbinamenti delle cartoline, soglie per vincere, durata di ogni slide.
