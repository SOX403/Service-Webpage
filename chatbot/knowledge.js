/*
============================================================
  SERVICE WEBPAGE - UNYX (assistant)
  Developed by SOX
  © 2026

  Licensed under the PolyForm Noncommercial License 1.0.0
  https://polyformproject.org/licenses/noncommercial/1.0.0
  Required Notice: Copyright 2026 SOX

  Ready-made answers (Italian / English), taken from README.md,
  README.it.md, CHANGELOG.md and from the behaviour of the dashboard.
  Plain data: edit the texts here, nothing else needs to change.

  e(id, domain, label, keysIt, keysEn, textIt, textEn)

  - domain: "find" | "use" | "data" | "" (small talk, no menu)
  - label : [it, en] question shown as a suggestion (null = answered
            only when typed freely)
  - keys  : lowercase, accent-free word roots; the entry with the
            longest matching roots wins. A key starting with "=" must
            be the whole message ("=ok"). Roots of up to 4 letters
            must start a word.
  - text  : one string, or a list of phrasings: UNYX never uses the
            same one twice in a row. Every answer must be true for
            this project: when it is not documented, say so.
============================================================
*/

(function () {
  "use strict";

  function e(id, domain, label, keysIt, keysEn, textIt, textEn) {
    return {
      id: id,
      domain: domain,
      label: { it: label ? label[0] : "", en: label ? label[1] : "" },
      keys: { it: keysIt, en: keysEn },
      text: { it: textIt, en: textEn }
    };
  }

  window.UNYX_KB = {

    domains: {
      find: { it: "Trovare un servizio", en: "Find a service" },
      use: { it: "Usare la dashboard", en: "Use the dashboard" },
      data: { it: "Dati e informazioni", en: "Data and information" }
    },

    entries: [
      e("search", "find",
        ["Come cerco un servizio?", "How do I search for a service?"],
        ["come cerc", "come trov", "cercare un", "ricerca", "dove si trova", "dov'e il servizio", "come filtro", "filtrare"],
        ["how do i search", "how to search", "how do i find", "searching", "where is the service", "how do i filter", "filter the"],
        [
          "Scrivi qui il nome del servizio: ti mostro i risultati nella chat, anche se si trovano nell’altra pagina, e li apri con un clic.",
          "Basta scrivere il nome (anche una parte) di un servizio: lo cerco tra le schede visibili delle due pagine e te lo mostro qui nella chat.",
          "Digita il nome del servizio e lo trovo subito. Se ci sono più corrispondenze te le elenco tutte qui sotto, con la pagina in cui si trovano."
        ],
        [
          "Type the name of the service here: I show the results in the chat, even if they are on the other page, and you open them with one click.",
          "Just type the name (or part of it) of a service: I look it up among the visible cards of both pages and show it here in the chat.",
          "Type the name of the service and I find it right away. If there are several matches I list them all below, with the page they are on."
        ]),

      e("results", "find",
        ["Dove vedo i risultati?", "Where do I see the results?"],
        ["risultat", "elenco dei servizi", "ripristino la vista", "ripristinare la vista", "ripristina la vista", "ripristina vista", "togliere i risultati", "tolgo i risultati", "torno alla vista", "dove li vedo", "sfocat", "oscurat"],
        ["results", "restore the view", "restore view", "remove the results", "clear the results", "back to the full view", "where do i see", "blurred", "dimmed"],
        [
          "I risultati compaiono qui nella chat, sotto la mia risposta. Toccando una riga apri il servizio in una nuova scheda. Finché sono visibili, la dashboard dietro resta oscurata e non si può usare: per tornare alla vista normale premi «Termina chat» oppure, a pannello chiuso, «Ripristina vista». Le tue schede non vengono toccate.",
          "L’elenco dei servizi trovati è qui nella chat, subito dopo il mio messaggio, e la dashboard dietro rimane oscurata e bloccata finché c’è. Per riprendere la vista normale usa «Termina chat», oppure «Ripristina vista» se hai chiuso il pannello. Schede e dati restano come erano."
        ],
        [
          "The results appear here in the chat, under my reply. Tapping a row opens the service in a new tab. While they are visible, the dashboard behind stays dimmed and cannot be used: to go back to the normal view press “End chat” or, with the panel closed, “Restore view”. Your cards are never touched.",
          "The list of services found is right here in the chat, just after my message, and the dashboard behind stays dimmed and locked while it is there. To get the normal view back use “End chat”, or “Restore view” if you closed the panel. Cards and data stay as they were."
        ]),

      e("listall", "find",
        null,
        ["quali servizi ho", "quanti servizi ho", "elencami", "elenco dei miei servizi", "lista dei servizi", "tutti i servizi", "tutti i miei servizi", "mostrami tutto", "mostrami tutti", "che servizi ho", "quanti ne ho"],
        ["which services do i have", "how many services do i have", "list my services", "list of my services", "all services", "all my services", "show me everything", "show me all", "what services do i have"],
        "Non elenco tutti i tuoi servizi: li vedi già nella dashboard, divisi nelle due pagine. Posso invece cercarne uno per nome, oppure un gruppo se scrivi una parola che compare nei loro nomi.",
        "I do not list all your services: you already see them in the dashboard, split across the two pages. I can search one by name instead, or a group if you type a word that appears in their names."),

      e("what", "find",
        ["Cosa puoi fare?", "What can you do?"],
        ["cosa puoi", "cosa sai", "cosa fai", "cosa riesci", "come puoi aiut", "come mi puoi", "come mi aiut", "come puoi esser", "puoi aiutar", "quali azioni", "che azioni", "quali funzioni", "a cosa servi", "a cosa serv", "che cosa sai", "che sai fare", "funzionalita", "le tue funzioni", "come funzioni", "cosa posso chiederti", "cosa posso chiedere"],
        ["what can you", "what do you do", "what are you able", "how can you help", "how do you help", "what actions", "which actions", "what are your functions", "your features", "what are you for", "how do you work", "what can i ask", "what should i ask"],
        [
          "Posso filtrare i servizi in base alle tue richieste e fornirti informazioni sull’uso della dashboard e su come vengono gestiti i dati. Non modifico mai schede, impostazioni, dati o codice.",
          "Cerco i tuoi servizi per nome, ti spiego passo passo come usare la dashboard e rispondo alle domande su dati e privacy. L’unica azione che posso eseguire è cambiare pagina, e solo dopo la tua conferma.",
          "Sono qui per tre cose: trovare un servizio, guidarti nell’uso della dashboard e chiarire come vengono trattati i tuoi dati. Le modifiche le fai tu: io non tocco schede, impostazioni o dati."
        ],
        [
          "I can filter your services according to your requests and give you information about using the dashboard and how your data is handled. I never change cards, settings, data or code.",
          "I look up your services by name, explain step by step how to use the dashboard and answer questions about data and privacy. The only action I can carry out is changing page, and only after your confirmation.",
          "I am here for three things: finding a service, guiding you through the dashboard and clarifying how your data is handled. You make the changes: I do not touch cards, settings or data."
        ]),

      e("who", "",
        null,
        ["chi sei", "come ti chiami", "il tuo nome", "sei un bot", "sei un robot", "sei un'ia", "sei una ia", "sei un ai", "sei umano", "sei una persona", "chi ti ha", "chatgpt", "usi un modello", "sei intelligen", "cos'e unyx", "che cos'e unyx", "cosa e unyx", "cosa sei", "che cosa sei", "a cosa serve unyx", "a cosa serve il chatbot", "cos'e il chatbot"],
        ["who are you", "what is your name", "what's your name", "are you a bot", "are you a robot", "are you an ai", "are you human", "are you a person", "who made you", "who created you", "chatgpt", "do you use a model", "are you intelligent", "what is unyx", "what are you", "what is the chatbot", "what is the assistant"],
        [
          "Sono UNYX, il tuo assistente personale: ti aiuto con la dashboard e con i tuoi servizi. Funziono nel tuo browser con risposte preparate e con la lettura dei nomi delle schede: non uso un modello linguistico né servizi esterni.",
          "Mi chiamo UNYX e sono il tuo assistente personale. Le mie risposte sono scritte nel progetto e la ricerca avviene sulle tue schede, senza inviare nulla fuori dal dispositivo."
        ],
        [
          "I am UNYX, your personal assistant: I help you with the dashboard and with your services. I run in your browser with ready-made answers and by reading the names of the cards: I use no language model and no external service.",
          "My name is UNYX and I am your personal assistant. My answers are written in the project and the search runs on your cards, sending nothing outside the device."
        ]),

      e("cantedit", "",
        null,
        ["puoi modific", "puoi aggiung", "puoi elimin", "puoi cancell", "puoi nascond", "puoi rinomin", "puoi riordin", "puoi spost", "puoi creare", "puoi importar", "puoi esportar", "puoi cambiare le", "puoi toccare", "modifichi tu", "aggiungi tu", "elimini tu", "fallo tu", "fammelo tu", "fai tu", "puoi farlo tu", "puoi farlo per me", "lo fai tu", "mi modifichi", "mi aggiungi", "mi elimini", "mi cancelli", "mi nascondi", "cambiami", "aggiungimi", "eliminami", "cancellami", "nascondimi", "modificami"],
        ["can you edit", "can you add", "can you delete", "can you remove", "can you hide", "can you rename", "can you reorder", "can you move", "can you create", "can you import", "can you export", "can you change the", "can you touch", "do it for me", "you do it", "edit it for me", "add it for me", "delete it for me", "change it for me", "hide it for me"],
        [
          "No: non modifico mai schede, impostazioni, dati o codice. Ti spiego i passaggi e li esegui tu: chiedimi «come aggiungo un servizio» (o modifico, elimino, riordino, nascondo) e ti guido.",
          "Le modifiche le fai tu, io ti guido soltanto: non aggiungo, cambio, elimino né nascondo nulla. Dimmi cosa vuoi fare (per esempio «come riordino le schede») e ti spiego i passaggi."
        ],
        [
          "No: I never change cards, settings, data or code. I explain the steps and you carry them out: ask me “how do I add a service” (or edit, delete, reorder, hide) and I guide you.",
          "You make the changes, I only guide you: I do not add, change, delete or hide anything. Tell me what you want to do (for example “how do I reorder the cards”) and I explain the steps."
        ]),

      e("actions", "",
        null,
        ["azioni sensibili", "azioni sulla", "azione sulla", "fare azioni", "fai azioni", "eseguire azioni", "esegui azioni", "puoi condurre", "puoi eseguire", "puoi agire", "puoi fare azioni", "puoi controllare la dashboard", "puoi usare la dashboard", "puoi usare tu", "puoi comandare", "operazioni sulla", "puoi fare qualcosa sulla", "cosa puoi fare sulla", "comandi"],
        ["sensitive actions", "actions on the dashboard", "action on the dashboard", "do actions", "perform actions", "carry out actions", "can you act", "can you control the dashboard", "can you use the dashboard", "commands", "operations on the", "what can you do on the"],
        [
          "Sulla dashboard posso fare una sola cosa: cambiare pagina, e solo se me lo chiedi (per esempio «vai a pagina 2») e dopo la tua conferma. Modifiche, importazioni e impostazioni restano sotto il tuo controllo: io non le eseguo.",
          "L’unica azione che posso eseguire è il cambio di pagina, su tua richiesta e con una conferma che spiega l’effetto. Per il resto non intervengo: né su schede, né su impostazioni, né sui dati."
        ],
        [
          "On the dashboard I can do only one thing: change page, and only if you ask me (for example “go to page 2”) and after your confirmation. Edits, imports and settings stay under your control: I do not carry them out.",
          "The only action I can carry out is the page change, on your request and with a confirmation that explains the effect. For the rest I do not intervene: not on cards, not on settings, not on data."
        ]),

      e("openservice", "",
        null,
        ["puoi aprire", "aprire un servizio", "apri un servizio", "aprimi un servizio", "puoi lanciare", "avvia un servizio"],
        ["can you open", "open a service", "open the service", "launch a service"],
        [
          "Scrivi il nome del servizio: nei risultati ogni riga è un collegamento e un clic lo apre in una nuova scheda. Aprirlo al posto tuo non rientra in ciò che faccio.",
          "Te lo trovo io, lo apri tu: cerca il nome e, nell’elenco che compare nella chat, clicca la riga del servizio per aprirlo in una nuova scheda."
        ],
        [
          "Type the name of the service: in the results each row is a link and one click opens it in a new tab. Opening it for you is not something I do.",
          "I find it, you open it: search the name and, in the list that appears in the chat, click the service row to open it in a new tab."
        ]),

      e("sees", "",
        null,
        ["cosa leggi", "cosa vedi", "cosa guardi", "leggi i miei", "vedi i miei", "puoi vedere", "puoi leggere", "accesso ai miei", "accedi ai miei", "spii", "invii dati", "mandi dati", "invii i miei", "mandi i miei", "registri", "memorizzi", "salvi la chat", "salvi le conversazioni", "salvi i messaggi", "conversazione salvata", "i miei messaggi", "dove vanno le mie", "tracci", "mi spiate", "mi spii", "ci spiate", "ci spii", "mi controlli", "mi sorvegli"],
        ["what do you read", "what do you see", "what do you look at", "read my", "see my", "can you see", "can you read", "access to my", "spy", "send data", "do you send", "do you record", "do you store", "save the chat", "save the conversation", "save my messages", "conversation saved", "my messages", "where do my", "do you track", "are you spying", "do you spy", "are you watching me", "do you monitor"],
        [
          "Leggo i nomi, le sezioni e gli indirizzi delle schede visibili per poterle cercare, e non le modifico. Non invio nulla fuori dal tuo dispositivo: non faccio richieste di rete e la conversazione resta nella pagina finché non premi «Termina chat» o la ricarichi.",
          "Per cercare leggo nome, sezione e indirizzo delle schede visibili; non le cambio e non le invio da nessuna parte. La chat vive solo nella pagina: si cancella con «Termina chat» o ricaricando."
        ],
        [
          "I read the names, sections and addresses of the visible cards so I can search them, and I do not change them. I send nothing outside your device: I make no network requests and the conversation stays in the page until you press “End chat” or reload it.",
          "To search I read name, section and address of the visible cards; I do not change them and I do not send them anywhere. The chat lives only in the page: it is cleared with “End chat” or by reloading."
        ]),

      e("learns", "",
        null,
        ["impari", "ti ricordi", "ricordi le", "migliori", "addestr", "ti aggiorn", "come rispondi", "da dove prendi", "dove trovi le risposte", "come fai a sapere", "ricordarti", "ricordarmi", "ricordi di me", "ti ricorderai"],
        ["do you learn", "do you remember", "do you improve", "trained", "do you update", "how do you answer", "where do you get", "how do you know", "remember me", "will you remember"],
        [
          "No, non imparo dalle conversazioni e non conservo nulla da una volta all’altra. Le mie risposte sono preparate in anticipo e cambiano soltanto quando vengono aggiornate nel progetto.",
          "Non apprendo: rispondo con testi preparati e, per i servizi, leggo le tue schede nel momento in cui me lo chiedi. Nulla viene ricordato dopo che chiudi la chat."
        ],
        [
          "No, I do not learn from conversations and I keep nothing from one time to the next. My answers are prepared in advance and change only when they are updated in the project.",
          "I do not learn: I answer with prepared texts and, for services, I read your cards at the moment you ask. Nothing is remembered once you close the chat."
        ]),

      e("langs", "",
        null,
        ["che lingue parli", "parli inglese", "parli italiano", "in che lingua", "rispondi in inglese", "rispondi in italiano", "parla inglese", "parla italiano"],
        ["what languages", "do you speak", "speak english", "speak italian", "which language", "answer in italian", "answer in english"],
        "Parlo italiano e inglese e seguo la lingua della dashboard: la cambi dalle impostazioni, alla voce Lingua, e io mi adeguo subito.",
        "I speak Italian and English and follow the language of the dashboard: you change it in the settings, under Language, and I adapt right away."),

      e("needhttp", "",
        null,
        ["la ricerca non funziona", "non funziona la ricerca", "non trovi nulla", "non riesci a leggere", "non legge le schede", "non vede le schede", "non trova nessun servizio", "perche non cerchi", "perche non trovi", "file://", "da file"],
        ["search does not work", "search doesn't work", "you find nothing", "cannot read the cards", "can't read the cards", "does not see the cards", "why don't you find", "why do you not find", "from a file"],
        "Per leggere le schede ho bisogno che la dashboard sia aperta dal suo server locale e non direttamente dal file: altrimenti il browser non mi permette di guardare dentro le pagine. In quel caso la ricerca non è disponibile, ma posso comunque rispondere alle domande sull’uso. Se invece stai modificando le schede, termina prima la modifica e poi cerco.",
        "To read the cards I need the dashboard to be opened from its local server and not directly from the file: otherwise the browser does not let me look inside the pages. In that case the search is not available, but I can still answer questions about how to use it. If you are editing the cards instead, finish the editing first and then I search."),

      e("movebutton", "use",
        ["Come sposto il pulsante di UNYX?", "How do I move the UNYX button?"],
        ["sposto unyx", "spostare unyx", "sposto il pulsante", "spostare il pulsante", "sposto il chatbot", "spostare il chatbot", "muovere unyx", "muovere il pulsante", "trascinare unyx", "trascinare il pulsante", "posizione di unyx", "posizione del chatbot", "posizione del pulsante", "cambiare posizione", "cambio posizione", "pulsante copre", "il pulsante e in mezzo", "il pulsante da fastidio"],
        ["move unyx", "move the button", "move the chatbot", "drag unyx", "drag the button", "position of unyx", "position of the chatbot", "position of the button", "change position", "button is in the way", "button covers"],
        [
          "Entra in Modifica dalle impostazioni: il mio pulsante si circonda di un contorno tratteggiato e puoi trascinarlo dove preferisci, tenendo premuto con il mouse. La nuova posizione si salva quando concludi la modifica con Fissa e Conferma; con Annulla torna quella di prima. Ogni pagina ricorda la propria posizione.",
          "Per spostarmi passa in modalità modifica, poi tieni premuto sul mio pulsante e trascinalo. Quando termini con Fissa e confermi, la posizione resta; se annulli, torna dov’era. La pagina 1 e la pagina 2 hanno ciascuna la propria posizione."
        ],
        [
          "Enter Edit from the settings: my button gets a dashed outline and you can drag it wherever you like, holding down the mouse button. The new position is saved when you finish editing with Lock and Confirm; with Cancel it goes back to the previous one. Each page remembers its own position.",
          "To move me switch to edit mode, then press and hold on my button and drag it. When you finish with Lock and confirm, the position stays; if you cancel, it goes back where it was. Page 1 and page 2 each have their own position."
        ]),

      e("endchat", "use",
        ["Come chiudo o ricomincio la chat?", "How do I close or restart the chat?"],
        ["termina chat", "nuova chat", "chiudo la chat", "chiudere la chat", "cancello la chat", "cancellare la chat", "ricomincio", "ricominciare", "azzero", "ripartire da capo", "chiudere unyx", "chiudo unyx"],
        ["end chat", "new chat", "close the chat", "clear the chat", "delete the chat", "start over", "restart the chat", "reset the chat", "close unyx"],
        [
          "«Termina chat» (il pulsante rosso sopra la riga di scrittura) cancella la conversazione e chiude il pannello: alla prossima apertura la chat riparte da capo. Se chiudi solo con l’icona, con Esc o con un clic vicino al pannello, la conversazione resta.",
          "Per ricominciare premi «Termina chat»: la chat viene azzerata e il pannello si chiude. Chiudere con l’icona, con Esc o cliccando accanto al pannello, invece, conserva la conversazione."
        ],
        [
          "“End chat” (the red button above the input row) clears the conversation and closes the panel: the next time you open it the chat starts over. If you close only with the icon, with Esc or with a click next to the panel, the conversation stays.",
          "To start over press “End chat”: the chat is cleared and the panel closes. Closing with the icon, with Esc or by clicking next to the panel keeps the conversation instead."
        ]),

      e("howworks", "use",
        ["Come funziona la dashboard?", "How does the dashboard work?"],
        ["come funziona la dashboard", "come funziona la pagina", "come si usa", "come uso la dashboard", "come usare la dashboard", "spiegami la dashboard", "guida alla dashboard", "come funziona tutto", "panoramica", "tutorial"],
        ["how does the dashboard work", "how does the page work", "how do i use the dashboard", "how to use the dashboard", "explain the dashboard", "dashboard guide", "overview", "tutorial", "how does it all work"],
        [
          "La dashboard è una pagina iniziale con due pagine di collegamenti ai tuoi servizi, raggruppati in sezioni. Per cambiarla entri in Modifica dalle impostazioni: aggiungi, modifichi, elimini, nascondi e riordini le schede, poi salvi con Fissa. Puoi anche esportare e importare i dati, cambiare lingua e, se vuoi, attivare le statistiche del computer. Dimmi cosa vuoi fare e ti spiego i passaggi.",
          "In breve: hai due pagine di servizi, che apri con un clic sulle schede. Dalle impostazioni puoi modificarle, salvare con Fissa, esportare e importare i dati e cambiare lingua. Io ti aiuto a trovare un servizio e a capire come si fa ogni cosa."
        ],
        [
          "The dashboard is a start page with two pages of links to your services, grouped in sections. To change it you enter Edit from the settings: you add, change, delete, hide and reorder the cards, then save with Lock. You can also export and import your data, change language and, if you like, turn on the computer statistics. Tell me what you want to do and I explain the steps.",
          "In short: you have two pages of services, which you open with a click on the cards. From the settings you can edit them, save with Lock, export and import the data and change language. I help you find a service and understand how to do each thing."
        ]),

      e("sectionsedit", "use",
        null,
        ["nuova sezione", "creare una sezione", "creo una sezione", "aggiungere una sezione", "aggiungo una sezione", "rinomino una sezione", "rinominare una sezione", "rinominare le sezioni", "cambiare nome alla sezione", "eliminare una sezione", "elimino una sezione", "spostare una sezione", "riordinare le sezioni", "una nuova sezione", "creare una nuova sezione", "creo una nuova sezione", "aggiungere una nuova sezione", "aggiungo una nuova sezione", "come creo una sezione", "come creare una sezione", "come aggiungo una sezione"],
        ["new section", "create a section", "add a section", "rename a section", "rename the sections", "delete a section", "remove a section", "move a section", "reorder the sections", "a new section", "create a new section", "add a new section"],
        "Sulla gestione delle sezioni (crearle, rinominarle, eliminarle o spostarle) non ho informazioni sufficienti: le istruzioni che conosco riguardano le schede dei servizi.",
        "About managing sections (creating, renaming, deleting or moving them) I do not have enough information: the instructions I know concern the service cards."),

      e("add", "use",
        ["Come aggiungo un servizio?", "How do I add a service?"],
        ["aggiung", "nuovo serv", "inserir", "nuova scheda", "creare un", "creo un", "come creo", "nuovo collegamento", "nuovo link", "metto un", "mettere un"],
        ["add a", "add the", "how do i add", "how to add", "new service", "new card", "create a", "new link", "put a", "insert a"],
        [
          "Apri le impostazioni e scegli Modifica. In ogni sezione c’è il riquadro per aggiungere un servizio: lo premi, scrivi nome, indirizzo e logo (sono tutti e tre richiesti) e confermi con Aggiungi. Alla fine premi Fissa per salvare. Lo fai tu, io non modifico nulla.",
          "Per aggiungere un servizio entra in Modifica dalle impostazioni, poi usa il riquadro di aggiunta nella sezione che preferisci: inserisci nome, indirizzo e logo e premi Aggiungi. Quando hai finito conferma con Fissa."
        ],
        [
          "Open the settings and choose Edit. Each section has a tile to add a service: press it, type name, address and logo (all three are required) and confirm with Add. At the end press Lock to save. You do it, I change nothing.",
          "To add a service enter Edit from the settings, then use the add tile in the section you prefer: enter name, address and logo and press Add. When you are done confirm with Lock."
        ]),

      e("editdel", "use",
        ["Come modifico o elimino un servizio?", "How do I edit or delete a service?"],
        ["modific", "elimin", "cancell", "rinomin", "rimuov", "icona", "matita", "togliere un", "tolgo un", "cambiare il nome", "cambio il nome", "cambiare l'indirizzo", "cambio l'indirizzo", "la croce", "cosa fa la matita", "cosa fa la x", "la x"],
        ["edit a", "edit the", "delete", "remove", "rename", "icon", "pencil", "change the name", "change the address", "get rid of", "the cross", "what does the pencil", "what does the x"],
        [
          "Dalle impostazioni scegli Modifica: su ogni scheda compaiono una matita, per cambiare nome, indirizzo e icona, e una croce per eliminarla, con richiesta di conferma. Quando hai finito premi Fissa.",
          "Entra in Modifica dalle impostazioni: ogni scheda ti offre la matita per cambiarla e la croce per eliminarla (ti verrà chiesto di confermare). Chiudi con Fissa."
        ],
        [
          "From the settings choose Edit: each card shows a pencil, to change name, address and icon, and a cross to delete it, with a confirmation request. When you are done press Lock.",
          "Enter Edit from the settings: each card offers the pencil to change it and the cross to delete it (you will be asked to confirm). Finish with Lock."
        ]),

      e("reorder", "use",
        ["Come riordino le schede?", "How do I reorder the cards?"],
        ["riordin", "trascin", "sposta", "ordine", "posizion", "cambiare l'ordine", "cambio l'ordine", "mettere in ordine"],
        ["reorder", "drag", "move", "order", "position", "rearrange", "sort the cards"],
        [
          "Entra in Modifica dalle impostazioni e trascina le schede dove vuoi. La nuova disposizione viene salvata quando confermi.",
          "Per riordinare le schede passa in modalità modifica e trascinale nella posizione che preferisci; quando confermi, la disposizione viene salvata."
        ],
        [
          "Enter Edit from the settings and drag the cards where you want them. The new layout is saved when you confirm.",
          "To reorder the cards switch to edit mode and drag them to the position you prefer; when you confirm, the layout is saved."
        ]),

      e("editmode", "use",
        null,
        ["modalita modifica", "entro in modifica", "entrare in modifica", "avvio la modifica", "avviare la modifica", "uscire dalla modifica", "esco dalla modifica", "cosa e la modifica", "cos'e la modifica"],
        ["edit mode", "enter edit", "start editing", "leave edit", "exit edit", "what is edit"],
        "Apri le impostazioni e scegli Modifica: sulle schede compaiono matita, croce e pulsante di visibilità, e puoi trascinarle; in questa modalità puoi anche spostare il mio pulsante. Per uscire premi Fissa, che prende il posto del pulsante Impostazioni, e conferma o annulla. Finché sei in modifica non cerco servizi e non cambio pagina.",
        "Open the settings and choose Edit: the cards show a pencil, a cross and a visibility button, and you can drag them; in this mode you can also move my button. To leave press Lock, which takes the place of the Settings button, and confirm or cancel. While you are editing I do not search services and do not change page."),

      e("lock", "use",
        ["Come uso FISSA?", "How do I use LOCK?"],
        ["fissa", "congel", "salvare le modifiche", "salvo le modifiche", "annullare le modifiche", "annullo le modifiche", "scartare le modifiche", "scarto le modifiche", "conferma le modifiche"],
        ["lock", "freeze", "save the changes", "save my changes", "cancel the changes", "discard the changes", "undo the changes"],
        [
          "Quando hai finito di modificare premi Fissa: ti viene chiesto se terminare la modifica. Confermando salvi cambiamenti e disposizione, annullando li scarti.",
          "Fissa chiude la modifica: lo premi e scegli se salvare tutto, con Conferma, oppure scartare i cambiamenti, con Annulla."
        ],
        [
          "When you have finished editing press Lock: you are asked whether to end the editing. By confirming you save changes and layout, by cancelling you discard them.",
          "Lock ends the editing: you press it and choose whether to save everything, with Confirm, or to discard the changes, with Cancel."
        ]),

      e("hide", "use",
        ["Come nascondo un servizio?", "How do I hide a service?"],
        ["nascond", "nascost", "mostrare", "visibil", "rendere invisibile", "far sparire", "servizio nascosto", "scheda nascosta", "schede nascoste", "servizi nascosti"],
        ["hide", "hidden", "show a", "visib", "make invisible", "make it disappear", "hidden service", "hidden card", "hidden cards", "hidden services"],
        [
          "In modalità modifica ogni scheda ha un pulsante di visibilità: lo usi per nasconderla o mostrarla, poi salvi con Fissa. Lo fai tu: io non nascondo né mostro schede. Le schede nascoste non compaiono nelle mie ricerche.",
          "Entra in Modifica e usa il pulsante di visibilità della scheda per nasconderla o farla riapparire, poi conferma con Fissa. Una scheda nascosta non viene trovata dalla mia ricerca."
        ],
        [
          "In edit mode each card has a visibility button: you use it to hide or show it, then save with Lock. You do it: I never hide or show cards. Hidden cards do not appear in my searches.",
          "Enter Edit and use the card’s visibility button to hide it or make it reappear, then confirm with Lock. A hidden card is not found by my search."
        ]),

      e("lang", "use",
        ["Come cambio lingua?", "How do I change language?"],
        ["lingua", "inglese", "italiano", "tradurre la", "tradurre l'interfaccia"],
        ["language", "english", "italian", "translate the"],
        [
          "Dalle impostazioni scegli Lingua per passare da italiano a inglese e viceversa. All’inizio la dashboard usa la lingua del browser, e l’inglese se non è supportata.",
          "La lingua si cambia dalle impostazioni, alla voce Lingua. Di partenza segue quella del browser; se non è tra quelle previste, usa l’inglese."
        ],
        [
          "From the settings choose Language to switch between Italian and English. At first the dashboard uses the browser language, and English if it is not supported.",
          "The language is changed from the settings, under Language. It starts from the browser language; if that is not one of those available, it uses English."
        ]),

      e("page", "use",
        ["Come cambio pagina?", "How do I change page?"],
        ["cambio pagina", "cambiare pagina", "altra pagina", "freccia", "frecce", "barra di navigazione", "pagina 1", "pagina 2", "quante pagine", "due pagine", "passare all'altra", "seconda pagina", "prima pagina", "vado alla", "vado a pagina", "passo alla", "passo a pagina"],
        ["change page", "other page", "switch page", "arrow", "navigation bar", "page 1", "page 2", "how many pages", "two pages", "second page", "first page", "go to the", "move to the"],
        [
          "La dashboard ha due pagine di servizi. Passi dall’una all’altra con le frecce della barra in basso. Se mi scrivi «vai a pagina 2» lo faccio io, dopo la tua conferma.",
          "Le pagine sono due, ciascuna con i propri servizi e le proprie sezioni. Per spostarti usa le frecce in basso, oppure scrivimi «vai a pagina 1» o «vai a pagina 2» e ti chiedo conferma."
        ],
        [
          "The dashboard has two pages of services. You move between them with the arrows of the bar at the bottom. If you write “go to page 2” I do it for you, after your confirmation.",
          "There are two pages, each with its own services and sections. To move use the arrows at the bottom, or write “go to page 1” or “go to page 2” and I ask you to confirm."
        ]),

      e("settings", "use",
        null,
        ["impostazioni", "ingranaggio", "dove sono le impost", "apro le impost", "menu"],
        ["settings", "gear", "where are the settings", "open the settings", "menu"],
        "Il pulsante Impostazioni, con l’ingranaggio, apre un menu con Modifica, Esporta e Importa, Lingua e Statistiche per nerd. Accanto c’è Credits. Il menu si chiude cliccando nello spazio vuoto lì intorno, e anche quando apri me.",
        "The Settings button, with the gear, opens a menu with Edit, Export and Import, Language and Nerd Stats. Credits is next to it. The menu closes by clicking in the empty space around it, and also when you open me."),

      e("sections", "use",
        null,
        ["sezione", "sezioni", "categori", "gruppi", "quante schede", "sette schede", "schede per"],
        ["section", "categor", "groups", "how many cards", "seven cards", "cards per"],
        "I servizi sono raggruppati in sezioni, e ogni pagina ha i propri servizi e le proprie sezioni. A schermo intero ogni sezione mostra sette schede.",
        "Services are grouped in sections, and each page has its own services and sections. Full screen, each section shows seven cards."),

      e("icons", "use",
        null,
        ["icona personalizzata", "personalizzare l'icona", "cambiare icona", "cambiare le icone", "cambio l'icona", "cambio le icone", "mettere un'icona", "metto un'icona", "scegliere l'icona", "scelgo l'icona", "immagine per il servizio", "icona del servizio"],
        ["custom icon", "customize the icon", "change the icon", "change the icons", "put an icon", "choose the icon", "image for the service", "icon of the service"],
        "Il logo di un servizio è un campo richiesto quando lo aggiungi, e lo cambi dopo con la matita in modalità modifica. Puoi indicare un indirizzo web che restituisce direttamente l’icona, per esempio quello del servizio di icone di Google, oppure un’immagine del progetto con il suo percorso relativo. Altri tipi di indirizzo vengono rifiutati.",
        "A service’s logo is a required field when you add it, and you change it afterwards with the pencil in edit mode. You can give a web address that directly returns the icon, for example one from Google’s icon service, or an image of the project with its relative path. Other kinds of address are refused."),

      e("urls", "use",
        null,
        ["icone", "indirizzi accett", "url accett", "indirizzo valido", "link valid", "quali indirizzi", "che indirizzi", "schema", "https", "http", "immagine incorporata", "icona locale"],
        ["icons", "accepted addresses", "accepted urls", "valid address", "valid link", "which addresses", "scheme", "https", "http", "embedded image", "local icon"],
        "Puoi usare indirizzi web normali (che iniziano con http o https) oppure indirizzi relativi. Per le icone vanno bene anche immagini locali o incorporate. Qualsiasi altro tipo di indirizzo viene rifiutato quando aggiungi, modifichi o importi.",
        "You can use normal web addresses (starting with http or https) or relative addresses. For icons, local or embedded images also work. Any other kind of address is refused when you add, edit or import."),

      e("placeholder", "use",
        null,
        ["servizi di esempio", "servizi segnaposto", "segnaposto", "placeholder", "servizi gia presenti", "servizi preimpostati", "perche ci sono dei servizi", "sostituire i servizi"],
        ["example services", "placeholder", "preset services", "services already there", "replace the services"],
        "Quelli che trovi all’inizio sono servizi di esempio, con il nome nella lingua dell’interfaccia. Li sostituisci con i tuoi dalle impostazioni, in Modifica.",
        "The ones you find at the start are example services, named in the interface language. You replace them with your own from the settings, in Edit."),

      e("credits", "use",
        null,
        ["credit", "autore", "versione", "chi ha creato", "chi ha fatto", "chi ha sviluppato", "sviluppatore", "creatore", "changelog", "novita", "di nuovo", "ultimo aggiornamento", "ultima versione", "aggiornament", "chi l'ha creat", "chi l'ha fatt", "chi l'ha sviluppat", "chi lo ha creato", "chi lo ha fatto", "chi lo ha sviluppato", "chi ha realizzato"],
        ["credit", "author", "version", "who created", "who made", "who developed", "developer", "creator", "changelog", "what's new", "what's new", "what is new", "latest update", "latest version", "update", "who created it", "who made it", "who developed it", "who built it"],
        "Il pulsante Credits, accanto a Impostazioni, mostra progetto, autore, versione e anno. Il progetto è di SOX; le novità di ogni versione sono raccolte nel registro delle modifiche del progetto.",
        "The Credits button, next to Settings, shows project, author, version and year. The project is by SOX; what is new in each version is collected in the project’s change log."),

      e("shortcuts", "use",
        null,
        ["scorciatoie", "scorciatoia", "tasti rapidi", "tastiera", "tasto esc"],
        ["shortcut", "keyboard", "hotkey", "esc key"],
        "Con il mio pannello aperto, il tasto Esc lo chiude. Sulle altre scorciatoie da tastiera della dashboard non ho informazioni sufficienti.",
        "With my panel open, the Esc key closes it. About other keyboard shortcuts of the dashboard I do not have enough information."),

      e("transition", "use",
        null,
        ["effetto", "animazione", "transizione", "sfondo", "sfondi"],
        ["effect", "animation", "transition", "background"],
        "Il passaggio da una pagina all’altra ha un effetto di transizione con un’immagine dedicata. Gli sfondi delle pagine e quell’immagine sono stati creati con strumenti di intelligenza artificiale.",
        "Switching from one page to the other has a transition effect with a dedicated image. The page backgrounds and that image were created with artificial intelligence tools."),

      e("saved", "data",
        ["Dove sono salvati i miei dati?", "Where is my data stored?"],
        ["salvat", "dati", "database", "indexeddb", "archivi", "dove finiscono", "dove restano", "dove tieni"],
        ["saved", "stored", "data", "database", "indexeddb", "storage", "where does it go", "where do they stay"],
        [
          "I tuoi dati restano nel browser, in uno spazio riservato alla dashboard. Se la apri dal server locale vengono salvati anche in file sul tuo computer. Cancellare i dati del sito dal browser elimina la copia nel browser, quindi conviene esportare con regolarità.",
          "Tutto ciò che aggiungi vive nel profilo del tuo browser. Con il server locale viene anche scritto in file sul computer. Svuotare i dati del sito cancella la copia nel browser: per questo ti consiglio di esportare ogni tanto."
        ],
        [
          "Your data stays in the browser, in a space reserved for the dashboard. If you open it from the local server it is also saved in files on your computer. Clearing the site data from the browser deletes the copy in the browser, so it is wise to export regularly.",
          "Everything you add lives in your browser profile. With the local server it is also written to files on your computer. Clearing the site data deletes the copy in the browser: that is why I suggest exporting now and then."
        ]),

      e("export", "data",
        ["Come esporto o importo i dati?", "How do I export or import my data?"],
        ["esport", "import", "backup", "copia di sicurezza", "copie di sicurezza", "integra", "sostituisc", "merge"],
        ["export", "import", "backup", "restore", "merge", "replace"],
        [
          "Dal menu Impostazioni puoi esportare e importare i dati, una pagina alla volta. Quando importi scegli se integrare i dati con quelli presenti o sostituire tutto. Prima di ogni importazione la dashboard conserva lo stato precedente, così puoi tornare indietro. Il file esportato contiene l’elenco dei tuoi servizi: tienilo al sicuro e non pubblicarlo.",
          "Esporti e importi dal menu Impostazioni, pagina per pagina. In importazione decidi se unire i nuovi dati a quelli esistenti oppure sostituire tutto. L’esportazione contiene l’elenco dei tuoi servizi, quindi conservala con cura e non condividerla pubblicamente."
        ],
        [
          "From the Settings menu you can export and import your data, one page at a time. When you import you choose whether to merge the data with the existing one or to replace everything. Before every import the dashboard keeps the previous state, so you can go back. The exported file contains your list of services: keep it safe and do not publish it.",
          "You export and import from the Settings menu, page by page. On import you decide whether to merge the new data with the existing data or to replace everything. The export contains your list of services, so keep it carefully and do not share it publicly."
        ]),

      e("merge", "data",
        null,
        ["cos'e il merge", "differenza tra integra", "integrare o sostituire", "integra e sostituisc", "cosa significa integra", "cosa significa sostituisc", "sostituire tutto", "unire i dati", "unire le esportazioni"],
        ["what is merge", "difference between merge", "merge or replace", "merge and replace", "what does merge mean", "what does replace", "replace all", "combine the data"],
        "Integrare aggiunge soltanto i servizi che mancano nella pagina; se uno esiste già con valori diversi puoi scegliere se aggiornarlo con quelli del file. Sostituire tutto rimpiazza la configurazione attuale della pagina con quella del file. Importazione ed esportazione valgono una pagina alla volta, e prima di ogni importazione la dashboard conserva lo stato precedente, così puoi tornare indietro.",
        "Merging adds only the services that are missing from the page; if one already exists with different values you can choose whether to update it with those of the file. Replacing everything swaps the page’s current configuration with that of the file. Import and export work one page at a time, and before every import the dashboard keeps the previous state, so you can go back."),

      e("restoreprev", "data",
        null,
        ["ripristina salvataggio", "ripristinare il salvataggio", "salvataggio precedente", "importato per sbaglio", "importazione sbagliata", "annullare l'importazione", "annullo l'importazione", "tornare indietro dopo", "ho sbagliato import"],
        ["restore previous", "previous save", "imported by mistake", "wrong import", "undo the import", "undo an import", "go back after"],
        "Se hai importato qualcosa per sbaglio, nel pannello di importazione c’è il pulsante per ripristinare il salvataggio precedente: la dashboard lo crea da sola prima di ogni importazione.",
        "If you imported something by mistake, the import panel has a button to restore the previous save: the dashboard creates it by itself before every import."),

      e("deletedata", "data",
        null,
        ["cancellare i dati", "cancello i dati", "svuotare", "svuoto", "cronologia", "cache", "dati del sito", "perdo i dati", "perdere i dati", "perdita di dati"],
        ["clear the data", "clear the site", "clearing", "history", "cache", "site data", "lose my data", "losing data", "data loss"],
        "Cancellare i dati del sito dal browser elimina i tuoi servizi, a meno che tu non usi il server locale con il salvataggio su file. Prima esporta dalle impostazioni: il file di esportazione è l’unica copia fuori dal browser. Con il server locale i dati sono anche in file sul computer.",
        "Clearing the site data from the browser deletes your services, unless you use the local server with saving to files. Export first from the settings: the export file is the only copy outside the browser. With the local server the data is also kept in files on your computer."),

      e("nodata", "data",
        ["Perché non vedo i miei servizi?", "Why can’t I see my services?"],
        ["non vedo i miei", "non vedo piu", "servizi spariti", "sono spariti", "e vuota", "e vuoto", "dashboard vuota", "tutto vuoto", "non ci sono piu", "ho perso i servizi", "non trovo i miei servizi"],
        ["can't see my", "cannot see my", "services disappeared", "are gone", "it is empty", "empty dashboard", "all empty", "lost my services", "my services are missing", "can’t see my", "can't find my services"],
        "Il browser tiene un archivio separato per ogni indirizzo: la prima volta che apri la dashboard dal server locale parte con i servizi di esempio, e devi importare una volta la tua esportazione dalle impostazioni. Se invece hai cancellato i dati del sito e non hai né un’esportazione né i file del server, da qui non posso recuperarli.",
        "The browser keeps a separate archive for each address: the first time you open the dashboard from the local server it starts with the example services, and you have to import your export once from the settings. If you cleared the site data instead and have neither an export nor the server files, I cannot recover them from here."),

      e("files", "data",
        ["Come salvo i dati su file?", "How do I save the data to files?"],
        ["su file", "in un file", "salvataggio su file", "dati su file", "server locale", "127.0.0.1", "8765", "file di dati", "cartella dati", "page1.json", "page2.json", "data_dir", "service_webpage_data_dir", "backups", "copie vecchie"],
        ["to files", "in a file", "saving to file", "data in a file", "local server", "127.0.0.1", "8765", "data files", "data folder", "page1.json", "page2.json", "data_dir", "service_webpage_data_dir", "backups", "older copies"],
        [
          "Se apri la dashboard dal server locale, i dati vengono letti da file sul tuo computer all’apertura e riscritti subito dopo ogni modifica, quindi non dipendono più dai dati del sito del browser. Il programma tiene anche fino a trenta copie precedenti, una ogni dieci minuti al massimo.",
          "La cartella dei dati si può scegliere, ma deve stare fuori dalla cartella della dashboard, e conviene tenerla lontana dal repository: contiene l’elenco dei tuoi servizi. Se non ne scegli una, viene usata una cartella dedicata nel tuo profilo utente."
        ],
        [
          "If you open the dashboard from the local server, the data is read from files on your computer when it opens and rewritten right after every change, so it no longer depends on the browser’s site data. The program also keeps up to thirty earlier copies, at most one every ten minutes.",
          "The data folder can be chosen, but it must be outside the dashboard folder, and it is best kept away from the repository: it contains your list of services. If you do not choose one, a dedicated folder in your user profile is used."
        ]),

      e("server", "data",
        null,
        ["come avvio il server", "avviare il server", "avvio il server", "install-stats", "uninstall-stats", "attivita pianificata", "all'accesso", "ad ogni accesso", "sposto la cartella", "rinomino la cartella", "python", "stats_server", "come installo il server", "installare il server"],
        ["start the server", "how do i start the server", "install-stats", "uninstall-stats", "scheduled task", "at logon", "at every logon", "move the folder", "rename the folder", "python", "stats_server", "install the server"],
        "Su Windows c’è uno script di installazione, nella cartella del programma locale, che lo fa partire da solo a ogni accesso; poi basta usare l’indirizzo locale come pagina iniziale del browser. In alternativa puoi avviarlo a mano con Python. Se sposti o rinomini la cartella del progetto va rilanciato lo script di installazione. Il salvataggio su file è provato su Windows; su altri sistemi non è verificato.",
        "On Windows there is an installation script, in the local program’s folder, that makes it start by itself at every logon; then you just use the local address as the browser’s start page. Alternatively you can start it by hand with Python. If you move or rename the project folder the installation script has to be run again. Saving to files has been tested on Windows; on other systems it is not verified."),

      e("serverdown", "data",
        null,
        ["server non raggiungibile", "server spento", "avviso server", "il server non risponde", "porta occupata", "porta gia in uso", "reload", "ricarica la pagina", "avviso di ricarica", "409", "un'altra scheda", "altra scheda ha cambiato"],
        ["server unreachable", "server is off", "server notice", "server does not respond", "port in use", "port already", "reload", "reload the page", "reload notice", "409", "another tab", "another tab has changed"],
        "Se il server non è raggiungibile compare un avviso e le modifiche restano nel browser finché non torna disponibile. Se un’altra scheda o un altro browser ha cambiato i dati nel frattempo, ti viene chiesto di ricaricare la pagina: il server rifiuta le scritture basate su una versione vecchia, così una scheda datata non può sovrascrivere dati più recenti. Se la porta usata dal server è già occupata, il programma si ferma e te lo segnala.",
        "If the server cannot be reached a notice appears and the changes stay in the browser until it is available again. If another tab or browser has changed the data in the meantime, you are asked to reload the page: the server refuses writes based on an old version, so an outdated tab cannot overwrite newer data. If the port used by the server is already taken, the program stops and tells you."),

      e("nerd", "data",
        ["Cos’è Nerd Stats?", "What is Nerd Stats?"],
        ["nerd", "stats", "statistic", "cpu", "gpu", "ram", "prestazioni del pc", "consumo"],
        ["nerd", "stats", "statistic", "cpu", "gpu", "ram", "pc performance", "usage"],
        [
          "Nerd Stats è un pannello facoltativo che mostra l’uso di processore, memoria, scheda video e disco. Per funzionare ha bisogno del piccolo server locale ed è provato solo su Windows. Lo attivi dalle impostazioni, alla voce Statistiche per nerd.",
          "È un pannello opzionale con le statistiche del computer: processore, memoria, scheda video e disco. Funziona solo se il server locale è avviato e risulta provato soltanto su Windows. Si accende dalle impostazioni."
        ],
        [
          "Nerd Stats is an optional panel that shows the use of processor, memory, graphics card and disk. To work it needs the small local server and it is tested on Windows only. You turn it on from the settings, under Nerd Stats.",
          "It is an optional panel with your computer’s statistics: processor, memory, graphics card and disk. It works only if the local server is running and it has been tested on Windows only. You turn it on from the settings."
        ]),

      e("project", "data",
        ["Cos’è questo progetto?", "What is this project?"],
        ["progetto", "service webpage", "a cosa serve", "che cos", "cos'e", "cosa e questa", "cosa e questo", "di cosa si tratta", "che roba"],
        ["project", "service webpage", "what is this", "what's this", "what is service", "what is it for", "what is this about"],
        [
          "Service Webpage è una pagina iniziale personalizzabile in stile cyber, con due pagine di collegamenti ai tuoi servizi. Funziona nel browser, senza account e senza compilazione.",
          "È una start page personalizzabile con interfaccia in stile cyber: due pagine di collegamenti ai servizi che scegli tu, raggruppati in sezioni. Gira interamente nel browser, senza account e senza passaggi di compilazione."
        ],
        [
          "Service Webpage is a customizable start page with a cyber-style interface, made of two pages of links to your services. It runs in the browser, with no account and no build step.",
          "It is a customizable start page with a cyber-style interface: two pages of links to services of your choice, grouped in sections. It runs entirely in the browser, with no account and no build step."
        ]),

      e("install", "data",
        null,
        ["come installo", "installazione", "come si apre", "come lo apro", "come avvio", "come parto", "per iniziare", "come inizio", "scaricare", "download", "requisiti", "guida rapida", "quick start", "serve installare", "devo installare", "bisogna installare", "occorre installare", "serve qualcosa per", "serve altro"],
        ["how do i install", "installation", "how do i open", "how to open", "how do i start", "to get started", "how do i begin", "download", "requirements", "quick start", "need to install", "do i have to install", "have to install", "do i need anything"],
        "Non serve installare nulla: scarichi o copi il progetto e apri la pagina principale in un browser basato su Chromium, poi dalle impostazioni sostituisci i servizi di esempio con i tuoi. Funziona anche da un server web locale, ma non è necessario. Solo il salvataggio su file e le Nerd Stats richiedono il server locale facoltativo.",
        "Nothing needs to be installed: you download or copy the project and open the main page in a Chromium-based browser, then from the settings you replace the example services with your own. It also works from a local web server, but that is not necessary. Only saving to files and Nerd Stats need the optional local server."),

      e("browser", "data",
        ["Su quali browser funziona?", "Which browsers does it work on?"],
        ["quale browser", "quali browser", "chrome", "firefox", "safari", "edge", "brave", "opera", "funziona su", "compatibil", "telefono", "smartphone", "cellulare", "tablet", "mobile", "android", "iphone", "mac", "linux", "windows"],
        ["which browser", "what browser", "browsers", "chrome", "firefox", "safari", "edge", "brave", "opera", "works on", "compatib", "phone", "smartphone", "tablet", "mobile", "android", "iphone", "mac", "linux", "windows"],
        "Il progetto è stato provato automaticamente su Chromium (Chrome, Edge e simili); gli altri browser non sono stati provati. Il salvataggio su file e Nerd Stats sono stati provati su Windows. Su smartphone, tablet e altri sistemi: dati insufficienti per dirlo.",
        "The project has been tested automatically on Chromium (Chrome, Edge and the like); other browsers have not been tested. Saving to files and Nerd Stats were tested on Windows. On smartphones, tablets and other systems: insufficient data to say."),

      e("account", "data",
        null,
        ["account", "registr", "login", "accesso con", "password", "iscrizione", "senza internet", "offline", "serve internet", "connessione", "salva password", "salvi le password", "le mie password", "password"],
        ["account", "sign up", "register", "login", "log in", "password", "offline", "without internet", "need internet", "connection", "save passwords", "store passwords", "my passwords"],
        "Non serve nessun account: tutto funziona nel browser. Per la connessione a internet: i caratteri e alcune icone dei servizi vengono caricati da Google, quindi senza rete non posso garantire che si vedano; per il resto non ho informazioni sufficienti per dirlo con certezza.",
        "No account is needed: everything works in the browser. As for the internet connection: the fonts and some service icons are loaded from Google, so without a network I cannot guarantee they show; for the rest I do not have enough information to say for certain."),

      e("privacy", "data",
        ["Quali richieste esterne fa?", "Which external requests does it make?"],
        ["privacy", "google", "font", "favicon", "richieste esterne", "tracci", "analytics", "cookie", "telemetria", "dati all'autore", "invia dati", "manda dati", "spedisce", "chi vede i miei dati", "chi puo vedere"],
        ["privacy", "google", "font", "favicon", "external", "track", "analytics", "cookie", "telemetry", "data to the author", "sends data", "who sees my data", "who can see"],
        [
          "Il progetto non ha strumenti di analisi e non invia dati all’autore. Il browser, però, contatta Google per i caratteri e per le icone dei servizi che usano il servizio di icone di Google, e così Google viene a sapere il dominio di quei servizi. Usando icone locali e caratteri ospitati in locale queste richieste si evitano. Io non invio nulla fuori dal tuo dispositivo.",
          "Nessuna analisi e nessun dato inviato all’autore. L’unico traffico esterno è quello del browser verso Google, per i caratteri e per le icone che si appoggiano al suo servizio: in quel caso Google vede il dominio dei servizi. Con icone e caratteri locali non succede. Io non faccio nessuna richiesta di rete."
        ],
        [
          "The project has no analytics and sends no data to the author. The browser, however, contacts Google for the fonts and for the icons of services that use Google’s icon service, so Google learns the domain of those services. Using local icons and locally hosted fonts avoids these requests. I send nothing outside your device.",
          "No analytics and no data sent to the author. The only external traffic is the browser’s, towards Google, for the fonts and for the icons that rely on its service: in that case Google sees the domain of the services. With local icons and fonts it does not happen. I make no network requests."
        ]),

      e("security", "data",
        ["È sicura la dashboard?", "Is the dashboard secure?"],
        ["sicur", "vulnerabil", "attacc", "hacker", "csp", "rischi", "pericol", "protetta", "protezione"],
        ["secur", "safe", "vulnerab", "attack", "hacker", "csp", "risks", "danger", "protect"],
        "Nomi, indirizzi e icone che scrivi o importi vengono controllati prima dell’uso e non vengono mai inseriti come codice nella pagina. Le pagine comunicano solo tra loro e il server locale è raggiungibile solo dal tuo computer, controlla da dove arrivano le richieste e offre soltanto i file della dashboard, mai esportazioni, copie di sicurezza o dati. Un limite c’è: un altro programma sullo stesso computer, o un altro utente di Windows, può raggiungere il server e leggere i dati. È la descrizione di ciò che è stato fatto, non una garanzia.",
        "Names, addresses and icons you type or import are checked before use and are never inserted as code into the page. The pages communicate only with each other and the local server can be reached only from your computer, checks where requests come from and serves only the dashboard’s own files, never exports, backups or data. There is a limit: another program on the same computer, or another Windows user, can reach the server and read the data. This describes what was done, not a guarantee."),

      e("vuln", "data",
        null,
        ["segnalare una vulnerabil", "segnalo una vulnerabil", "ho trovato una vulnerabil", "falla", "report a vulnerability"],
        ["report a vulnerability", "report vulnerability", "found a vulnerability", "security hole", "security flaw"],
        "Non aprire una segnalazione pubblica: usa la segnalazione privata di vulnerabilità nella sezione Security del repository.",
        "Do not open a public report: use the private vulnerability report in the Security section of the repository."),

      e("license", "data",
        null,
        ["licenza", "commerciale", "copyright", "riutilizz", "posso usarlo", "posso copiarlo", "posso modificarlo", "posso distribuir", "polyform", "diritti", "terze parti", "azienda", "ufficio", "professional", "a scopo di lucro", "lavorativo"],
        ["licen", "commercial", "copyright", "reuse", "can i use it", "can i copy", "can i modify", "can i distribute", "polyform", "rights", "third-party", "third party", "company", "office", "professional", "for profit", "for work"],
        "Il codice è distribuito con la licenza PolyForm Noncommercial 1.0.0, pensata per l’uso non commerciale. Il copyright è di SOX; componenti e immagini di terze parti hanno condizioni proprie, indicate nel progetto. Non sono un consulente legale: per un uso specifico, soprattutto commerciale, leggi il testo della licenza.",
        "The code is distributed under the PolyForm Noncommercial 1.0.0 license, meant for non-commercial use. The copyright is SOX’s; third-party components and images have their own terms, stated in the project. I am not a legal advisor: for a specific use, commercial above all, read the text of the license."),

      e("ai", "data",
        null,
        ["intelligenza artificiale", "sviluppato con", "fatto con l'ia", "creato con l'ia", "immagini ia", "immagini generate"],
        ["artificial intelligence", "developed with", "made with ai", "created with ai", "ai images", "generated images"],
        "Il progetto è stato sviluppato con l’aiuto di strumenti di intelligenza artificiale, su indicazioni dell’autore; gli sfondi delle pagine e l’immagine di transizione sono stati creati con questi strumenti. Le immagini generate con l’IA possono somigliare a opere esistenti, e l’autore non assicura che non violino diritti di terzi.",
        "The project was developed with the help of artificial intelligence tools, on the author’s directions; the page backgrounds and the transition image were created with these tools. Images generated with AI may resemble existing works, and the author gives no assurance that they do not infringe third-party rights."),

      e("disclaimer", "data",
        null,
        ["garanzia", "responsabilit", "disclaimer", "esclusione", "danni", "tutela legale"],
        ["warranty", "liabil", "disclaimer", "damage", "legal"],
        "Il software è fornito «così com’è», senza garanzie. Nei limiti consentiti dalla legge l’autore non risponde dei danni derivanti dall’uso, dalla modifica o dall’impossibilità di usare il software, perdita di dati compresa: fare copie di sicurezza è una tua responsabilità. Sei responsabile anche dei contenuti che aggiungi e del rispetto dei termini dei servizi che colleghi. Nomi e marchi di terzi appartengono ai rispettivi proprietari.",
        "The software is provided “as is”, without warranty. To the extent permitted by law the author is not liable for damage arising from use, modification or inability to use the software, including data loss: keeping backups is your responsibility. You are also responsible for the content you add and for respecting the terms of the services you link. Names and trademarks of third parties belong to their owners."),

      e("contribute", "data",
        null,
        ["contribu", "segnalare un problema", "segnalo un problema", "segnalare un bug", "ho trovato un bug", "ho trovato un errore", "bug", "issue", "pull request", "proporre", "suggerire una modifica", "migliorare il progetto"],
        ["contribut", "report a problem", "report a bug", "found a bug", "found an error", "bug", "issue", "pull request", "propose", "suggest a change", "improve the project"],
        "Segnalazioni e contributi sono benvenuti: puoi aprire una segnalazione per un problema o un’idea; le proposte di modifica sono accettate ma possono essere rifiutate. Inviando un contributo confermi di averne il diritto e che viene distribuito con la licenza del progetto. Non inserire dati personali, esportazioni o copie di sicurezza.",
        "Reports and contributions are welcome: you can open a report for a problem or an idea; change proposals are accepted but may be declined. By submitting a contribution you confirm you have the right to do so and that it is distributed under the project license. Do not include personal data, exports or backups."),

      e("layout", "data",
        null,
        ["struttura del progetto", "cartelle del progetto", "quali file", "che file", "com'e fatto", "come e fatto", "repository", "com'e fatta", "fatta la cartella", "cartella del progetto", "com'e organizzato", "come e organizzato"],
        ["project structure", "project folders", "which files", "what files", "how is it made", "how is it built", "repository", "how is it organised", "how is it organized", "project folder", "how is the folder"],
        "Il progetto ha una pagina principale, con la barra di navigazione e gli effetti di sfondo, che contiene le due pagine di servizi; una cartella per le traduzioni in italiano e inglese; una con gli script condivisi; una per il server locale facoltativo; una per l’effetto di cambio pagina e una per me.",
        "The project has a main page, with the navigation bar and the background effects, which contains the two pages of services; a folder for the Italian and English translations; one with the shared scripts; one for the optional local server; one for the page-change effect and one for me."),

      e("hello", "",
        null,
        ["ciao", "salve", "buongiorno", "buonasera", "buon pomeriggio", "ehi", "=hey", "=ola"],
        ["hello", "good morning", "good evening", "good afternoon", "=hi", "=hey", "=yo"],
        [
          "Ciao! Scrivi il nome di un servizio o scegli un argomento.",
          "Ciao, eccomi. Dimmi cosa cerchi, oppure chiedimi della dashboard o dei tuoi dati.",
          "Ciao! Posso cercare un servizio per te o spiegarti come usare la dashboard."
        ],
        [
          "Hello! Type the name of a service or pick a topic.",
          "Hi, I am here. Tell me what you are looking for, or ask me about the dashboard or your data.",
          "Hello! I can look up a service for you or explain how to use the dashboard."
        ]),

      e("howareyou", "",
        null,
        ["come stai", "=come va", "ciao come va", "come ti senti", "come te la passi"],
        ["how are you", "=how's it going", "=how is it going", "how are things", "how do you feel"],
        [
          "Tutto a posto, grazie. Dimmi pure cosa cerchi o cosa vuoi sapere sulla dashboard.",
          "Funziono regolarmente. Tu come posso aiutarti oggi?"
        ],
        [
          "All good, thanks. Tell me what you are looking for or what you want to know about the dashboard.",
          "I am running normally. How can I help you today?"
        ]),

      e("thanks", "",
        null,
        ["grazie", "ti ringrazio", "gentile", "ottimo lavoro", "bravo", "sei utile", "perfetto grazie"],
        ["thank", "thanks", "appreciate", "great job", "well done", "you are useful", "you're useful"],
        [
          "Prego!",
          "Di nulla, sono qui per questo.",
          "Figurati. Se ti serve altro chiedi pure."
        ],
        [
          "You’re welcome!",
          "Anytime, that is what I am here for.",
          "No problem. If you need anything else, just ask."
        ]),

      e("bye", "",
        null,
        ["arrivederci", "a presto", "alla prossima", "buona giornata", "buona serata", "buonanotte", "ci vediamo", "ci sentiamo", "addio", "=ciao ciao", "=a dopo", "=a domani"],
        ["goodbye", "see you", "bye", "good night", "have a nice day", "talk to you later", "=cya"],
        [
          "A presto! Quando hai finito puoi chiudermi con l’icona oppure premere «Termina chat».",
          "Arrivederci! Se ti serve altro, sono qui."
        ],
        [
          "See you soon! When you are done you can close me with the icon or press “End chat”.",
          "Goodbye! If you need anything else, I am here."
        ]),

      e("ack", "",
        null,
        ["=ok", "=okay", "=va bene", "=perfetto", "=capito", "=chiaro", "=ottimo", "=bene", "=benissimo", "=d'accordo", "=ho capito", "=fantastico", "=bella", "=top"],
        ["=ok", "=okay", "=alright", "=perfect", "=understood", "=got it", "=clear", "=great", "=good", "=fine", "=nice", "=cool"],
        [
          "Bene. Dimmi pure se ti serve altro.",
          "Perfetto. Sono qui se hai altre domande.",
          "Ricevuto."
        ],
        [
          "Good. Tell me if you need anything else.",
          "Perfect. I am here if you have more questions.",
          "Got it."
        ]),

      e("yesno", "",
        null,
        ["=si", "=sì", "=no", "=forse", "=boh", "=non so"],
        ["=yes", "=no", "=maybe", "=i don't know", "=dunno"],
        [
          "Dimmi pure cosa ti serve: puoi scrivere il nome di un servizio o scegliere un argomento.",
          "Va bene. Quando vuoi, scrivi il nome di un servizio o fammi una domanda sulla dashboard."
        ],
        [
          "Tell me what you need: you can type the name of a service or pick a topic.",
          "All right. Whenever you like, type the name of a service or ask me about the dashboard."
        ]),

      e("undo", "use",
        null,
        ["ho sbagliato", "torno indietro", "tornare indietro", "annullare", "annullo", "disfare", "errore mio", "ho fatto un errore", "ho fatto un casino"],
        ["i made a mistake", "go back", "undo", "revert", "take it back", "my mistake"],
        "Se stai modificando le schede, premi Fissa e scegli Annulla: tutte le modifiche non confermate vengono scartate. Se invece hai importato dei dati per sbaglio, nel pannello di importazione trovi il pulsante per ripristinare il salvataggio precedente.",
        "If you are editing the cards, press Lock and choose Cancel: all unconfirmed changes are discarded. If you imported data by mistake instead, the import panel has the button to restore the previous save."),

      e("confused", "",
        null,
        ["non capisci", "non hai capito", "non mi capisci", "non rispondi", "inutile", "stupido", "non e quello", "non e questo", "risposta sbagliata", "non mi aiuti", "sei lento", "troppo lento", "lento", "risposta sbagliata", "e sbagliata", "sbagliata la risposta"],
        ["you don't understand", "you do not understand", "you didn't understand", "you did not understand", "you don't answer", "useless", "stupid", "wrong answer", "not what i asked", "that is wrong", "you don't help", "you are slow", "too slow", "that is wrong"],
        [
          "Forse non ho colto la richiesta. Prova a scriverla con altre parole, oppure scegli un argomento: posso cercare servizi e spiegarti dashboard e dati.",
          "Se la risposta non ti è utile, riformula la domanda: conosco l’uso della dashboard, la gestione dei dati e i tuoi servizi per nome."
        ],
        [
          "Perhaps I missed the request. Try rewriting it in other words, or pick a topic: I can search services and explain the dashboard and your data.",
          "If the answer is not useful, rephrase the question: I know how to use the dashboard, how data is handled and your services by name."
        ]),

      e("outside", "",
        null,
        ["meteo", "che ore", "che ora", "che giorno", "che data", "barzelletta", "raccontami", "notizie", "traduci", "calcola", "quanto fa", "ricetta", "musica", "canzone", "film", "calcio", "partita", "oroscopo", "chi ha vinto", "capitale di", "scrivi una", "scrivimi", "genera", "disegna", "programma", "codice per", "cerca su google", "cerca sul web", "cerca su internet", "cerca online", "cerca in rete", "tempo fa", "previsioni", "che tempo"],
        ["weather", "what time", "what day", "what date", "joke", "tell me a", "news", "translate", "calculate", "how much is", "recipe", "music", "song", "movie", "football", "match", "horoscope", "who won", "capital of", "write a", "write me", "generate", "draw", "code for", "search google", "search the web", "search online", "search the internet", "what's the weather", "how is the weather"],
        [
          "Questo esula da ciò che posso fare: conosco i tuoi servizi e la dashboard, non ho accesso a internet né a informazioni esterne.",
          "Non posso aiutarti su questo: lavoro solo con la dashboard e i tuoi servizi, senza collegarmi a internet. Posso cercare un servizio per nome o spiegarti come usare la dashboard.",
          "Fuori dalla mia portata: non uso fonti esterne. Ti aiuto invece a trovare un servizio, a usare la dashboard o a capire come vengono gestiti i dati."
        ],
        [
          "That is outside what I can do: I know your services and the dashboard, I have no access to the internet or to external information.",
          "I cannot help with that: I work only with the dashboard and your services, without connecting to the internet. I can search a service by name or explain how to use the dashboard.",
          "Out of my reach: I use no external sources. I can help you find a service, use the dashboard or understand how data is handled."
        ]),

      e("share", "data",
        null,
        ["condividere", "condivido", "condivisione", "piu computer", "altro computer", "altri computer", "altri dispositivi", "altro dispositivo", "sincronizz", "portare i miei dati", "spostare i dati", "trasferire"],
        ["share", "sharing", "more than one computer", "another computer", "other computers", "other devices", "another device", "sync", "move my data", "transfer"],
        "Non ho informazioni su una sincronizzazione automatica tra dispositivi: il metodo previsto è esportare i dati da una parte e importarli dall’altra, dalle impostazioni. Ricorda che il file esportato contiene l’elenco dei tuoi servizi, quindi non va pubblicato.",
        "I have no information about automatic synchronisation between devices: the intended way is to export the data on one side and import it on the other, from the settings. Remember that the exported file contains your list of services, so it must not be published."),

      e("price", "data",
        null,
        ["gratis", "costo", "quanto costa", "prezzo", "a pagamento", "abbonamento", "gratuito", "si paga"],
        ["free of charge", "is it free", "cost", "how much does it cost", "price", "paid", "subscription", "do i have to pay"],
        "Nel progetto non risultano prezzi o abbonamenti e non serve alcun account. L’uso è regolato dalla licenza, che è pensata per usi non commerciali.",
        "The project shows no prices or subscriptions and no account is needed. Use is governed by the license, which is meant for non-commercial uses."),

      e("source", "data",
        null,
        ["open source", "codice sorgente", "dove trovo il codice", "dove e il codice", "github", "repository", "scaricare il codice", "codice pubblico", "modificare il codice", "modifico il codice", "cambiare il codice", "posso modificare il codice"],
        ["open source", "source code", "where is the code", "where can i find the code", "github", "repository", "download the code", "public code", "modify the code", "change the code", "edit the code"],
        "Il codice è pubblico nel repository del progetto su GitHub, con il nome Service Webpage. È distribuito con una licenza che permette di leggerlo e modificarlo per usi non commerciali: per questo non rientra tra le licenze open source in senso stretto.",
        "The code is public in the project’s repository on GitHub, under the name Service Webpage. It is distributed with a license that lets you read and modify it for non-commercial uses: for that reason it is not an open source license in the strict sense."),

      e("whoami", "",
        null,
        ["sai chi sono", "chi sono io", "come mi chiamo", "il mio nome", "conosci il mio nome"],
        ["do you know who i am", "who am i", "what is my name", "do you know my name"],
        [
          "Non so chi sei: non ho nessun dato personale su di te, soltanto i nomi dei servizi della dashboard quando mi chiedi di cercarli.",
          "Di te conosco solo ciò che scrivi qui nella chat e i nomi dei servizi che hai nella dashboard, e solo mentre me lo chiedi."
        ],
        [
          "I do not know who you are: I have no personal data about you, only the names of the dashboard’s services when you ask me to search them.",
          "About you I know only what you type here in the chat and the names of the services in your dashboard, and only while you ask."
        ]),

      e("pages", "use",
        null,
        ["terza pagina", "piu pagine", "piu di due pagine", "aggiungere una pagina", "altre pagine", "pagina in piu", "nuova pagina", "creare una pagina"],
        ["third page", "more pages", "more than two pages", "add a page", "other pages", "extra page", "new page", "create a page"],
        "Le pagine previste sono due, e non risulta un modo per aggiungerne altre. Dentro ogni pagina i servizi si organizzano in sezioni.",
        "There are two pages, and there is no known way to add more. Inside each page the services are organised in sections."),

      e("limits", "use",
        null,
        ["piu di sette", "quante schede posso", "limite di schede", "numero massimo", "massimo di schede", "quanti servizi posso"],
        ["more than seven", "how many cards can", "card limit", "maximum number", "maximum of cards", "how many services can"],
        "A schermo intero ogni sezione mostra sette schede. Su un limite massimo al numero di schede o servizi non ho informazioni sufficienti.",
        "Full screen, each section shows seven cards. About a maximum number of cards or services I do not have enough information."),

      e("unyxname", "",
        null,
        ["cosa significa unyx", "significato di unyx", "perche unyx", "perche ti chiami", "che nome e", "origine del nome"],
        ["what does unyx mean", "meaning of unyx", "why unyx", "why are you called", "what kind of name", "origin of the name"],
        "UNYX è il nome del tuo assistente personale; sul significato del nome non ho informazioni.",
        "UNYX is the name of your personal assistant; about the meaning of the name I have no information."),

      e("disable", "",
        null,
        ["disattivo il chatbot", "disattivare il chatbot", "disattivare unyx", "disattivo unyx", "spegnere unyx", "spegnere il chatbot", "togliere unyx", "toglierti", "rimuovere unyx", "rimuovere il chatbot", "nascondere unyx", "nascondere il chatbot", "non voglio unyx", "non voglio il chatbot", "disabilitare"],
        ["disable the chatbot", "disable unyx", "turn off unyx", "turn off the chatbot", "remove unyx", "remove the chatbot", "hide unyx", "hide the chatbot", "i don't want unyx", "i don't want the chatbot", "switch you off"],
        "Al momento non c’è un’impostazione per disattivarmi: puoi semplicemente tenere il pannello chiuso e usare la dashboard come sempre.",
        "At the moment there is no setting to turn me off: you can simply keep the panel closed and use the dashboard as usual."),

      e("repeat", "",
        null,
        ["=ripeti", "puoi ripetere", "ripeti per favore", "ripetilo", "cosa hai detto", "non ho capito", "non capisco", "spiegami meglio", "spiegati meglio", "in altre parole", "puoi spiegare meglio", "puoi rispiegare", "non mi e chiaro"],
        ["=repeat", "can you repeat", "repeat please", "say it again", "what did you say", "i did not understand", "i didn't understand", "i don't understand", "explain better", "explain it better", "in other words", "can you explain again", "it is not clear"],
        [
          "Nessun problema, riprendo da capo:",
          "Certo, te lo ripeto:",
          "Eccolo di nuovo:"
        ],
        [
          "No problem, let me go over it again:",
          "Of course, here it is again:",
          "Here it is once more:"
        ]),

      e("help", "",
        null,
        ["=aiuto", "=help", "aiutami", "help me", "non so cosa chiedere", "non so da dove iniziare", "cosa chiedo", "suggerimenti", "che domande posso", "da dove comincio"],
        ["=help", "help me", "i don't know what to ask", "i do not know what to ask", "where do i start", "suggestions", "what questions can"],
        [
          "Volentieri. Puoi scrivermi il nome di un servizio per trovarlo, chiedermi come si fa qualcosa nella dashboard (per esempio aggiungere o riordinare le schede) oppure domandarmi dove finiscono i tuoi dati. Se non sai da dove cominciare, scegli un argomento qui sotto.",
          "Ci sono tre strade: scrivi il nome di un servizio e lo cerco, chiedimi come si usa una funzione della dashboard, oppure chiedimi come vengono trattati i tuoi dati. Qui sotto trovi alcuni argomenti pronti."
        ],
        [
          "Gladly. You can type the name of a service to find it, ask me how to do something in the dashboard (for example adding or reordering cards) or ask me where your data goes. If you do not know where to start, pick a topic below.",
          "There are three ways: type the name of a service and I search it, ask me how to use a feature of the dashboard, or ask me how your data is handled. Below you will find a few ready topics."
        ]),

      e("broken", "",
        null,
        ["non funziona", "non va", "e rotto", "c'e un errore", "ho un problema", "mi da errore", "errore", "problema con", "si e bloccato", "bloccata", "non carica"],
        ["does not work", "doesn't work", "not working", "it is broken", "there is an error", "i have a problem", "gives me an error", "error", "problem with", "it froze", "stuck", "does not load"],
        "Mi dispiace che qualcosa non vada. Se non riesci a cercare i servizi, la dashboard va aperta dal suo server locale e non direttamente dal file; se hai problemi con i dati, controlla di avere un’esportazione e, se usi il server locale, i file sul computer. Per segnalare un problema al progetto puoi aprire una segnalazione nel repository.",
        "I am sorry something is not right. If you cannot search the services, the dashboard has to be opened from its local server and not directly from the file; if you have problems with your data, check that you have an export and, if you use the local server, the files on your computer. To report a problem to the project you can open a report in the repository."),

      e("donate", "data",
        null,
        ["donare", "donazione", "donazioni", "offrire un caffe", "supportare", "sostenere", "finanziare"],
        ["donate", "donation", "buy a coffee", "support the author", "sponsor", "fund"],
        "Nel progetto non risulta nessun modo per donare o sostenere l’autore: non ho informazioni in merito.",
        "The project shows no way to donate or support the author: I have no information about it."),

      e("sox", "data",
        null,
        ["chi e sox", "chi e l'autore", "chi e l'ideatore", "parlami di sox", "conosci sox"],
        ["who is sox", "who is the author", "tell me about sox", "do you know sox"],
        "SOX è l’autore del progetto, come indicato nei crediti e nell’avviso di copyright. Non ho altre informazioni.",
        "SOX is the author of the project, as stated in the credits and in the copyright notice. I have no other information."),

      e("when", "data",
        null,
        ["quando e stata creata", "quando e nata", "quando e stato creato", "data di creazione", "da quanto esiste", "quando e uscita", "quando e stata pubblicata"],
        ["when was it created", "when was it made", "when was it released", "creation date", "how long has it existed", "when was it published"],
        "Le versioni pubblicate risalgono al 2026; le prime versioni di sviluppo erano private e non sono mai state pubblicate. Le date delle versioni sono nel registro delle modifiche del progetto.",
        "The published versions date from 2026; the first development versions were private and were never published. The dates of the versions are in the project’s change log."),

      e("autosave", "data",
        null,
        ["salva automaticamente", "salvataggio automatico", "quando salva", "si salva da solo", "salva da sola", "come salva", "come funziona il salvataggio"],
        ["saves automatically", "automatic save", "autosave", "when does it save", "does it save by itself", "how does it save", "how does saving work"],
        "Le modifiche alle schede si salvano quando concludi la modifica con Fissa e confermi. Se usi il server locale, i file sul computer vengono riscritti subito dopo, circa un secondo dopo ogni modifica.",
        "Changes to the cards are saved when you finish editing with Lock and confirm. If you use the local server, the files on your computer are rewritten right after, about a second after every change."),

      e("recover", "data",
        null,
        ["ho perso", "recupero", "recuperare", "ripristino i dati", "ripristinare i dati", "tornare ai dati", "dati persi"],
        ["i lost", "recover", "get my data back", "restore my data", "lost data", "lost everything"],
        "Se hai un’esportazione, importala dalle impostazioni. Se usi il server locale, i dati sono anche nei file sul computer, con fino a trenta copie precedenti. Se non hai né l’una né l’altra, da qui non posso recuperare nulla.",
        "If you have an export, import it from the settings. If you use the local server, the data is also in the files on your computer, with up to thirty earlier copies. If you have neither, I cannot recover anything from here."),

      e("colors", "use",
        null,
        ["cambiare i colori", "cambio i colori", "cambiare sfondo", "cambio lo sfondo", "cambiare lo sfondo", "tema", "personalizzare l'aspetto", "cambiare l'aspetto", "dark mode", "modalita scura"],
        ["change the colors", "change the colours", "change the background", "theme", "customize the look", "change the look", "dark mode"],
        "Non ho informazioni su opzioni per cambiare colori, sfondi o tema dalle impostazioni: le modifiche che conosco riguardano servizi, sezioni, lingua e dati.",
        "I have no information about options to change colors, backgrounds or theme from the settings: the changes I know about concern services, sections, language and data."),

      e("persist", "use",
        null,
        ["chiudo il pannello", "chiudere il pannello", "ricarico la pagina", "ricaricare la pagina", "aggiorno la pagina", "aggiornare la pagina", "se chiudo", "se ricarico", "se esco"],
        ["close the panel", "closing the panel", "reload the page", "refresh the page", "if i close", "if i reload", "if i leave"],
        "Se chiudi il pannello con l’icona, con il tasto Esc o con un clic accanto, la conversazione resta e la ritrovi riaprendomi. Se ricarichi la pagina o premi «Termina chat», la chat si cancella e si riparte da capo.",
        "If you close the panel with the icon, with the Esc key or with a click next to it, the conversation stays and you find it again when you reopen me. If you reload the page or press “End chat”, the chat is cleared and starts over.")
    ]
  };
})();
