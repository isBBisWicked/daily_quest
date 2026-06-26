# Daily Quest

Piccola app per trasformare le cose da fare in missioni giornaliere.

L’idea è semplice: aggiungi una quest, la completi, prendi XP e fai finta che rispondere alle email o studiare procedura penale sia parte di una campagna epica.

Niente account, niente pubblicità, niente frasi motivazionali da palestra alle sei del mattino. Solo una lista di cose da fare che prova a non farti odiare la produttività.

## Cosa fa

* Aggiunge missioni giornaliere
* Segna le missioni come completate
* Assegna 20 XP per ogni missione completata
* Calcola automaticamente livello e progresso
* Salva tutto nel browser tramite `localStorage`
* Permette di resettare la giornata

## Come funziona

Ogni missione completata vale 20 XP.

Ogni 100 XP sali di livello.

Esempio:

```text
5 missioni completate = 100 XP = Livello 2
```

Non risolverà tutti i problemi della vita, ma almeno vedere una barra che si riempie dà una soddisfazione che non vogliamo analizzare troppo.

## Avvio

Non serve installare nulla.

```bash
git clone https://github.com/TUO-USERNAME/daily-quest.git
```

Poi apri la cartella e avvia `index.html` nel browser.

Fine. Più semplice di così, solo un foglio scritto a penna.

## Struttura del progetto

```text
daily-quest/
├── index.html
├── style.css
├── script.js
└── README.md
```

* `index.html` contiene la struttura della pagina
* `style.css` gestisce grafica, layout e responsive
* `script.js` aggiunge le funzioni dell’app e salva le missioni
* `README.md` prova a spiegare tutto senza fare il professore

## Tecnologie

Il progetto usa solo:

* HTML
* CSS
* JavaScript
* LocalStorage del browser

Nessun framework, nessuna dipendenza, nessun `npm install` che ti apre ventisette problemi prima ancora di iniziare.

## Idee per i prossimi aggiornamenti

* Modalità chiara e scura
* Badge per obiettivi raggiunti
* Missioni con difficoltà e XP diversi
* Calendario delle streak
* Drag and drop per ordinare le quest
* Animazione al passaggio di livello
* Statistiche settimanali
* Esportazione e importazione delle missioni

## Nota importante

Daily Quest funziona meglio se non aggiungi cinquanta missioni alle 8:00 del mattino per poi guardarle alle 23:40 con lo stesso spirito con cui si guarda la bolletta della luce.

Poche missioni, fatte bene.

Come una domenica calabrese: si parte tranquilli, poi all’improvviso ci sono dodici cose da fare, due parenti che chiamano e qualcuno che ti chiede di sistemare il Wi-Fi.

## Licenza

Puoi usare, modificare e migliorare il progetto liberamente.

Se lo migliori parecchio, almeno lascia una stella alla repository. Non costa niente e fa morale.
