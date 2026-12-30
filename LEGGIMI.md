# Parcheggi, Via B. Chimirri 27

## Pubblicare su GitHub
1. Apri il repository `turnazione`, poi **Add file > Upload files**.
2. Trascina **tutto il contenuto** di questa cartella (compresa `sorgente`) e premi **Commit changes**.
3. Dopo un paio di minuti l'app è online allo stesso indirizzo di prima.

File vecchi che puoi cancellare: `mappa-posti-numeri.png`, `mappa-posti-numeri.webp`, `mappa-pdf-base.png`, `mobile_override.css`, `via.webp`.

## Collegare Firebase (una volta sola)
Serve perché i nomi cambiati arrivino a tutti. Basta il piano gratuito.
1. Su https://console.firebase.google.com crea un progetto (Analytics non serve).
2. **Firestore Database**: crea il database in modalità produzione, in una località europea.
3. **Firestore > Regole**: incolla il contenuto di `firestore.rules` e pubblica.
4. **Authentication > Metodo di accesso**: attiva **Email/password**.
5. **Authentication > Utenti > Aggiungi utente**: email `gestore@parcheggi-chimirri27.it`, password = la parola d'ordine. L'email non deve esistere davvero.
6. **Impostazioni progetto > Le tue app > Web (</>)**: registra l'app e copia `projectId` e `apiKey` dentro `config.js` (già fatto per il progetto `parcheggi-chimirri27`).

`projectId` e `apiKey` possono stare in un repository pubblico: a proteggere i dati sono le regole e la parola d'ordine.
Per cambiare la parola d'ordine: elimina l'utente in Authentication e ricrealo con la stessa email.

## File
- `data.json`: nomi e posti di partenza. Dopo il primo salvataggio dall'app valgono quelli su Firebase.
- `app.js`: programma pronto. Il codice leggibile è in `sorgente`.
- `sw.js`: apertura veloce e uso senza connessione. **Ogni volta che cambi un file**, aumenta il numero in `VERSIONE`, così i telefoni si aggiornano.
- `3d.html` e `three.module.min.js`: il cortile in 3D. Si caricano solo premendo il pulsante 3D; nomi e turni arrivano dall'app.
- `mappa-1..5.webp`: primavera, estate, autunno, inverno, neve. L'app scarica solo quella che serve.

## Stagioni e meteo
La mappa cambia da sola con la stagione; un'animazione leggera segue il meteo di Catanzaro e si ferma dopo pochi secondi.
Per provarle aggiungi all'indirizzo `?prova=` e una di queste parole: primavera, estate, autunno, inverno, neve, pioggia, nuvole, sole.
Dati meteo: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).

## Icona su iPhone
L'icona è scritta in base64 dentro `index.html` (`apple-touch-icon`): con iOS 27 il telefono non riesce a scaricarla da un indirizzo. Se cambi icona, va sostituita anche lì.
