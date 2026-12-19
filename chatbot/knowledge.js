/*
============================================================
  SERVICE WEBPAGE - UNYX (assistant)
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX

  Ready-made answers (Italian / English), taken from README.md,
  README.it.md and from the behaviour of the dashboard.
  Plain data: edit the texts here, nothing else needs to change.

  - domain: "find" | "use" | "data"
  - label : question shown as a suggestion (empty = answered only
            when typed freely)
  - keys  : lowercase, accent-free word roots; the entry with the
            longest matching roots wins
============================================================
*/

window.UNYX_KB = {

  domains: {
    find: { it: "Trovare un servizio", en: "Find a service" },
    use: { it: "Usare la dashboard", en: "Use the dashboard" },
    data: { it: "Dati e informazioni", en: "Data and information" }
  },

  entries: [

    /* ---------- Find ---------- */

    {
      id: "search", domain: "find",
      label: { it: "Come cerco un servizio?", en: "How do I search for a service?" },
      keys: {
        it: ["cerc", "trova", "ricerc"],
        en: ["search", "find", "look for", "looking"]
      },
      text: {
        it: "Scrivi qui il nome del servizio: ti mostro subito i risultati in primo piano, anche se si trovano nell’altra pagina, e puoi aprirli da lì. Puoi ripristinare la vista tramite l’apposito pulsante o premendo «Termina chat».",
        en: "Type the name of the service here: I show the results in the foreground right away, even if they are on the other page, and you can open them from there. You can restore the view with the dedicated button or by pressing “End chat”."
      }
    },
    {
      id: "restoreview", domain: "find",
      label: { it: "Come ripristino la vista?", en: "How do I restore the view?" },
      keys: {
        it: ["ripristino la vista", "ripristinare la vista", "ripristina la vista", "ripristina vista", "togliere i risultati", "tolgo i risultati", "torno alla vista"],
        en: ["restore the view", "restore view", "remove the results", "clear the results", "back to the full view"]
      },
      text: {
        it: "Con il pannello aperto premi «Termina chat». Con il pannello chiuso compare accanto a UNYX il pulsante «Ripristina vista». I risultati non toccano le tue schede né i tuoi dati.",
        en: "With the panel open press “End chat”. With the panel closed the “Restore view” button appears next to UNYX. The results never touch your cards or your data."
      }
    },
    {
      id: "what", domain: "find",
      label: { it: "Cosa puoi fare?", en: "What can you do?" },
      keys: {
        it: ["cosa puoi", "cosa sai", "aiut", "come funzion"],
        en: ["what can you", "help", "how do you work"]
      },
      text: {
        it: "Cerco i tuoi servizi per nome (mostro i risultati in primo piano, senza toccare le schede) e rispondo a domande sull’uso della dashboard e sui dati. Non modifico schede, impostazioni, dati o codice.",
        en: "I look up your services by name (I show the results in the foreground, without touching the cards) and answer questions about using the dashboard and about your data. I never change cards, settings, data or code."
      }
    },

    /* ---------- Use the dashboard (text guide only) ---------- */

    {
      id: "add", domain: "use",
      label: { it: "Come aggiungo un servizio?", en: "How do I add a service?" },
      keys: {
        it: ["aggiung", "nuovo serv", "inserir", "nuova scheda", "creare un"],
        en: ["add", "new service", "new card", "create a"]
      },
      text: {
        it: "Apri IMPOSTAZIONI e scegli MODIFICA. In ogni sezione compare il riquadro «+ AGGIUNGI SERVIZIO»: lo premi, inserisci nome e indirizzo (e, se vuoi, l’icona) e confermi con AGGIUNGI. Lo fai tu, io non modifico nulla.",
        en: "Open SETTINGS and choose EDIT. Each section shows a “+ ADD SERVICE” tile: press it, enter the name and address (and, if you like, the icon) and confirm with ADD. You do it, I change nothing."
      }
    },
    {
      id: "editdel", domain: "use",
      label: { it: "Come modifico o elimino un servizio?", en: "How do I edit or delete a service?" },
      keys: {
        it: ["modific", "elimin", "cancell", "rinomin", "rimuov", "icona", "matita"],
        en: ["edit", "delete", "remove", "rename", "icon", "pencil"]
      },
      text: {
        it: "In modalità modifica ogni scheda mostra una matita (cambia nome, indirizzo e icona) e una × (elimina, con conferma). Quando hai finito premi FISSA: CONFERMA salva, ANNULLA scarta.",
        en: "In edit mode each card shows a pencil (change name, address and icon) and a × (delete, with confirmation). When you are done press LOCK: CONFIRM saves, CANCEL discards."
      }
    },
    {
      id: "reorder", domain: "use",
      label: { it: "Come riordino le schede?", en: "How do I reorder the cards?" },
      keys: {
        it: ["riordin", "trascin", "sposta", "ordine", "posizion"],
        en: ["reorder", "drag", "move", "order", "position"]
      },
      text: {
        it: "In modalità modifica trascina le schede per riordinarle. La disposizione viene salvata dopo la conferma.",
        en: "In edit mode drag the cards to reorder them. The layout is saved after you confirm."
      }
    },
    {
      id: "lock", domain: "use",
      label: { it: "Come uso FISSA?", en: "How do I use LOCK?" },
      keys: {
        it: ["fissa", "congel"],
        en: ["lock", "freeze"]
      },
      text: {
        it: "In modalità modifica il pulsante IMPOSTAZIONI diventa FISSA. Premilo per concludere: compare «Terminare la modifica?»; CONFERMA salva le modifiche e la disposizione, ANNULLA le scarta.",
        en: "In edit mode the SETTINGS button becomes LOCK. Press it to finish: “END EDITING?” appears; CONFIRM saves the changes and the layout, CANCEL discards them."
      }
    },
    {
      id: "hide", domain: "use",
      label: { it: "Come nascondo un servizio?", en: "How do I hide a service?" },
      keys: {
        it: ["nascond", "nascost", "mostrare", "visibil"],
        en: ["hide", "hidden", "show a", "visib"]
      },
      text: {
        it: "In modalità modifica ogni scheda ha un pulsante di visibilità: lo usi per nasconderla o mostrarla. Poi FISSA e CONFERMA per salvare. Lo fai tu: io non nascondo né mostro schede.",
        en: "In edit mode each card has a visibility button: use it to hide or show the card. Then LOCK and CONFIRM to save. You do it: I never hide or show cards."
      }
    },
    {
      id: "lang", domain: "use",
      label: { it: "Come cambio lingua?", en: "How do I change language?" },
      keys: {
        it: ["lingua", "inglese", "italiano", "language", "english"],
        en: ["language", "english", "italian", "lingua"]
      },
      text: {
        it: "IMPOSTAZIONI > LINGUA passa tra italiano e inglese. Di base segue la lingua del browser (inglese se la lingua del browser non è supportata).",
        en: "SETTINGS > LANGUAGE switches between Italian and English. By default it follows the browser language (English if the browser language is not supported)."
      }
    },
    {
      id: "page", domain: "use",
      label: { it: "Come cambio pagina?", en: "How do I change page?" },
      keys: {
        it: ["cambio pagina", "cambiare pagina", "altra pagina", "freccia", "frecce", "barra di navigazione", "pagina 1", "pagina 2"],
        en: ["change page", "other page", "switch page", "arrow", "navigation bar", "page 1", "page 2"]
      },
      text: {
        it: "La dashboard ha due pagine di servizi. Passi dall’una all’altra con le frecce ◀ ▶ della barra in basso. Se mi scrivi «vai a pagina 2» posso farlo io, dopo la tua conferma.",
        en: "The dashboard has two pages of services. You switch between them with the ◀ ▶ arrows of the bar at the bottom. If you write “go to page 2” I can do it for you, after your confirmation."
      }
    },
    {
      id: "credits", domain: "use", label: { it: "", en: "" },
      keys: {
        it: ["credit", "autore", "versione", "licenza"],
        en: ["credit", "author", "version", "licen"]
      },
      text: {
        it: "Il pulsante CREDITS (accanto a IMPOSTAZIONI) mostra progetto, autore, versione e anno. Il codice è sotto licenza PolyForm Noncommercial 1.0.0.",
        en: "The CREDITS button (next to SETTINGS) shows project, author, version and year. The code is under the PolyForm Noncommercial 1.0.0 license."
      }
    },

    /* ---------- Data and information ---------- */

    {
      id: "saved", domain: "data",
      label: { it: "Dove sono salvati i miei dati?", en: "Where is my data stored?" },
      keys: {
        it: ["salvat", "dati", "database", "indexeddb", "archivi"],
        en: ["saved", "stored", "data", "database", "indexeddb", "storage"]
      },
      text: {
        it: "I tuoi dati restano nel browser (database ServiceWebpageDB). Se apri la dashboard dal server locale vengono salvati anche in file sul PC. Cancellare i dati del sito dal browser li elimina: esporta con regolarità.",
        en: "Your data stays in the browser (database ServiceWebpageDB). If you open the dashboard from the local server it is also saved in files on your PC. Clearing the site data from the browser deletes it: export regularly."
      }
    },
    {
      id: "export", domain: "data",
      label: { it: "Come esporto o importo i dati?", en: "How do I export or import my data?" },
      keys: {
        it: ["esport", "import", "backup", "ripristin", "integra", "sostituisc"],
        en: ["export", "import", "backup", "restore", "merge", "replace"]
      },
      text: {
        it: "IMPOSTAZIONI > ESPORTA / IMPORTA, per ogni pagina (file JSON). L’importazione può INTEGRARE o SOSTITUIRE TUTTO; prima di ogni importazione lo stato precedente è salvato e si ripristina con RIPRISTINA SALVATAGGIO PRECEDENTE. Le esportazioni contengono i tuoi servizi: non pubblicarle.",
        en: "SETTINGS > EXPORT / IMPORT, for each page (JSON file). Import can MERGE or REPLACE ALL; before every import the previous state is saved and can be restored with RESTORE PREVIOUS SAVE. Exports contain your services: do not publish them."
      }
    },
    {
      id: "nerd", domain: "data",
      label: { it: "Cos’è Nerd Stats?", en: "What is Nerd Stats?" },
      keys: {
        it: ["nerd", "stats", "statistic", "cpu", "gpu"],
        en: ["nerd", "stats", "statistic", "cpu", "gpu"]
      },
      text: {
        it: "Nerd Stats è un pannello facoltativo (CPU, RAM, GPU, disco) alimentato da un piccolo server locale. È testato solo su Windows. Si attiva da IMPOSTAZIONI > STATISTICHE PER NERD.",
        en: "Nerd Stats is an optional panel (CPU, RAM, GPU, disk) fed by a small local server. It is tested on Windows only. Turn it on from SETTINGS > NERD STATS."
      }
    },
    {
      id: "project", domain: "data",
      label: { it: "Cos’è questo progetto?", en: "What is this project?" },
      keys: {
        it: ["progetto", "service webpage", "a cosa serve", "che cos", "cos'e"],
        en: ["project", "service webpage", "what is this", "what's this", "what is service"]
      },
      text: {
        it: "Service Webpage è una pagina iniziale personalizzabile in stile cyber, con due pagine di collegamenti ai tuoi servizi. Funziona nel browser, senza account e senza compilazione.",
        en: "Service Webpage is a customizable start page with a cyber-style interface, made of two pages of links to your services. It runs in the browser, with no account and no build step."
      }
    },
    {
      id: "privacy", domain: "data",
      label: { it: "Quali richieste esterne fa?", en: "Which external requests does it make?" },
      keys: {
        it: ["privacy", "google", "font", "favicon", "richieste esterne", "tracci", "analytics"],
        en: ["privacy", "google", "font", "favicon", "external", "track", "analytics"]
      },
      text: {
        it: "Il progetto non ha strumenti di analisi e non invia dati all’autore. Il browser contatta Google per i caratteri (Google Fonts) e per le icone dei servizi che usano il servizio favicon di Google, che rivela a Google il dominio di quei servizi. Con icone locali e caratteri ospitati in locale queste richieste si evitano. Io non invio nulla fuori dal tuo dispositivo.",
        en: "The project has no analytics and sends no data to the author. The browser contacts Google for fonts (Google Fonts) and for service icons that use Google’s favicon service, which reveals the domain of those services to Google. Local icons and self-hosted fonts avoid these requests. I send nothing outside your device."
      }
    },

    /* ---------- Small talk ---------- */

    {
      id: "hello", domain: "", label: { it: "", en: "" },
      keys: { it: ["ciao", "salve", "buongiorno", "buonasera"], en: ["hello", "hi there", "good morning", "good evening", "hey"] },
      text: {
        it: "Ciao! Scrivi il nome di un servizio o scegli un argomento.",
        en: "Hello! Type the name of a service or pick a topic."
      }
    },
    {
      id: "thanks", domain: "", label: { it: "", en: "" },
      keys: { it: ["grazie"], en: ["thank"] },
      text: { it: "Prego!", en: "You’re welcome!" }
    }
  ]
};
