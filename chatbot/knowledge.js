/*
============================================================
  SERVICE WEBPAGE - ASTREON (assistant)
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
  - text  : one string, or a list of phrasings: ASTREON never uses the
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

  window.ASTREON_KB = {

    domains: {
      find: { it: "Funzionamento", en: "How it works" },
      use: { it: "Usare la dashboard", en: "Use the dashboard" },
      data: { it: "Dati e informazioni", en: "Data and information" }
    },

    entries: [
      e("what", "find",
        ["Cosa puoi fare?", "What can you do?"],
        ["cosa puoi", "cosa sai", "cosa fai", "cosa riesci", "come puoi aiut", "come mi puoi", "come mi aiut", "come puoi esser", "puoi aiutar", "quali azioni", "che azioni", "quali funzioni", "a cosa servi", "a cosa serv", "che cosa sai", "che sai fare", "funzionalita", "le tue funzioni", "come funzioni", "cosa posso chiederti", "cosa posso chiedere", "dashboard"],
        ["what can you", "what do you do", "what are you able", "how can you help", "how do you help", "what actions", "which actions", "what are your functions", "your features", "what are you for", "how do you work", "what can i ask", "what should i ask", "dashboard"],
        [
          "Cerco i tuoi servizi per nome, ti spiego passo passo come usare la dashboard e rispondo alle domande su dati e privacy. Posso eseguire alcune azioni se necessario, chiedendo prima il tuo permesso.",
          "Posso trovare un servizio, guidarti nell’uso della dashboard e spiegarti come vengono trattati i tuoi dati. Le modifiche alle schede le fai tu.",
          "Dimmi un servizio e lo cerco, anche scritto male. Se hai dubbi sulla dashboard o sui dati, te lo spiego."
        ],
        [
          "I look up your services by name, explain step by step how to use the dashboard and answer questions about data and privacy. I can carry out a few actions when needed, asking your permission first.",
          "I can find a service, guide you through the dashboard and explain how your data is handled. You make the changes to the cards.",
          "Tell me a service and I look it up, even misspelt. If you have doubts about the dashboard or your data, I explain."
        ]),

      e("search", "find",
        ["Come cerco un servizio?", "How do I search for a service?"],
        ["come cerc", "come trov", "cercare un", "ricerca", "dove si trova", "dov'e il servizio", "come filtro", "filtrare"],
        ["how do i search", "how to search", "how do i find", "searching", "where is the service", "how do i filter", "filter the"],
        [
          "Scrivi il nome del servizio, anche solo una parte: maiuscole e spazi non contano. Te lo mostro qui e, se è nella pagina che guardi, lo illumino anche sulla dashboard.",
          "Digita il nome o un pezzo del nome: «youtube», «you tube» e «tube» per me sono uguali. Se ci sono più risultati li trovi tutti qui sotto, con la pagina."
        ],
        [
          "Type the name of the service, even just a part: capitals and spaces do not matter. I show it here and, if it is on the page you are looking at, I also light it up on the dashboard.",
          "Type the name or a piece of it: “youtube”, “you tube” and “tube” are the same to me. If there are several results you find them all below, with the page."
        ]),

      e("results", "find",
        ["Dove vedo i risultati?", "Where do I see the results?"],
        ["risultat", "elenco dei servizi", "ripristino la vista", "ripristinare la vista", "ripristina la vista", "ripristina vista", "togliere i risultati", "tolgo i risultati", "torno alla vista", "dove li vedo", "sfocat", "oscurat"],
        ["results", "restore the view", "restore view", "remove the results", "clear the results", "back to the full view", "where do i see", "blurred", "dimmed"],
        [
          "I risultati restano qui nella chat. Quelli della pagina che guardi si illuminano anche sulla dashboard; per l’altra pagina c’è un pulsante per andarci, dopo la tua conferma. Un clic su una riga apre il servizio in una nuova scheda.",
          "L’elenco è qui sotto la mia risposta. Un clic su una riga apre il servizio in una nuova scheda; l’evidenziazione sparisce quando clicchi sulla dashboard o cambi pagina."
        ],
        [
          "The results stay here in the chat. Those on the page you are looking at also light up on the dashboard; for the other page there is a button to go there, after your confirmation. A click on a row opens the service in a new tab.",
          "The list is here below my answer. A click on a row opens the service in a new tab; the highlight disappears when you click on the dashboard or change page."
        ]),

      e("howworks", "find",
        ["Come funziona la dashboard?", "How does the dashboard work?"],
        ["come funziona la dashboard", "come funziona la pagina", "come si usa", "come uso la dashboard", "come usare la dashboard", "spiegami la dashboard", "guida alla dashboard", "come funziona tutto", "panoramica", "tutorial"],
        ["how does the dashboard work", "how does the page work", "how do i use the dashboard", "how to use the dashboard", "explain the dashboard", "dashboard guide", "overview", "tutorial", "how does it all work"],
        [
          "La dashboard ha due pagine di collegamenti ai tuoi servizi, divisi in sezioni. Da «IMPOSTAZIONI» puoi modificarli (aggiungere, eliminare, nascondere, riordinare) e salvare con «FISSA», oltre a gestire dati, lingua e opzioni. Dimmi cosa vuoi fare e ti spiego i passaggi.",
          "In breve: due pagine di servizi che apri con un clic. Le modifichi da «IMPOSTAZIONI» e salvi con «FISSA»; da lì gestisci anche i dati e la lingua. Se mi dici cosa vuoi fare ti spiego come."
        ],
        [
          "The dashboard has two pages of links to your services, divided into sections. From “SETTINGS” you can edit them (add, delete, hide, reorder) and save with “LOCK”, and also manage data, language and options. Tell me what you want to do and I explain the steps.",
          "In short: two pages of services that you open with a click. You edit them from “SETTINGS” and save with “LOCK”; from there you also manage data and language. Tell me what you want to do and I explain how."
        ]),

      e("page", "find",
        ["Come cambio pagina?", "How do I change page?"],
        ["cambio pagina", "cambiare pagina", "altra pagina", "freccia", "frecce", "barra di navigazione", "pagina 1", "pagina 2", "quante pagine", "due pagine", "passare all'altra", "seconda pagina", "prima pagina", "vado alla", "vado a pagina", "passo alla", "passo a pagina", "come funziona la pagina", "come funziona le pagine", "come funzionano le pagine", "funzionamento delle pagine", "funzionamento pagine", "come funzionano le pagine", "spiegami le pagine", "cosa sono le pagine"],
        ["change page", "other page", "switch page", "arrow", "navigation bar", "page 1", "page 2", "how many pages", "two pages", "second page", "first page", "go to the", "move to the", "how do the pages work", "how pages work", "how the pages work", "how does the page work", "explain the pages"],
        [
          "Le pagine sono due. Passi dall’una all’altra con le frecce in basso, oppure scrivimi «vai a pagina 2» e, dopo la tua conferma, lo faccio io. Quando cambi pagina il pannello si chiude e si riapre all’arrivo, con la conversazione intatta.",
          "Usa le frecce della barra in basso, oppure scrivimi «vai a pagina 1» o «vai a pagina 2» e ti chiedo conferma. Durante il passaggio il mio pulsante sparisce e poi torna."
        ],
        [
          "There are two pages. You move between them with the arrows at the bottom, or write “go to page 2” and, after your confirmation, I do it. When you change page the panel closes and opens again on arrival, with the conversation intact.",
          "Use the arrows of the bar at the bottom, or write “go to page 1” or “go to page 2” and I ask you to confirm. During the change my button disappears and then comes back."
        ]),

      e("movebutton", "find",
        ["Come sposto il pulsante di ASTREON?", "How do I move the ASTREON button?"],
        ["sposto astreon", "spostare astreon", "sposto il pulsante", "spostare il pulsante", "sposto il chatbot", "spostare il chatbot", "muovere astreon", "muovere il pulsante", "trascinare astreon", "trascinare il pulsante", "posizione di astreon", "posizione del chatbot", "posizione del pulsante", "cambiare posizione", "cambio posizione", "pulsante copre", "il pulsante e in mezzo", "il pulsante da fastidio"],
        ["move astreon", "move the button", "move the chatbot", "drag astreon", "drag the button", "position of astreon", "position of the chatbot", "position of the button", "change position", "button is in the way", "button covers"],
        [
          "Entra in «MODIFICA» da «IMPOSTAZIONI», tieni premuto sul mio pulsante e trascinalo. La posizione si salva con «FISSA» e «CONFERMA»; con «ANNULLA» torna quella di prima. Ogni pagina ha la sua.",
          "Passa in modalità modifica e trascina il mio pulsante dove vuoi. Se chiudi con «FISSA» e confermi la posizione resta, altrimenti torna com’era. Pagina 1 e Pagina 2 hanno posizioni separate."
        ],
        [
          "Enter edit mode from “SETTINGS”, hold down on my button and drag it. The position is saved with “LOCK” and “CONFIRM”; with “CANCEL” the previous one comes back. Each page has its own.",
          "Switch to edit mode and drag my button where you like. If you finish with “LOCK” and confirm the position stays, otherwise it goes back. Page 1 and Page 2 have separate positions."
        ]),

      e("endchat", "find",
        ["Come chiudo o ricomincio la chat?", "How do I close or restart the chat?"],
        ["termina chat", "nuova chat", "chiudo la chat", "chiudere la chat", "cancello la chat", "cancellare la chat", "ricomincio", "ricominciare", "azzero", "ripartire da capo", "chiudere astreon", "chiudo astreon"],
        ["end chat", "new chat", "close the chat", "clear the chat", "delete the chat", "start over", "restart the chat", "reset the chat", "close astreon"],
        [
          "«Termina chat», il pulsante rosso sopra la riga di scrittura, cancella la conversazione e chiude il pannello. Chiudendo con l’icona, con Esc o con un clic accanto, la chat resta.",
          "Per ricominciare premi «Termina chat»: la chat riparte da zero. Se chiudi in altro modo la conversazione si conserva."
        ],
        [
          "“End chat”, the red button above the writing line, deletes the conversation and closes the panel. If you close with the icon, with Esc or with a click next to it, the chat stays.",
          "To start over press “End chat”: the chat restarts from zero. If you close in any other way the conversation is kept."
        ]),

      e("listall", "find",
        null,
        ["quali servizi ho", "quanti servizi ho", "elencami", "elenco dei miei servizi", "lista dei servizi", "tutti i servizi", "tutti i miei servizi", "mostrami tutto", "mostrami tutti", "che servizi ho", "quanti ne ho"],
        ["which services do i have", "how many services do i have", "list my services", "list of my services", "all services", "all my services", "show me everything", "show me all", "what services do i have"],
        [
          "La lista completa la vedi già nella dashboard. Posso cercare un servizio per nome, oppure un gruppo se scrivi una parola che compare nei loro nomi."
        ],
        [
          "You can already see the full list in the dashboard. I can look up a service by name, or a group if you write a word that appears in their names."
        ]),

      e("who", "",
        null,
        ["chi sei", "come ti chiami", "il tuo nome", "sei un bot", "sei un robot", "sei un'ia", "sei una ia", "sei un ai", "sei umano", "sei una persona", "chi ti ha", "chatgpt", "usi un modello", "sei intelligen", "cos'e astreon", "che cos'e astreon", "cosa e astreon", "cosa sei", "che cosa sei", "a cosa serve astreon", "a cosa serve il chatbot", "cos'e il chatbot"],
        ["who are you", "what is your name", "what's your name", "are you a bot", "are you a robot", "are you an ai", "are you human", "are you a person", "who made you", "who created you", "chatgpt", "do you use a model", "are you intelligent", "what is astreon", "what are you", "what is the chatbot", "what is the assistant"],
        [
          "Sono ASTREON, il tuo assistente personale. Rispondo con testi preparati e leggo i nomi delle schede: non uso modelli linguistici né servizi esterni.",
          "Mi chiamo ASTREON e ti aiuto con la dashboard e i tuoi servizi. Tutto avviene nel tuo browser, senza inviare nulla all’esterno."
        ],
        [
          "I am ASTREON, your personal assistant. I answer with prepared texts and read the names of your cards: I use no language model and no external services.",
          "My name is ASTREON and I help you with the dashboard and your services. Everything happens in your browser, nothing is sent out."
        ]),

      e("cantedit", "",
        null,
        ["puoi modific", "puoi aggiung", "puoi elimin", "puoi cancell", "puoi nascond", "puoi rinomin", "puoi riordin", "puoi spost", "puoi creare", "puoi importar", "puoi esportar", "puoi cambiare le", "puoi toccare", "modifichi tu", "aggiungi tu", "elimini tu", "fallo tu", "fammelo tu", "fai tu", "puoi farlo tu", "puoi farlo per me", "lo fai tu", "mi modifichi", "mi aggiungi", "mi elimini", "mi cancelli", "mi nascondi", "cambiami", "aggiungimi", "eliminami", "cancellami", "nascondimi", "modificami"],
        ["can you edit", "can you add", "can you delete", "can you remove", "can you hide", "can you rename", "can you reorder", "can you move", "can you create", "can you import", "can you export", "can you change the", "can you touch", "do it for me", "you do it", "edit it for me", "add it for me", "delete it for me", "change it for me", "hide it for me"],
        [
          "No, schede, dati e codice non li tocco: ti spiego io i passaggi e le modifiche le fai tu (prova con «come aggiungo un servizio»). Posso solo cambiare pagina e accendere o spegnere statistiche per nerd e chatbot, dopo la tua conferma.",
          "Le modifiche le fai tu, io ti guido: chiedimi per esempio «come riordino le schede»."
        ],
        [
          "No, I do not touch cards, data or code: I explain the steps and you make the changes (try “how do I add a service”). I can only change page and turn “NERD STATS” and the chatbot on or off, after your confirmation.",
          "You make the changes, I guide you: ask me for example “how do I reorder the cards”."
        ]),

      e("actions", "",
        null,
        ["azioni sensibili", "azioni sulla", "azione sulla", "fare azioni", "fai azioni", "eseguire azioni", "esegui azioni", "puoi condurre", "puoi eseguire", "puoi agire", "puoi fare azioni", "puoi controllare la dashboard", "puoi usare la dashboard", "puoi usare tu", "puoi comandare", "operazioni sulla", "puoi fare qualcosa sulla", "cosa puoi fare sulla", "comandi"],
        ["sensitive actions", "actions on the dashboard", "action on the dashboard", "do actions", "perform actions", "carry out actions", "can you act", "can you control the dashboard", "can you use the dashboard", "commands", "operations on the", "what can you do on the"],
        [
          "Tre cose, sempre dopo la tua conferma: cambiare pagina («vai a pagina 2»), accendere o spegnere le statistiche per nerd («spegni nerd stats») e spegnere il chatbot. Il resto resta a te.",
          "Posso cambiare pagina, gestire le statistiche per nerd e spegnere il chatbot. Prima di ogni azione ti mostro cosa succede e aspetto il tuo ok."
        ],
        [
          "Three things, always after your confirmation: change page (“go to page 2”), turn “NERD STATS” on or off (“turn off nerd stats”) and switch the chatbot off. The rest is up to you.",
          "I can change page, manage “NERD STATS” and switch the chatbot off. Before each action I show what happens and wait for your ok."
        ]),

      e("openservice", "",
        null,
        ["puoi aprire", "aprire un servizio", "apri un servizio", "aprimi un servizio", "puoi lanciare", "avvia un servizio"],
        ["can you open", "open a service", "open the service", "launch a service"],
        [
          "Cercalo per nome e clicca la riga nell’elenco: si apre in una nuova scheda.",
          "Te lo trovo io, poi un clic sulla riga lo apre in una nuova scheda."
        ],
        [
          "Search it by name and click its row in the list: it opens in a new tab.",
          "I find it, then a click on the row opens it in a new tab."
        ]),

      e("sees", "",
        null,
        ["cosa leggi", "cosa vedi", "cosa guardi", "leggi i miei", "vedi i miei", "puoi vedere", "puoi leggere", "accesso ai miei", "accedi ai miei", "spii", "invii dati", "mandi dati", "invii i miei", "mandi i miei", "registri", "memorizzi", "salvi la chat", "salvi le conversazioni", "salvi i messaggi", "conversazione salvata", "i miei messaggi", "dove vanno le mie", "tracci", "mi spiate", "mi spii", "ci spiate", "ci spii", "mi controlli", "mi sorvegli"],
        ["what do you read", "what do you see", "what do you look at", "read my", "see my", "can you see", "can you read", "access to my", "spy", "send data", "do you send", "do you record", "do you store", "save the chat", "save the conversation", "save my messages", "conversation saved", "my messages", "where do my", "do you track", "are you spying", "do you spy", "are you watching me", "do you monitor"],
        [
          "Per cercare leggo nome, sezione e indirizzo delle schede visibili, senza modificarle. Non invio nulla all’esterno: la chat resta nella pagina finché non premi «Termina chat» o ricarichi.",
          "Leggo solo nomi, sezioni e indirizzi delle schede visibili, e solo quando cerchi. Nulla esce dal tuo dispositivo."
        ],
        [
          "To search I read the name, section and address of the visible cards, without changing them. I send nothing out: the chat stays in the page until you press “End chat” or reload.",
          "I read only names, sections and addresses of the visible cards, and only when you search. Nothing leaves your device."
        ]),

      e("learns", "",
        null,
        ["impari", "ti ricordi", "ricordi le", "migliori", "addestr", "ti aggiorn", "come rispondi", "da dove prendi", "dove trovi le risposte", "come fai a sapere", "ricordarti", "ricordarmi", "ricordi di me", "ti ricorderai"],
        ["do you learn", "do you remember", "do you improve", "trained", "do you update", "how do you answer", "where do you get", "how do you know", "remember me", "will you remember"],
        [
          "No, non imparo e non ricordo le conversazioni: le risposte sono preparate in anticipo. Nel browser tengo solo la posizione del mio pulsante e se sono acceso o spento.",
          "Non apprendo: uso testi preparati e leggo le tue schede quando cerchi. Dopo la chat non resta nulla, a parte la posizione del pulsante e l’interruttore acceso/spento."
        ],
        [
          "No, I do not learn and I do not remember conversations: my answers are prepared in advance. In the browser I keep only the position of my button and whether I am on or off.",
          "I do not learn: I use prepared texts and read your cards when you search. After the chat nothing remains, apart from the button position and the on/off switch."
        ]),

      e("langs", "",
        null,
        ["che lingue parli", "parli inglese", "parli italiano", "in che lingua", "rispondi in inglese", "rispondi in italiano", "parla inglese", "parla italiano"],
        ["what languages", "do you speak", "speak english", "speak italian", "which language", "answer in italian", "answer in english"],
        [
          "Italiano e inglese, come la dashboard. La cambi da «IMPOSTAZIONI», in «OPZIONI», alla voce «LINGUA» e mi adeguo subito."
        ],
        [
          "Italian and English, like the dashboard. You change it from “SETTINGS”, under “OPTIONS”, at “LANGUAGE” and I follow right away."
        ]),

      e("needhttp", "",
        null,
        ["la ricerca non funziona", "non funziona la ricerca", "non trovi nulla", "non riesci a leggere", "non legge le schede", "non vede le schede", "non trova nessun servizio", "perche non cerchi", "perche non trovi", "file://", "da file"],
        ["search does not work", "search doesn't work", "you find nothing", "cannot read the cards", "can't read the cards", "does not see the cards", "why don't you find", "why do you not find", "from a file"],
        [
          "Per leggere le schede la dashboard va aperta dal server locale, non direttamente dal file: altrimenti il browser lo impedisce. Senza, la ricerca non funziona ma le risposte sì. Se stai modificando, concludi prima la modifica."
        ],
        [
          "To read the cards the dashboard has to be opened from the local server, not straight from the file: otherwise the browser forbids it. Without it search does not work but answers do. If you are editing, finish the edit first."
        ]),

      e("sectionsedit", "use",
        null,
        ["nuova sezione", "creare una sezione", "creo una sezione", "aggiungere una sezione", "aggiungo una sezione", "rinomino una sezione", "rinominare una sezione", "rinominare le sezioni", "cambiare nome alla sezione", "eliminare una sezione", "elimino una sezione", "spostare una sezione", "riordinare le sezioni", "una nuova sezione", "creare una nuova sezione", "creo una nuova sezione", "aggiungere una nuova sezione", "aggiungo una nuova sezione", "come creo una sezione", "come creare una sezione", "come aggiungo una sezione"],
        ["new section", "create a section", "add a section", "rename a section", "rename the sections", "delete a section", "remove a section", "move a section", "reorder the sections", "a new section", "create a new section", "add a new section"],
        [
          "Su come gestire le sezioni (creare, rinominare, eliminare, spostare) non ho informazioni: conosco solo le schede dei servizi."
        ],
        [
          "On managing sections (creating, renaming, deleting, moving) I have no information: I only know the service cards."
        ]),

      e("add", "use",
        ["Come aggiungo un servizio?", "How do I add a service?"],
        ["aggiung", "nuovo serv", "inserir", "nuova scheda", "creare un", "creo un", "come creo", "nuovo collegamento", "nuovo link", "metto un", "mettere un"],
        ["add a", "add the", "how do i add", "how to add", "new service", "new card", "create a", "new link", "put a", "insert a"],
        [
          "Da «IMPOSTAZIONI» scegli «MODIFICA», poi premi il riquadro di aggiunta nella sezione che vuoi: servono nome, indirizzo e logo. Premi «AGGIUNGI» e, alla fine, «FISSA».",
          "Entra in «MODIFICA», usa il riquadro di aggiunta della sezione, compila nome, indirizzo e logo e premi «AGGIUNGI». Quando hai finito premi «FISSA»."
        ],
        [
          "From “SETTINGS” choose “EDIT”, then press the add box in the section you want: name, address and logo are needed. Press “ADD” and, at the end, “LOCK”.",
          "Enter “EDIT”, use the add box of the section, fill in name, address and logo and press “ADD”. When you are done press “LOCK”."
        ]),

      e("editdel", "use",
        ["Come modifico o elimino un servizio?", "How do I edit or delete a service?"],
        ["modific", "elimin", "cancell", "rinomin", "rimuov", "icona", "matita", "togliere un", "tolgo un", "cambiare il nome", "cambio il nome", "cambiare l'indirizzo", "cambio l'indirizzo", "la croce", "cosa fa la matita", "cosa fa la x", "la x"],
        ["edit a", "edit the", "delete", "remove", "rename", "icon", "pencil", "change the name", "change the address", "get rid of", "the cross", "what does the pencil", "what does the x"],
        [
          "In «MODIFICA» ogni scheda ha una matita per cambiare nome, indirizzo e icona e una croce per eliminarla (ti chiede conferma). Alla fine premi «FISSA»."
        ],
        [
          "In “EDIT” every card has a pencil to change name, address and icon and a cross to delete it (it asks you to confirm). At the end press “LOCK”."
        ]),

      e("reorder", "use",
        ["Come riordino le schede?", "How do I reorder the cards?"],
        ["riordin", "trascin", "sposta", "ordine", "posizion", "cambiare l'ordine", "cambio l'ordine", "mettere in ordine"],
        ["reorder", "drag", "move", "order", "position", "rearrange", "sort the cards"],
        [
          "In «MODIFICA» trascina le schede dove vuoi; la disposizione si salva quando confermi con «FISSA».",
          "Passa in modalità modifica e trascina le schede nella posizione che preferisci: la nuova disposizione si salva quando confermi."
        ],
        [
          "In “EDIT” drag the cards where you want; the layout is saved when you confirm with “LOCK”.",
          "Switch to edit mode and drag the cards to the position you prefer: the new layout is saved when you confirm."
        ]),

      e("editmode", "use",
        null,
        ["modalita modifica", "entro in modifica", "entrare in modifica", "avvio la modifica", "avviare la modifica", "uscire dalla modifica", "esco dalla modifica", "cosa e la modifica", "cos'e la modifica"],
        ["edit mode", "enter edit", "start editing", "leave edit", "exit edit", "what is edit"],
        [
          "Da «IMPOSTAZIONI» scegli «MODIFICA»: sulle schede compaiono matita, croce e pulsante di visibilità, e puoi trascinarle (anche il mio pulsante). Per uscire premi «FISSA» e conferma o annulla. In modifica non cerco servizi e non cambio pagina."
        ],
        [
          "From “SETTINGS” choose “EDIT”: on the cards a pencil, a cross and a visibility button appear, and you can drag them (my button too). To leave press “LOCK” and confirm or cancel. While editing I do not search services and do not change page."
        ]),

      e("lock", "use",
        ["Come uso «FISSA»?", "How do I use “LOCK”?"],
        ["fissa", "congel", "salvare le modifiche", "salvo le modifiche", "annullare le modifiche", "annullo le modifiche", "scartare le modifiche", "scarto le modifiche", "conferma le modifiche"],
        ["lock", "freeze", "save the changes", "save my changes", "cancel the changes", "discard the changes", "undo the changes"],
        [
          "«FISSA» chiude la modifica: scegli «CONFERMA» per salvare tutto o «ANNULLA» per scartare i cambiamenti.",
          "Quando hai finito premi «FISSA»: con «CONFERMA» salvi modifiche e disposizione, con «ANNULLA» le scarti."
        ],
        [
          "“LOCK” ends the edit: choose “CONFIRM” to save everything or “CANCEL” to discard the changes.",
          "When you are done press “LOCK”: with “CONFIRM” you save changes and layout, with “CANCEL” you discard them."
        ]),

      e("hide", "use",
        ["Come nascondo un servizio?", "How do I hide a service?"],
        ["nascond", "nascost", "mostrare", "visibil", "rendere invisibile", "far sparire", "servizio nascosto", "scheda nascosta", "schede nascoste", "servizi nascosti"],
        ["hide", "hidden", "show a", "visib", "make invisible", "make it disappear", "hidden service", "hidden card", "hidden cards", "hidden services"],
        [
          "In «MODIFICA» ogni scheda ha un pulsante di visibilità per nasconderla o mostrarla; poi conferma con «FISSA». Le schede nascoste non compaiono nella mia ricerca.",
          "Usa il pulsante di visibilità della scheda in «MODIFICA» e conferma con «FISSA». Una scheda nascosta non la trovo nella ricerca."
        ],
        [
          "In “EDIT” every card has a visibility button to hide or show it; then confirm with “LOCK”. Hidden cards do not appear in my search.",
          "Use the card’s visibility button in “EDIT” and confirm with “LOCK”. A hidden card is not found by my search."
        ]),

      e("lang", "use",
        ["Come cambio lingua?", "How do I change language?"],
        ["lingua", "inglese", "italiano", "tradurre la", "tradurre l'interfaccia"],
        ["language", "english", "italian", "translate the"],
        [
          "Da «IMPOSTAZIONI», in «OPZIONI», scegli «LINGUA» per passare da italiano a inglese e viceversa. All’inizio la dashboard usa la lingua del browser, e l’inglese se non è supportata.",
          "La lingua si cambia da «IMPOSTAZIONI», in «OPZIONI», alla voce «LINGUA». Di partenza segue quella del browser; se non è tra quelle previste, usa l’inglese."
        ],
        [
          "From “SETTINGS”, under “OPTIONS”, choose “LANGUAGE” to switch between Italian and English. At first the dashboard uses the browser language, and English if it is not supported.",
          "The language is changed from “SETTINGS”, under “OPTIONS”, at “LANGUAGE”. It starts from the browser language; if it is not one of those available, it uses English."
        ]),

      e("settings", "use",
        null,
        ["impostazioni", "ingranaggio", "dove sono le impost", "apro le impost", "menu"],
        ["settings", "gear", "where are the settings", "open the settings", "menu"],
        [
          "Il pulsante «IMPOSTAZIONI», con l’ingranaggio, apre un menu con «MODIFICA» e «OPZIONI». In «OPZIONI» trovi «LINGUA», «STATISTICHE PER NERD», «CHATBOT» e, in fondo, «ESPORTA» e «IMPORTA». Accanto c’è «CREDITS». Il menu si chiude cliccando nello spazio vuoto lì intorno, e anche quando apri me."
        ],
        [
          "The “SETTINGS” button, with the gear, opens a menu with “EDIT” and “OPTIONS”. In “OPTIONS” you find “LANGUAGE”, “NERD STATS”, “CHATBOT” and, at the bottom, “EXPORT” and “IMPORT”. “CREDITS” is next to it. The menu closes by clicking in the empty space around it, and also when you open me."
        ]),

      e("sections", "use",
        null,
        ["sezione", "sezioni", "categori", "gruppi", "quante schede", "sette schede", "schede per"],
        ["section", "categor", "groups", "how many cards", "seven cards", "cards per"],
        [
          "I servizi sono raggruppati in sezioni, diverse per ogni pagina. A schermo intero ogni sezione mostra sette schede."
        ],
        [
          "Services are grouped in sections, different for each page. At full screen each section shows seven cards."
        ]),

      e("icons", "use",
        null,
        ["icona personalizzata", "personalizzare l'icona", "cambiare icona", "cambiare le icone", "cambio l'icona", "cambio le icone", "mettere un'icona", "metto un'icona", "scegliere l'icona", "scelgo l'icona", "immagine per il servizio", "icona del servizio"],
        ["custom icon", "customize the icon", "change the icon", "change the icons", "put an icon", "choose the icon", "image for the service", "icon of the service"],
        [
          "Il logo è obbligatorio quando aggiungi un servizio e lo cambi con la matita in «MODIFICA». Puoi usare un indirizzo web che restituisce l’icona (per esempio quello del servizio di icone di Google) o un’immagine del progetto con percorso relativo. Altri tipi di indirizzo vengono rifiutati."
        ],
        [
          "The logo is required when you add a service and you change it with the pencil in “EDIT”. You can use a web address that returns the icon (for example the one of Google’s icon service) or an image of the project with a relative path. Other kinds of address are rejected."
        ]),

      e("urls", "use",
        null,
        ["icone", "indirizzi accett", "url accett", "indirizzo valido", "link valid", "quali indirizzi", "che indirizzi", "schema", "https", "http", "immagine incorporata", "icona locale"],
        ["icons", "accepted addresses", "accepted urls", "valid address", "valid link", "which addresses", "scheme", "https", "http", "embedded image", "local icon"],
        [
          "Vanno bene indirizzi normali (http o https) e relativi; per le icone anche immagini locali o incorporate. Tutto il resto viene rifiutato quando aggiungi, modifichi o importi."
        ],
        [
          "Normal addresses (http or https) and relative ones are fine; for icons also local or embedded images. Everything else is rejected when you add, edit or import."
        ]),

      e("placeholder", "use",
        null,
        ["servizi di esempio", "servizi segnaposto", "segnaposto", "placeholder", "servizi gia presenti", "servizi preimpostati", "perche ci sono dei servizi", "sostituire i servizi"],
        ["example services", "placeholder", "preset services", "services already there", "replace the services"],
        [
          "Sono servizi di esempio, con il nome nella lingua dell’interfaccia. Li sostituisci con i tuoi da «IMPOSTAZIONI», in «MODIFICA»."
        ],
        [
          "They are example services, named in the interface language. You replace them with yours from “SETTINGS”, in “EDIT”."
        ]),

      e("credits", "use",
        null,
        ["credit", "autore", "versione", "chi ha creato", "chi ha fatto", "chi ha sviluppato", "sviluppatore", "creatore", "changelog", "novita", "di nuovo", "ultimo aggiornamento", "ultima versione", "aggiornament", "chi l'ha creat", "chi l'ha fatt", "chi l'ha sviluppat", "chi lo ha creato", "chi lo ha fatto", "chi lo ha sviluppato", "chi ha realizzato"],
        ["credit", "author", "version", "who created", "who made", "who developed", "developer", "creator", "changelog", "what's new", "what's new", "what is new", "latest update", "latest version", "update", "who created it", "who made it", "who developed it", "who built it"],
        [
          "«CREDITS», accanto a «IMPOSTAZIONI», mostra progetto, autore, versione e anno. Il progetto è di SOX; le novità di ogni versione sono nel registro delle modifiche."
        ],
        [
          "“CREDITS”, next to “SETTINGS”, shows project, author, version and year. The project is by SOX; what is new in each version is in the changelog."
        ]),

      e("shortcuts", "use",
        null,
        ["scorciatoie", "scorciatoia", "tasti rapidi", "tastiera", "tasto esc"],
        ["shortcut", "keyboard", "hotkey", "esc key"],
        [
          "Con il pannello aperto, Esc lo chiude. Sulle altre scorciatoie della dashboard non ho informazioni."
        ],
        [
          "With the panel open, Esc closes it. On the other shortcuts of the dashboard I have no information."
        ]),

      e("transition", "use",
        null,
        ["effetto", "animazione", "transizione", "sfondo", "sfondi"],
        ["effect", "animation", "transition", "background"],
        [
          "Il cambio pagina ha un effetto di transizione con un’immagine dedicata. Sfondi e immagine di transizione sono stati creati con strumenti di intelligenza artificiale."
        ],
        [
          "Changing page has a transition effect with a dedicated image. The backgrounds and the transition image were created with artificial intelligence tools."
        ]),

      e("saved", "data",
        ["Dove sono salvati i miei dati?", "Where is my data stored?"],
        ["salvat", "dati", "database", "indexeddb", "archivi", "dove finiscono", "dove restano", "dove tieni"],
        ["saved", "stored", "data", "database", "indexeddb", "storage", "where does it go", "where do they stay"],
        [
          "I dati restano nel browser, in uno spazio riservato alla dashboard; con il server locale vengono salvati anche in file sul computer. Cancellare i dati del sito elimina la copia nel browser, quindi conviene esportare ogni tanto.",
          "Tutto vive nel profilo del tuo browser e, con il server locale, anche in file sul computer. Se svuoti i dati del sito perdi la copia nel browser: esporta ogni tanto."
        ],
        [
          "Your data stays in the browser, in a space reserved for the dashboard; with the local server it is also saved in files on your computer. Clearing the site data deletes the copy in the browser, so it is worth exporting now and then.",
          "Everything lives in your browser profile and, with the local server, also in files on your computer. If you clear the site data you lose the copy in the browser: export now and then."
        ]),

      e("export", "data",
        ["Come esporto o importo i dati?", "How do I export or import my data?"],
        ["esport", "import", "backup", "copia di sicurezza", "copie di sicurezza", "integra", "sostituisc", "merge"],
        ["export", "import", "backup", "restore", "merge", "replace"],
        [
          "Da «IMPOSTAZIONI», in «OPZIONI», «ESPORTA» e «IMPORTA» lavorano una pagina alla volta. Importando scegli se integrare i dati o sostituire tutto, e la dashboard conserva prima lo stato precedente. Il file contiene l’elenco dei tuoi servizi: tienilo al sicuro e non pubblicarlo."
        ],
        [
          "From “SETTINGS”, under “OPTIONS”, “EXPORT” and “IMPORT” work one page at a time. When importing you choose whether to merge the data or replace everything, and the dashboard first keeps the previous state. The file holds the list of your services: keep it safe and do not publish it."
        ]),

      e("merge", "data",
        null,
        ["cos'e il merge", "differenza tra integra", "integrare o sostituire", "integra e sostituisc", "cosa significa integra", "cosa significa sostituisc", "sostituire tutto", "unire i dati", "unire le esportazioni"],
        ["what is merge", "difference between merge", "merge or replace", "merge and replace", "what does merge mean", "what does replace", "replace all", "combine the data"],
        [
          "«INTEGRA» aggiunge solo i servizi mancanti (se uno esiste già con valori diversi puoi scegliere se aggiornarlo). «SOSTITUISCI TUTTO» rimpiazza la configurazione della pagina con quella del file. Prima di importare la dashboard salva lo stato precedente, così puoi tornare indietro."
        ],
        [
          "“MERGE” adds only the missing services (if one already exists with different values you can choose whether to update it). “REPLACE ALL” swaps the page’s configuration with the file’s. Before importing the dashboard saves the previous state, so you can go back."
        ]),

      e("restoreprev", "data",
        null,
        ["ripristina salvataggio", "ripristinare il salvataggio", "salvataggio precedente", "importato per sbaglio", "importazione sbagliata", "annullare l'importazione", "annullo l'importazione", "tornare indietro dopo", "ho sbagliato import"],
        ["restore previous", "previous save", "imported by mistake", "wrong import", "undo the import", "undo an import", "go back after"],
        [
          "Nel pannello di importazione c’è il pulsante per ripristinare il salvataggio precedente, che la dashboard crea da sola prima di ogni importazione."
        ],
        [
          "In the import panel there is a button to restore the previous save, which the dashboard creates by itself before every import."
        ]),

      e("deletedata", "data",
        null,
        ["cancellare i dati", "cancello i dati", "svuotare", "svuoto", "cronologia", "cache", "dati del sito", "perdo i dati", "perdere i dati", "perdita di dati"],
        ["clear the data", "clear the site", "clearing", "history", "cache", "site data", "lose my data", "losing data", "data loss"],
        [
          "Cancellare i dati del sito elimina i tuoi servizi, a meno che tu usi il server locale con il salvataggio su file. «ESPORTA» prima da «IMPOSTAZIONI»: il file è l’unica copia fuori dal browser."
        ],
        [
          "Clearing the site data deletes your services, unless you use the local server with saving to files. Export first from “SETTINGS”: the file is the only copy outside the browser."
        ]),

      e("nodata", "data",
        ["Perché non vedo i miei servizi?", "Why can’t I see my services?"],
        ["non vedo i miei", "non vedo piu", "servizi spariti", "sono spariti", "e vuota", "e vuoto", "dashboard vuota", "tutto vuoto", "non ci sono piu", "ho perso i servizi", "non trovo i miei servizi"],
        ["can't see my", "cannot see my", "services disappeared", "are gone", "it is empty", "empty dashboard", "all empty", "lost my services", "my services are missing", "can’t see my", "can't find my services"],
        [
          "Ogni indirizzo ha il suo archivio nel browser: la prima volta dal server locale parti dai servizi di esempio e importi una volta la tua esportazione. Se hai cancellato i dati del sito e non hai né un’esportazione né i file del server, non posso recuperarli."
        ],
        [
          "Each address has its own storage in the browser: the first time from the local server you start with the example services and import your export once. If you cleared the site data and have neither an export nor the server files, I cannot recover them."
        ]),

      e("files", "data",
        ["Come salvo i dati su file?", "How do I save the data to files?"],
        ["su file", "in un file", "salvataggio su file", "dati su file", "server locale", "127.0.0.1", "8765", "file di dati", "cartella dati", "page1.json", "page2.json", "data_dir", "service_webpage_data_dir", "backups", "copie vecchie"],
        ["to files", "in a file", "saving to file", "data in a file", "local server", "127.0.0.1", "8765", "data files", "data folder", "page1.json", "page2.json", "data_dir", "service_webpage_data_dir", "backups", "older copies"],
        [
          "Con il server locale i dati si leggono da file sul computer all’apertura e si riscrivono dopo ogni modifica, e restano fino a trenta copie precedenti (una ogni dieci minuti al massimo).",
          "La cartella dei dati si può scegliere ma deve stare fuori dalla cartella della dashboard e, meglio, lontana dal repository: contiene l’elenco dei tuoi servizi. Se non ne scegli una, ne viene usata una nel tuo profilo utente."
        ],
        [
          "With the local server the data is read from files on the computer when you open and rewritten after every change, and up to thirty previous copies are kept (one every ten minutes at most).",
          "The data folder can be chosen but must be outside the dashboard folder and, better, away from the repository: it holds the list of your services. If you choose none, one in your user profile is used."
        ]),

      e("server", "data",
        null,
        ["come avvio il server", "avviare il server", "avvio il server", "install-stats", "uninstall-stats", "attivita pianificata", "all'accesso", "ad ogni accesso", "sposto la cartella", "rinomino la cartella", "python", "stats_server", "come installo il server", "installare il server"],
        ["start the server", "how do i start the server", "install-stats", "uninstall-stats", "scheduled task", "at logon", "at every logon", "move the folder", "rename the folder", "python", "stats_server", "install the server"],
        [
          "Su Windows c’è uno script di installazione, nella cartella del programma locale, che lo avvia a ogni accesso; poi usi l’indirizzo locale come pagina iniziale. In alternativa lo avvii a mano con Python. Se sposti o rinomini la cartella del progetto rilancia lo script. Il salvataggio su file è provato solo su Windows."
        ],
        [
          "On Windows there is an install script, in the local program folder, that starts it at every login; then you use the local address as your start page. Otherwise you start it by hand with Python. If you move or rename the project folder run the script again. Saving to files is tested on Windows only."
        ]),

      e("serverdown", "data",
        null,
        ["server non raggiungibile", "server spento", "avviso server", "il server non risponde", "porta occupata", "porta gia in uso", "reload", "ricarica la pagina", "avviso di ricarica", "409", "un'altra scheda", "altra scheda ha cambiato", "aggiornamento automatico", "non si aggiorna", "altro browser", "aggiornamento sospeso"],
        ["server unreachable", "server is off", "server notice", "server does not respond", "port in use", "port already", "reload", "reload the page", "reload notice", "409", "another tab", "another tab has changed", "automatic update", "does not update", "other browser", "updates paused"],
        [
          "Se il server non risponde compare un avviso che spiega il motivo e cosa fare: le modifiche restano nel browser fino al ritorno e gli aggiornamenti degli altri browser riprendono da soli. Quando un’altra scheda o un altro browser salva dati più recenti, la pagina li carica da sola; se stai modificando aspetta che tu finisca, e se non riesce ti avvisa con il motivo. Se la porta è occupata il programma si ferma e lo segnala. Gli avvisi compaiono uno alla volta in basso a sinistra, in ordine di priorità. La × piccola li chiude; se il problema resta, tornano dopo aver ricaricato la pagina."
        ],
        [
          "If the server does not respond a notice appears that explains the reason and what to do: the changes stay in the browser until it is back and updates from other browsers resume by themselves. When another tab or browser saves newer data the page loads it by itself; while you are editing it waits for you to finish, and if it cannot it tells you the reason. If the port is busy the program stops and tells you. Notices appear one at a time at the bottom left, in order of priority. The small × closes them; if the problem remains, they come back after reloading the page."
        ]),

      e("logocheck", "data",
        null,
        ["logo non caricato", "loghi non caricati", "logo non si carica", "logo non si vede", "icona non si carica", "icona mancante", "controllo loghi", "avviso loghi", "pannello loghi", "correggi in seguito", "logo rotto", "avviso arancione"],
        ["logo not loading", "logos not loading", "logo does not load", "logo missing", "icon not loading", "missing icon", "logo check", "logo notice", "logo panel", "fix later", "broken logo", "orange notice"],
        [
          "Se un logo non si carica, dopo il caricamento compare un pannello al centro con i nomi dei servizi interessati e la loro pagina. «Correggi in seguito» lo chiude e lascia un avviso arancione in basso a sinistra; «Modifica» apre una scheda per ogni servizio, con l’anteprima del nuovo logo, «Salva» per passare al successivo e una × per rimandare quel servizio. Quando tutti i loghi sono corretti l’avviso sparisce da solo."
        ],
        [
          "If a logo does not load, after the page has loaded a panel appears in the centre with the names of the affected services and their page. “Fix later” closes it and leaves an orange notice at the bottom left; “Edit” opens one card for each service, with a preview of the new logo, “Save” to go to the next one and an × to postpone that service. When all the logos are correct the notice disappears by itself."
        ]),

      e("nerd", "data",
        ["Cos’è Nerd Stats?", "What is Nerd Stats?"],
        ["nerd", "stats", "statistic", "cpu", "gpu", "ram", "prestazioni del pc", "consumo", "a cosa serve nerd", "a cosa servono le statistiche", "a cosa serve la statistica", "cosa sono le statistiche", "cos'e nerd", "cosa e nerd"],
        ["nerd", "stats", "statistic", "cpu", "gpu", "ram", "pc performance", "usage", "what is nerd", "what are nerd", "what do the stats", "what are the stats"],
        [
          "Nerd Stats è un pannello facoltativo con l’uso di processore, memoria, scheda video e disco. Richiede il server locale ed è provato solo su Windows. Lo attivi da «IMPOSTAZIONI», in «OPZIONI», o scrivendomi «attiva nerd stats».",
          "Mostra le statistiche del computer (processore, memoria, scheda video, disco). Funziona solo con il server locale avviato ed è provato solo su Windows. Si accende da «IMPOSTAZIONI», in «OPZIONI»."
        ],
        [
          "“NERD STATS” is an optional panel with the use of processor, memory, graphics card and disk. It needs the local server and is tested on Windows only. You turn it on from “SETTINGS”, under “OPTIONS”, or by writing “turn on nerd stats”.",
          "It shows your computer’s statistics (processor, memory, graphics card, disk). It works only with the local server running and is tested on Windows only. You turn it on from “SETTINGS”, under “OPTIONS”."
        ]),

      e("project", "data",
        ["Cos’è questo progetto?", "What is this project?"],
        ["progetto", "service webpage", "a cosa serve", "che cos", "cos'e", "cosa e questa", "cosa e questo", "di cosa si tratta", "che roba"],
        ["project", "service webpage", "what is this", "what's this", "what is service", "what is it for", "what is this about"],
        [
          "Service Webpage è una pagina iniziale personalizzabile in stile cyber, con due pagine di collegamenti ai tuoi servizi. Funziona nel browser, senza account né compilazione."
        ],
        [
          "Service Webpage is a customizable start page in a cyber style, with two pages of links to your services. It runs in the browser, with no account and no build step."
        ]),

      e("install", "data",
        null,
        ["come installo", "installazione", "come si apre", "come lo apro", "come avvio", "come parto", "per iniziare", "come inizio", "scaricare", "download", "requisiti", "guida rapida", "quick start", "serve installare", "devo installare", "bisogna installare", "occorre installare", "serve qualcosa per", "serve altro"],
        ["how do i install", "installation", "how do i open", "how to open", "how do i start", "to get started", "how do i begin", "download", "requirements", "quick start", "need to install", "do i have to install", "have to install", "do i need anything"],
        [
          "Non serve installare nulla: copia il progetto, apri la pagina principale in un browser Chromium e sostituisci i servizi di esempio con i tuoi. Il server locale è facoltativo e serve solo per il salvataggio su file e Nerd Stats."
        ],
        [
          "Nothing to install: copy the project, open the main page in a Chromium browser and replace the example services with yours. The local server is optional and is only needed for saving to files and “NERD STATS”."
        ]),

      e("browser", "data",
        ["Su quali browser funziona?", "Which browsers does it work on?"],
        ["quale browser", "quali browser", "chrome", "firefox", "safari", "edge", "brave", "opera", "funziona su", "compatibil", "telefono", "smartphone", "cellulare", "tablet", "mobile", "android", "iphone", "mac", "linux", "windows"],
        ["which browser", "what browser", "browsers", "chrome", "firefox", "safari", "edge", "brave", "opera", "works on", "compatib", "phone", "smartphone", "tablet", "mobile", "android", "iphone", "mac", "linux", "windows"],
        [
          "È provato automaticamente su Chromium (Chrome, Edge e simili); gli altri browser no. Salvataggio su file e Nerd Stats sono provati su Windows. Per smartphone, tablet e altri sistemi: dati insufficienti per dirlo."
        ],
        [
          "It is tested automatically on Chromium (Chrome, Edge and similar); other browsers are not. Saving to files and “NERD STATS” are tested on Windows. For smartphones, tablets and other systems: insufficient data to say."
        ]),

      e("account", "data",
        null,
        ["account", "registr", "login", "accesso con", "password", "iscrizione", "senza internet", "offline", "serve internet", "connessione", "salva password", "salvi le password", "le mie password", "password"],
        ["account", "sign up", "register", "login", "log in", "password", "offline", "without internet", "need internet", "connection", "save passwords", "store passwords", "my passwords"],
        [
          "Nessun account: funziona tutto nel browser. Caratteri e alcune icone arrivano da Google, quindi senza rete potrebbero non vedersi; per il resto non ho informazioni sufficienti."
        ],
        [
          "No account: everything works in the browser. Fonts and some icons come from Google, so without a network they may not show; for the rest I have insufficient information."
        ]),

      e("privacy", "data",
        ["Quali richieste esterne fa?", "Which external requests does it make?"],
        ["privacy", "google", "font", "favicon", "richieste esterne", "tracci", "analytics", "cookie", "telemetria", "dati all'autore", "invia dati", "manda dati", "spedisce", "chi vede i miei dati", "chi puo vedere"],
        ["privacy", "google", "font", "favicon", "external", "track", "analytics", "cookie", "telemetry", "data to the author", "sends data", "who sees my data", "who can see"],
        [
          "Nessuna analisi e nessun dato inviato all’autore. Il browser contatta Google per i caratteri e per le icone che usano il suo servizio, e così Google vede il dominio di quei servizi: con icone e caratteri locali non succede. Io non faccio richieste di rete."
        ],
        [
          "No analytics and no data sent to the author. The browser contacts Google for the fonts and for the icons that use its service, so Google sees the domain of those services: with local icons and fonts this does not happen. I make no network requests."
        ]),

      e("security", "data",
        ["È sicura la dashboard?", "Is the dashboard secure?"],
        ["sicur", "vulnerabil", "attacc", "hacker", "csp", "rischi", "pericol", "protetta", "protezione"],
        ["secur", "safe", "vulnerab", "attack", "hacker", "csp", "risks", "danger", "protect"],
        [
          "Nomi, indirizzi e icone vengono controllati prima dell’uso e mai inseriti come codice nella pagina. Il server locale è raggiungibile solo dal tuo computer, controlla da dove arrivano le richieste e offre solo i file della dashboard, mai dati o copie. Un limite: un altro programma o un altro utente Windows sullo stesso computer può raggiungerlo. È la descrizione di ciò che è stato fatto, non una garanzia."
        ],
        [
          "Names, addresses and icons are checked before use and never inserted as code into the page. The local server is reachable only from your computer, checks where requests come from and serves only the dashboard files, never data or backups. One limit: another program or another Windows user on the same computer can reach it. This describes what was done, not a guarantee."
        ]),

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
        [
          "Il codice usa la licenza PolyForm Noncommercial 1.0.0, per uso non commerciale. Il copyright è di SOX; componenti e immagini di terzi hanno condizioni proprie. Non sono un consulente legale: per un uso commerciale leggi il testo della licenza."
        ],
        [
          "The code uses the PolyForm Noncommercial 1.0.0 license, for non-commercial use. The copyright is SOX’s; third-party components and images have their own terms. I am not a legal advisor: for commercial use read the license text."
        ]),

      e("ai", "data",
        null,
        ["intelligenza artificiale", "sviluppato con", "fatto con l'ia", "creato con l'ia", "immagini ia", "immagini generate"],
        ["artificial intelligence", "developed with", "made with ai", "created with ai", "ai images", "generated images"],
        [
          "Il progetto è stato sviluppato con strumenti di intelligenza artificiale, su indicazioni dell’autore; con gli stessi sono stati creati gli sfondi e l’immagine di transizione. Le immagini generate possono somigliare a opere esistenti, e l’autore non assicura che non violino diritti di terzi."
        ],
        [
          "The project was developed with artificial intelligence tools, under the author’s direction; the same tools created the backgrounds and the transition image. Generated images may resemble existing works, and the author does not ensure they do not infringe third-party rights."
        ]),

      e("disclaimer", "data",
        null,
        ["garanzia", "responsabilit", "disclaimer", "esclusione", "danni", "tutela legale"],
        ["warranty", "liabil", "disclaimer", "damage", "legal"],
        [
          "Il software è fornito «così com’è», senza garanzie: nei limiti di legge l’autore non risponde dei danni, perdita di dati compresa, quindi le copie di sicurezza sono una tua responsabilità. Sei responsabile anche dei contenuti che aggiungi e del rispetto dei termini dei servizi che colleghi. Nomi e marchi di terzi sono dei rispettivi proprietari."
        ],
        [
          "The software is provided “as is”, without warranties: within legal limits the author is not liable for damages, data loss included, so backups are your responsibility. You are also responsible for the content you add and for respecting the terms of the services you link. Third-party names and trademarks belong to their owners."
        ]),

      e("contribute", "data",
        null,
        ["contribu", "segnalare un problema", "segnalo un problema", "segnalare un bug", "ho trovato un bug", "ho trovato un errore", "bug", "issue", "pull request", "proporre", "suggerire una modifica", "migliorare il progetto"],
        ["contribut", "report a problem", "report a bug", "found a bug", "found an error", "bug", "issue", "pull request", "propose", "suggest a change", "improve the project"],
        [
          "Segnalazioni e contributi sono benvenuti: apri una segnalazione per un problema o un’idea; le proposte possono essere accettate o rifiutate. Inviando un contributo confermi di averne il diritto e che segue la licenza del progetto. Non inserire dati personali, esportazioni o copie di sicurezza."
        ],
        [
          "Reports and contributions are welcome: open an issue for a problem or an idea; proposals may be accepted or declined. By submitting a contribution you confirm you have the right to it and that it follows the project license. Do not include personal data, exports or backups."
        ]),

      e("layout", "data",
        null,
        ["struttura del progetto", "cartelle del progetto", "quali file", "che file", "com'e fatto", "come e fatto", "repository", "com'e fatta", "fatta la cartella", "cartella del progetto", "com'e organizzato", "come e organizzato"],
        ["project structure", "project folders", "which files", "what files", "how is it made", "how is it built", "repository", "how is it organised", "how is it organized", "project folder", "how is the folder"],
        [
          "C’è una pagina principale con barra di navigazione ed effetti di sfondo, che contiene le due pagine di servizi, più cartelle per le traduzioni, gli script condivisi, il server locale facoltativo, l’effetto di cambio pagina e me."
        ],
        [
          "There is a main page with the navigation bar and background effects, which holds the two pages of services, plus folders for the translations, the shared scripts, the optional local server, the page-change effect and me."
        ]),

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
        [
          "In modifica premi «FISSA» e scegli «ANNULLA»: le modifiche non confermate vengono scartate. Se hai importato per sbaglio, nel pannello di importazione c’è il pulsante per ripristinare il salvataggio precedente."
        ],
        [
          "While editing press “LOCK” and choose “CANCEL”: unconfirmed changes are discarded. If you imported by mistake, in the import panel there is a button to restore the previous save."
        ]),

      e("confused", "",
        null,
        ["non capisci", "non hai capito", "non mi capisci", "non rispondi", "inutile", "stupido", "non e quello", "non e questo", "risposta sbagliata", "non mi aiuti", "sei lento", "troppo lento", "lento", "risposta sbagliata", "e sbagliata", "sbagliata la risposta"],
        ["you don't understand", "you do not understand", "you didn't understand", "you did not understand", "you don't answer", "useless", "stupid", "wrong answer", "not what i asked", "that is wrong", "you don't help", "you are slow", "too slow", "that is wrong"],
        [
          "Forse non ho capito: riprova con altre parole oppure scegli un argomento.",
          "Non ho colto bene. Posso cercare servizi e spiegarti dashboard e dati: riformula o scegli un argomento."
        ],
        [
          "Maybe I did not get it: try other words or pick a topic.",
          "I did not quite catch that. I can look up services and explain the dashboard and data: rephrase or pick a topic."
        ]),

      e("outside", "",
        null,
        ["meteo", "che ore", "che ora", "che giorno", "che data", "barzelletta", "raccontami", "notizie", "traduci", "calcola", "quanto fa", "ricetta", "musica", "canzone", "film", "calcio", "partita", "oroscopo", "chi ha vinto", "capitale di", "scrivi una", "scrivimi", "genera", "disegna", "programma", "codice per", "cerca su google", "cerca sul web", "cerca su internet", "cerca online", "cerca in rete", "tempo fa", "previsioni", "che tempo"],
        ["weather", "what time", "what day", "what date", "joke", "tell me a", "news", "translate", "calculate", "how much is", "recipe", "music", "song", "movie", "football", "match", "horoscope", "who won", "capital of", "write a", "write me", "generate", "draw", "code for", "search google", "search the web", "search online", "search the internet", "what's the weather", "how is the weather"],
        [
          "Questo esula da ciò che posso fare: conosco i tuoi servizi e la dashboard, senza accesso a internet.",
          "Su questo non posso aiutarti: lavoro solo con la dashboard e i tuoi servizi. Posso cercare un servizio o spiegarti come usare la dashboard.",
          "Fuori dalla mia portata: non uso fonti esterne. Ti aiuto con i servizi, la dashboard e i dati."
        ],
        [
          "That is beyond what I can do: I know your services and the dashboard, with no internet access.",
          "I cannot help with that: I only work with the dashboard and your services. I can look up a service or explain how to use the dashboard.",
          "Out of my reach: I do not use external sources. I help with services, the dashboard and data."
        ]),

      e("share", "data",
        null,
        ["condividere", "condivido", "condivisione", "piu computer", "altro computer", "altri computer", "altri dispositivi", "altro dispositivo", "sincronizz", "portare i miei dati", "spostare i dati", "trasferire"],
        ["share", "sharing", "more than one computer", "another computer", "other computers", "other devices", "another device", "sync", "move my data", "transfer"],
        [
          "Tra browser sullo stesso PC, con il server locale, i dati si aggiornano da soli. Tra dispositivi diversi non risulta una sincronizzazione automatica: si esporta da una parte e si importa dall’altra, da «IMPOSTAZIONI». Il file contiene l’elenco dei tuoi servizi, quindi non pubblicarlo."
        ],
        [
          "Between browsers on the same PC, with the local server, the data updates by itself. There is no automatic sync between different devices that I know of: you export on one side and import on the other, from “SETTINGS”. The file holds the list of your services, so do not publish it."
        ]),

      e("price", "data",
        null,
        ["gratis", "costo", "quanto costa", "prezzo", "a pagamento", "abbonamento", "gratuito", "si paga"],
        ["free of charge", "is it free", "cost", "how much does it cost", "price", "paid", "subscription", "do i have to pay"],
        [
          "Nel progetto non risultano prezzi né abbonamenti, e non serve alcun account. L’uso è regolato da una licenza per usi non commerciali."
        ],
        [
          "The project shows no prices or subscriptions, and no account is needed. Use is governed by a license for non-commercial use."
        ]),

      e("source", "data",
        null,
        ["open source", "codice sorgente", "dove trovo il codice", "dove e il codice", "github", "repository", "scaricare il codice", "codice pubblico", "modificare il codice", "modifico il codice", "cambiare il codice", "posso modificare il codice"],
        ["open source", "source code", "where is the code", "where can i find the code", "github", "repository", "download the code", "public code", "modify the code", "change the code", "edit the code"],
        [
          "Il codice è pubblico su GitHub, nel repository Service Webpage. La licenza permette di leggerlo e modificarlo per usi non commerciali, quindi non è open source in senso stretto."
        ],
        [
          "The code is public on GitHub, in the Service Webpage repository. The license lets you read and modify it for non-commercial use, so it is not open source in the strict sense."
        ]),

      e("whoami", "",
        null,
        ["sai chi sono", "chi sono io", "come mi chiamo", "il mio nome", "conosci il mio nome"],
        ["do you know who i am", "who am i", "what is my name", "do you know my name"],
        [
          "Non so chi sei: conosco solo ciò che scrivi qui e i nomi dei servizi, e solo mentre me lo chiedi.",
          "Non ho dati personali su di te, solo i nomi dei servizi della dashboard quando mi chiedi di cercarli."
        ],
        [
          "I do not know who you are: I only know what you write here and the names of the services, and only while you ask.",
          "I have no personal data about you, only the names of the dashboard services when you ask me to search them."
        ]),

      e("pages", "use",
        null,
        ["terza pagina", "piu pagine", "piu di due pagine", "aggiungere una pagina", "altre pagine", "pagina in piu", "nuova pagina", "creare una pagina"],
        ["third page", "more pages", "more than two pages", "add a page", "other pages", "extra page", "new page", "create a page"],
        [
          "Le pagine sono due e non risulta un modo per aggiungerne. Dentro ogni pagina i servizi sono divisi in sezioni."
        ],
        [
          "There are two pages and there is no known way to add more. Inside each page the services are divided into sections."
        ]),

      e("limits", "use",
        null,
        ["piu di sette", "quante schede posso", "limite di schede", "numero massimo", "massimo di schede", "quanti servizi posso"],
        ["more than seven", "how many cards can", "card limit", "maximum number", "maximum of cards", "how many services can"],
        [
          "A schermo intero ogni sezione mostra sette schede. Su un limite massimo di schede o servizi non ho informazioni."
        ],
        [
          "At full screen each section shows seven cards. On a maximum number of cards or services I have no information."
        ]),

      e("astreonname", "",
        null,
        ["cosa significa astreon", "significato di astreon", "perche astreon", "perche ti chiami", "che nome e", "origine del nome"],
        ["what does astreon mean", "meaning of astreon", "why astreon", "why are you called", "what kind of name", "origin of the name"],
        "ASTREON è il nome del tuo assistente personale; sul significato del nome non ho informazioni.",
        "ASTREON is the name of your personal assistant; about the meaning of the name I have no information."),

      e("disable", "",
        null,
        ["disattivo il chatbot", "disattivare il chatbot", "disattivare astreon", "disattivo astreon", "spegnere astreon", "spegnere il chatbot", "togliere astreon", "toglierti", "rimuovere astreon", "rimuovere il chatbot", "nascondere astreon", "nascondere il chatbot", "non voglio astreon", "non voglio il chatbot", "disabilitare", "spegnere astreon", "spegnere il chatbot", "tolgo il chatbot", "disattivare il chatbot", "attivare il chatbot", "riattivare il chatbot", "interruttore chatbot", "nascondere astreon"],
        ["disable the chatbot", "disable astreon", "turn off astreon", "turn off the chatbot", "remove astreon", "remove the chatbot", "hide astreon", "hide the chatbot", "i don't want astreon", "i don't want the chatbot", "switch you off", "turn off astreon", "turn off the chatbot", "remove the chatbot", "disable the chatbot", "enable the chatbot", "chatbot switch", "hide astreon"],
        [
          "Sì: da «IMPOSTAZIONI», in «OPZIONI», c’è l’interruttore «CHATBOT», oppure puoi scrivermi «disattiva chatbot» e dopo la tua conferma mi spengo. Spento, il mio pulsante non compare più; mi riaccendi dall’interruttore e la conversazione riparte da capo."
        ],
        [
          "Yes: in “SETTINGS”, under “OPTIONS”, there is the “CHATBOT” switch, or you can write “turn off chatbot” and after your confirmation I switch off. When it is off my button no longer appears; you turn me back on from the switch and the conversation starts over."
        ]),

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
          "Scrivi il nome di un servizio per trovarlo, chiedimi come si fa qualcosa nella dashboard (per esempio aggiungere o riordinare le schede) o dove finiscono i tuoi dati. Se non sai da dove cominciare, scegli un argomento qui sotto.",
          "Tre strade: il nome di un servizio, una domanda su come usare la dashboard o una sui tuoi dati. Qui sotto trovi alcuni argomenti pronti."
        ],
        [
          "Write the name of a service to find it, ask me how to do something in the dashboard (for example add or reorder cards) or where your data goes. If you do not know where to start, pick a topic below.",
          "Three ways: the name of a service, a question about using the dashboard or one about your data. Below you find some ready topics."
        ]),

      e("broken", "",
        null,
        ["non funziona", "non va", "e rotto", "c'e un errore", "ho un problema", "mi da errore", "errore", "problema con", "si e bloccato", "bloccata", "non carica"],
        ["does not work", "doesn't work", "not working", "it is broken", "there is an error", "i have a problem", "gives me an error", "error", "problem with", "it froze", "stuck", "does not load"],
        [
          "Se la ricerca non funziona, apri la dashboard dal suo server locale e non direttamente dal file. Se il problema riguarda i dati, controlla di avere un’esportazione o i file del server locale. Per segnalarlo al progetto puoi aprire una segnalazione nel repository."
        ],
        [
          "If search does not work, open the dashboard from its local server and not straight from the file. If the problem concerns data, check that you have an export or the local server files. To report it to the project you can open an issue in the repository."
        ]),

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
        [
          "Le versioni pubblicate sono del 2026; le prime versioni di sviluppo erano private. Le date sono nel registro delle modifiche."
        ],
        [
          "The published versions are from 2026; the first development versions were private. The dates are in the changelog."
        ]),

      e("autosave", "data",
        null,
        ["salva automaticamente", "salvataggio automatico", "quando salva", "si salva da solo", "salva da sola", "come salva", "come funziona il salvataggio"],
        ["saves automatically", "automatic save", "autosave", "when does it save", "does it save by itself", "how does it save", "how does saving work"],
        [
          "Le modifiche si salvano quando chiudi la modifica con «FISSA» e confermi; con il server locale i file sul computer si aggiornano circa un secondo dopo."
        ],
        [
          "Changes are saved when you end editing with “LOCK” and confirm; with the local server the files on the computer are updated about a second later."
        ]),

      e("recover", "data",
        null,
        ["ho perso", "recupero", "recuperare", "ripristino i dati", "ripristinare i dati", "tornare ai dati", "dati persi"],
        ["i lost", "recover", "get my data back", "restore my data", "lost data", "lost everything"],
        [
          "«IMPORTA» la tua esportazione da «IMPOSTAZIONI». Con il server locale i dati sono anche nei file sul computer, con fino a trenta copie precedenti. Senza né l’una né l’altra non posso recuperare nulla."
        ],
        [
          "“IMPORT” your export from “SETTINGS”. With the local server the data is also in the files on the computer, with up to thirty previous copies. With neither I cannot recover anything."
        ]),

      e("colors", "use",
        null,
        ["cambiare i colori", "cambio i colori", "cambiare sfondo", "cambio lo sfondo", "cambiare lo sfondo", "tema", "personalizzare l'aspetto", "cambiare l'aspetto", "dark mode", "modalita scura"],
        ["change the colors", "change the colours", "change the background", "theme", "customize the look", "change the look", "dark mode"],
        "Non ho informazioni su opzioni per cambiare colori, sfondi o tema da «IMPOSTAZIONI»: le modifiche che conosco riguardano servizi, sezioni, lingua e dati.",
        "I have no information about options to change colors, backgrounds or theme from “SETTINGS”: the changes I know about concern services, sections, language and data."),

      e("persist", "use",
        null,
        ["chiudo il pannello", "chiudere il pannello", "ricarico la pagina", "ricaricare la pagina", "aggiorno la pagina", "aggiornare la pagina", "se chiudo", "se ricarico", "se esco"],
        ["close the panel", "closing the panel", "reload the page", "refresh the page", "if i close", "if i reload", "if i leave"],
        [
          "Chiudendo con l’icona, con Esc o con un clic accanto la conversazione resta, e resta anche quando cambi pagina. Si cancella se ricarichi la pagina o premi «Termina chat»."
        ],
        [
          "If you close with the icon, with Esc or with a click next to it the conversation stays, and it stays when you change page too. It is deleted if you reload the page or press “End chat”."
        ])
    ]
  };
})();
