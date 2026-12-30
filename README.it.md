# Service Webpage

[English](README.md)

Start page personalizzabile con interfaccia in stile cyber, composta da due pagine di collegamenti a servizi scelti e aggiunti dall'utente (i collegamenti aggiunti sono raggruppati in sezioni; ogni pagina ha propri servizi e sezioni). Funziona interamente nel browser: nessun server, nessun account, nessuna compilazione.

## Funzioni

- Modalità modifica: aggiunta, modifica, eliminazione e riordino delle schede trascinandole. Il pulsante "FISSA" congela le modifiche: dopo la conferma la disposizione viene salvata.
- Tutti i dati dell'utente sono salvati nel browser (IndexedDB). Il codice contiene solo servizi segnaposto.
- Esportazione e importazione per pagina (JSON). L'importazione può essere eseguita in due modalità: INTEGRA o SOSTITUISCI TUTTO. Prima di ogni importazione lo stato precedente viene salvato internamente e può essere ripristinato dal pannello di importazione tramite la voce RIPRISTINA SALVATAGGIO PRECEDENTE.
- Interfaccia in italiano e in inglese; la lingua segue quella impostata sul browser dell'utente (resta inglese se la lingua del browser non è supportata nel progetto). I servizi segnaposto sono nominati nella lingua dell'interfaccia.
- Controllo dei loghi: quando il logo di un servizio non si carica, la dashboard lo segnala con un pannello al centro dello schermo e ti permette di correggere l'indirizzo di ogni logo, un servizio alla volta. Osserva solo le immagini che le pagine già caricano; non può accorgersi che un logo si carica ma è un'altra immagine.
- Pannello facoltativo "Nerd Stats" (CPU, RAM, GPU, disco) alimentato da un piccolo server locale. Attualmente è stato testato ed è funzionante solo su Windows.
- Disposizione a schermo intero con sette schede visibili per sezione.
- Assistente ASTREON (pulsante rotondo in basso a destra; nella pagina 2 è leggermente rialzato per non coprire i sottotitoli delle sezioni): un assistente personale che ti aiuta a usare la dashboard e a trovare i tuoi servizi. Trova un servizio dal nome, anche da una parte del nome o da poche lettere, senza distinguere maiuscole e spazi, e anche con un errore di battitura (in quel caso lo fa notare); i risultati della pagina 2 prendono il colore della loro colonna; le corrispondenze compaiono dentro la chat e quelle della pagina che stai guardando sono evidenziate anche sulla dashboard, mentre per l'altra pagina un pulsante porta lì dopo la tua conferma. La dashboard resta pienamente utilizzabile: l'evidenziazione sparisce con qualsiasi clic su di essa o con il cambio pagina. ASTREON spiega anche come usare la dashboard e risponde con informazioni integrate nel progetto. Aprirlo chiude il menu delle impostazioni e la finestra dei credits; in modalità modifica non si apre, ma il suo pulsante si può trascinare altrove (la nuova posizione resta quando confermi la fine della modifica e viene scartata se annulli; ogni pagina conserva la propria). Quando la pagina cambia la chat si chiude mantenendo la cronologia, il pulsante scompare durante la transizione e, se la chat era aperta, si riapre all'arrivo. Si può spegnere con l'interruttore «CHATBOT» in **Impostazioni > Opzioni**, oppure chiedendoglielo; può anche accendere o spegnere «Nerd Stats», sempre dopo la tua conferma. Il pannello della chat si sposta tenendo premuta e trascinando l'intestazione, e si alza o si abbassa trascinando la linea di presa nell'intestazione (fino alla sola barra); così i risultati evidenziati restano visibili. Tollera gli errori di battitura anche in frasi intere, risponde in modo breve e naturale e ogni tanto aggiunge un'emoji adatta, mai la stessa due volte di fila. I suggerimenti compaiono solo quando servono, quattro per volta. Il suo codice non fa richieste di rete e non modifica né salva i tuoi dati e le tue schede; conserva, nel browser, solo la posizione del suo pulsante e la scelta acceso/spento (posizione e dimensione del pannello della chat non sono salvate: tornano predefinite quando premi Termina chat). Oltre al cambio pagina, le uniche azioni che può eseguire sono questi due interruttori. Il cambio pagina avviene solo dopo la tua conferma. La ricerca dei servizi richiede la dashboard aperta da un server web locale (ad esempio `http://127.0.0.1:8765/`): le due pagine sono incorporate come frame e il browser permette a ASTREON di leggerne le schede solo quando tutto è caricato dallo stesso indirizzo `http`. Aperta da file (`file://`) il browser blocca questa lettura, quindi ASTREON può rispondere solo alle domande su come funziona la dashboard. La ricerca non è disponibile in modalità modifica.

## Avvio rapido

1. Scarica o copia il repository.
2. Apri `index.html` in un browser basato su Chromium (il progetto è stato testato in modo automatico su Chromium; gli altri browser non sono stati testati).
3. Usa **Impostazioni > Modifica** per sostituire i servizi segnaposto con i tuoi.

Non serve alcuna installazione. La pagina funziona anche da un server web locale, ma non è necessario.

## I tuoi dati

- Tutto ciò che aggiungi resta nel profilo del browser (database IndexedDB `ServiceWebpageDB`). Cancellare i dati del sito li elimina.
- **Esporta con regolarità** (Impostazioni > Opzioni > Esporta). Il file di esportazione è l'unica copia fuori dal browser. Esportazioni e backup contengono l'elenco dei tuoi servizi: non pubblicarli. Il `.gitignore` di questo repository esclude già `service-webpage-page*.json` e `backup-*.json`.
- Gli URL ammessi sono `http`, `https` o indirizzi relativi; le icone sono `http`, `https`, immagini locali (percorso relativo) o immagini incorporate. Gli altri schemi vengono rifiutati in aggiunta, modifica e importazione.

## Dati in un file (facoltativo, con il server locale)

Quando la dashboard è aperta dal server locale (`http://127.0.0.1:8765/`, lo stesso di Nerd Stats), i dati sono salvati anche in file sul PC e non dipendono più dai dati dei siti del browser:

- all'apertura il file viene letto e ripristina lo stato; a ogni modifica il file viene riscritto (circa un secondo dopo);
- un file per pagina (`page1.json`, `page2.json`) nella cartella dei dati, più fino a 30 copie precedenti nella sottocartella `backups` (al massimo una ogni 10 minuti);
- la cartella dei dati è, in ordine: la variabile d'ambiente `SERVICE_WEBPAGE_DATA_DIR`, il valore `data_dir` di `system-monitor/config.json` (copia `config.example.json`), oppure `ServiceWebpageData` nella cartella utente;
- se il server non è raggiungibile compare un avviso e le modifiche restano nel browser finché non torna disponibile; il server non sostituisce mai dati esistenti con uno stato vuoto; un browser senza storia di sincronizzazione (ad esempio dopo la cancellazione dei dati del sito) non scrive nulla finché non ha letto il file, e il server rifiuta le scritture basate su una revisione superata (409): un browser svuotato o una scheda vecchia non possono sovrascrivere dati più recenti;
- quando un'altra scheda o un altro browser salva una versione più recente, la pagina la carica da sola in breve tempo: il server annuncia la modifica su una connessione inattiva che tutto il browser tiene aperta e condivide tra schede e pagine (nessun timer e nessuna richiesta periodica), poi la pagina legge il file e si ricarica. Se stai modificando o scrivendo, l'aggiornamento attende che tu finisca e un avviso lo segnala; se non può essere applicato (server che non risponde, dati non leggibili, spazio del browser esaurito o troppi aggiornamenti ravvicinati) un avviso spiega il motivo e cosa fare. Se due browser hanno cambiato punti diversi, le modifiche vengono unite automaticamente; se hanno cambiato lo stesso punto vince l'ultima salvata e il valore dell'altro browser resta in quel browser sotto `<pagina>_conflictBackup`. Le modifiche fatte a mano direttamente nei file di dati non vengono annunciate. Il contenuto precedente di un browser che ha dovuto essere sostituito dal file resta nel browser sotto `<pagina>_unsyncedBackup`;
- la cartella dei dati non deve trovarsi dentro la cartella della dashboard (il server non si avvia);
- il browser conserva un database separato per ogni indirizzo: la prima volta che usi `http://127.0.0.1:8765/`, importa una volta il tuo export (Impostazioni > Opzioni > Importa).

Installa il server con `system-monitor/install-stats.bat` (Windows, Python 3) e imposta `http://127.0.0.1:8765/` come pagina iniziale del browser. Aperta da file (`file://`) la dashboard funziona come prima, con i dati solo nel browser. Il salvataggio su file è stato provato su Windows (e, con le parti specifiche di Windows simulate, in un ambiente di test Linux); su altri sistemi non è verificato e il server si può avviare a mano con `python system-monitor/stats_server.py`. I file di dati contengono il tuo elenco di servizi: tienili fuori dal repository.

## Nerd Stats (facoltativo, solo Windows)

Il pannello legge `http://127.0.0.1:8765/stats`, servito da `system-monitor/stats_server.py` (Python 3, API di Windows tramite `ctypes`).

- `system-monitor/install-stats.bat` registra un'attività pianificata che avvia il server a ogni accesso a Windows; `uninstall-stats.bat` la rimuove. L'attività esegue lo `stats_server.py` della cartella da cui è stato lanciato lo script: se sposti o rinomini la cartella del progetto, riesegui `install-stats.bat`.
- Il server ascolta solo sull'indirizzo di loopback e accetta le richieste del cruscotto locale (origine `null` per i file, oppure `127.0.0.1` / `localhost`) con intestazione `Host` coerente. Ogni altra origine riceve `403`.
- Si può avviare anche manualmente: `python system-monitor/stats_server.py`.

## Privacy e richieste esterne

Il progetto non ha strumenti di analisi e non invia dati all'autore. Il browser contatta però Google per due motivi:

- i caratteri (Orbitron, Oxanium) caricati da Google Fonts (la richiesta rivela il tuo indirizzo IP a Google);
- le icone dei servizi, quando usano il servizio favicon di Google (`google.com/s2/favicons`), che rivela a Google il dominio di ciascun servizio.

Sostituisci quelle icone con immagini locali e ospita i caratteri in locale, per evitare queste richieste.

## Note di sicurezza

- Nomi, URL e icone digitati o importati vengono validati; i valori letti dall'archivio vengono ricontrollati prima della visualizzazione. I dati dell'utente non vengono mai inseriti come HTML.
- Le pagine comunicano solo con i propri frame; i messaggi di altre origini vengono ignorati.
- La Content Security Policy limita le azioni `object`, `base` e `form`; non viene inviato il referrer.
- Il server locale ascolta solo su `127.0.0.1` (non raggiungibile dalla rete). Controlla l'intestazione `Host` e, per l'API dei dati, l'origine della richiesta (solo la stessa origine, più un'intestazione dedicata per le scritture): le pagine di altri siti non possono leggere né modificare i tuoi dati. Serve solo pagina, stile, script, immagini e font della dashboard (compresa la cartella `chatbot/`), mai export, backup, configurazione o file di dati. I file di dati sono scritti in modo atomico, uno stato vuoto non sostituisce mai dati esistenti e una scrittura basata su una revisione superata viene rifiutata.
- Limite: qualsiasi programma in esecuzione sullo stesso PC, e ogni altro account Windows su di esso, può raggiungere `127.0.0.1:8765` e leggere i dati della dashboard tramite l'API, come un programma eseguito con il tuo account può già leggere i file di dati. Lo stesso vale per le estensioni del browser autorizzate su tutti i siti.

Nessun sistema è privo di difetti. Questo elenco descrive ciò che è stato implementato, non una garanzia.

## Struttura del repository

| Percorso | Contenuto |
|---|---|
| `index.html` | Pagina principale: barra di navigazione, effetti di sfondo, le due pagine incorporate come frame |
| `Page_1/`, `Page_2/` | Le due pagine (HTML, CSS, JavaScript, sfondi) |
| `i18n/` | Selettore di lingua e dizionari italiano / inglese |
| `shared/` | Script degli avvisi e del controllo dei loghi, script che replica i dati della dashboard in un file (usato solo con il server locale) e l'icona della scheda del browser |
| `system-monitor/` | Server locale facoltativo (statistiche, dashboard, file di dati) e script di installazione per Windows |
| `transition/` | Immagine dell'effetto di cambio pagina |
| `chatbot/` | Assistente ASTREON (script, stile, base di conoscenza integrata, icona); caricato da una riga in `index.html` |

## Licenza

Codice: [PolyForm Noncommercial License 1.0.0](LICENSE). Avviso richiesto: Copyright 2026 SOX.
Componenti di terzi e termini delle immagini: vedi [THIRD_PARTY.md](THIRD_PARTY.md).

## Sviluppo assistito da IA

Sviluppato con l'assistenza di strumenti di IA su indicazioni dell'autore. Gli sfondi delle pagine, l'immagine di transizione e l'immagine dell'assistente sono stati creati con strumenti di IA (vedi `THIRD_PARTY.md`).

## Esclusione di responsabilità

- Il software è fornito "così com'è", senza garanzie di alcun tipo, esplicite o implicite, come previsto dalla licenza ("No Liability").
- Nella misura massima consentita dalla legge, l'autore non risponde di alcun danno derivante dall'uso, dalla modifica o dall'impossibilità di usare il software, compresa la perdita di dati. La conservazione di copie dei propri dati è responsabilità dell'utente.
- L'autore non risponde di usi del software illeciti o contrari alla licenza, né di versioni modificate o opere derivate diffuse da terzi.
- L'utente è responsabile dei contenuti che inserisce (nomi, indirizzi, icone), del rispetto delle leggi applicabili e dei termini dei servizi a cui rimanda.
- Nomi, loghi e marchi di terzi appartengono ai rispettivi titolari; non si intende alcuna affiliazione o approvazione.
- ASTREON è il nome dato all'assistente di questo progetto; è un nome creativo e non gli si attribuisce alcun significato. Il progetto non è affiliato, approvato né collegato ad alcuna azienda, prodotto o marchio con un nome simile, e non si rivendica alcun diritto su tali nomi.
- Le immagini generate con strumenti di IA possono somigliare a opere esistenti. L'autore non assicura che non violino diritti di terzi e chi le riutilizza lo fa a proprio rischio.

## Contributi

Segnalazioni e contributi sono benvenuti. Apri una Issue per segnalare un problema o proporre una modifica; le Pull Request sono accettate e possono essere rifiutate. Inviando un contributo confermi di avere il diritto di farlo e accetti che sia distribuito con la licenza del progetto. Non includere dati personali, esportazioni o backup in Issue o Pull Request.

Per segnalare una vulnerabilità di sicurezza non aprire una Issue pubblica: usa "Report a vulnerability" nella scheda Security del repository (segnalazione privata).
