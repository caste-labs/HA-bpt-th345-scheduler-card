# BPT TH345 Scheduler Card

[🇬🇧 English](README.md) | 🇮🇹 **Italiano**

Card personalizzata per **Home Assistant (Lovelace)** in JavaScript puro, senza dipendenze esterne, ispirata al grafico settimanale a tre livelli di temperatura (`T1`, `T2`, `T3`) del cronotermostato **BPT TH345**.

Permette di programmare il riscaldamento ogni **30 minuti** (48 fasce al giorno) in modalità **zona singola** oppure **multi-stanza** con menù a tendina custom, salvando i profili direttamente in helper `input_text` di Home Assistant, con **modalità manuale indipendente per stanza** e **supporto multilingua**.

## Anteprima

| Vista Standard (Zona Giorno) | Riscaldamento Attivo (Zona Giorno) |
| :---: | :---: |
| ![Zona Giorno](screenshots/Zona%20giorno.png) | ![Zona Giorno in riscaldamento](screenshots/Zona%20giorno%20-%20Riscaldamento.png) |

| Vista 12-24 e Riscaldamento (Zona Notte) | Modalità LCD Mono (Zona Giorno) |
| :---: | :---: |
| ![Zona Notte 12-24 Riscaldamento](screenshots/Zona%20notte%20-%2012-24%20-%20Riscaldamento.png) | ![Zona Giorno LCD-mode](screenshots/Zona%20giorno%20-%20LCD-mode.png) |

| Modalità Manuale (Zona Giorno) | Manuale per Stanze e "Tutte Auto" (Zona Notte) |
| :---: | :---: |
| ![Zona Giorno in modalità manuale](screenshots/Zona%20giorno%20-%20Manuale.png) | ![Zona Notte manuale per stanze](screenshots/Zona%20notte%20-%20Manuale%20per%20stanze.png) |

### Modalità Modifica (Zona Notte)
<img src="screenshots/Zona%20notte%20-%20Modifica.png" width="520" alt="Zona Notte - Modifica">

## Funzionalità principali

- **Programmazione ogni 30 minuti (T1 / T2 / T3):** 48 slot giornalieri salvati come stringhe di 48 cifre (`1`, `2`, `3`) negli helper `input_text` (un helper per giorno: `lun`–`dom`), senza rischio di sovrapposizione oraria.
- **Modalità Manuale indipendente (`Auto / Manuale`):**
  - Selettore a pillola arrotondato e animato **Auto / Manuale** accanto al pulsante lucchetto.
  - Supporto per singola zona o per singola stanza tramite `manual_entity` (dentro ogni voce di `rooms:`).
  - Schermata manuale dedicata con setpoint attuale, pulsanti su/giù, azioni **Imposta** / **Ripristina** e ritorno immediato alla temperatura programmata quando si torna in **Auto**.
- **Ripristino rapido (`Tutte Auto`):** in modalità multi-stanza, accanto al menù a tendina compare il pulsante **Tutte Auto (N)** quando almeno una stanza è in manuale, per riportarle tutte in automatico con un solo tocco.
- **Supporto multilingua (`language`):** traduzioni integrate per **Italiano (`it`)**, **Inglese (`en`)**, **Spagnolo (`es`)**, **Francese (`fr`)** e **Tedesco (`de`)**.
- **Interazione mouse e touch:** trascina sulle barre in modalità *Libero* oppure seleziona un pennello fisso (`T1`, `T2`, `T3`).
- **Zoom orario:** viste `00–24`, `00–12` e `12–24` per regolare comodamente le mezz'ore anche da smartphone.
- **Lucchetto di protezione touch:** quando la card è bloccata (`start_locked: true`), lo scorrimento della dashboard su telefono è sicuro (`touch-action: pan-y pinch-zoom`). Con `auto_lock_on_save: true` il lucchetto si richiude automaticamente dopo il salvataggio o l'annullamento.
- **Evidenziazione fascia corrente:** nella giornata odierna le fasce non correnti vengono attenuate mantenendo il colore originale e quella attiva resta piena e nitida (anche visualizzando l'altra metà giornata `00–12` o `12–24`).
- **Modalità zona singola e multi-stanza:** con `rooms:` attiva il menù a tendina custom con temperatura per stanza, badge **SVG** per **riscaldamento** (fiamma) e **modalità manuale** (mano) e pallino `•` per bozze non salvate.
- **Copia rapida:** duplica la giornata su *Lun–Ven*, *Sab–Dom* o *Tutti*, e in modalità multi-stanza copia il profilo da una stanza all'altra (settimana intera predefinita oppure solo giorno corrente).
- **Display LCD informativo:** orologio, temperatura media di zona (`AVG` quando sono presenti più termostati; temperatura singola senza `AVG` su stanza singola), stanza più fredda, badge `In riscaldamento` (su schermi `≤ 520px` solo icona fiamma) e fuocherello di zona accanto al titolo se almeno un termostato della zona sta riscaldando.
- **Popup riepilogativo:** cliccando sulla temperatura media o sul fuocherello di zona si apre il riepilogo di tutti i termostati della zona.
- **Ottimizzazione mobile:**
  - Barra superiore su riga singola senza che badge, selettore Auto/Manuale o lucchetto vadano a capo.
  - Layout compatto (`≤ 520px`): nasconde il testo di **Manuale** e lucchetto (solo icone), nasconde le etichette `T1`/`T2`/`T3` sui chip temperatura e accorcia lo zoom in `24H` / `AM` / `PM`.
  - Schermi molto piccoli (`≤ 420px`): sostituisce la scritta **Libero** con un'icona SVG a forma di matita mantenendo `title` e `aria-label`.
- **Temi e personalizzazione:** adattamento automatico a tema scuro/chiaro, colori personalizzabili (`colors:`) e modalità monocromatica stile LCD classico (`lcd_mono: true`).
- **Inizializzazione rapida:** pulsante **Inizializza** per riempire al primo avvio tutti gli helper `input_text` con `default_pattern`.

## Nuove opzioni di configurazione (v1.1.0)

| Opzione | Tipo | Default | Descrizione |
| :--- | :--- | :--- | :--- |
| `language` | stringa | `"it"` | Lingua dell'interfaccia: `it`, `en`, `es`, `fr`, `de`. |
| `manual_entity` | stringa | `null` | Entità `input_boolean` per la modalità manuale (zona singola o dentro `rooms:`). |
| `show_manual` | booleano | `true` | Mostra o nasconde il selettore **Auto / Manuale**. |
| `manual_requires_multi` | booleano | `true` | Se `true`, la modalità manuale è disponibile solo quando `switch_entity` è `"on"`. |
| `manual_step` | numero | step termostato | Passo di incremento/decremento temperatura in manuale (es. `0.1` o `0.5`). |
| `manual_min` | numero | min termostato | Temperatura minima selezionabile in modalità manuale. |
| `manual_max` | numero | max termostato | Temperatura massima selezionabile in modalità manuale. |

## Struttura del repository

```text
HA-bpt-th345-scheduler-card/
├── bpt-th345-scheduler-card.js   # Card Lovelace (JavaScript puro)
├── hacs.json                     # Metadati per installazione via HACS
├── LICENSE                       # Licenza MIT
├── README.md                     # Documentazione (Inglese)
├── README.it.md                  # Documentazione (Italiano)
├── .gitignore
├── screenshots/                  # Immagini anteprima
└── examples/
    ├── input_text.yaml           # Helper settimanali (zona singola e multi-stanza)
    ├── input_number.yaml         # Esempio setpoint T1/T2/T3
    ├── input_boolean.yaml        # Helper per modalità manuale indipendente
    ├── automations.yaml          # Automazioni Home Assistant (con fix '| string' e manuale)
    └── lovelace-cards.yaml       # Esempi YAML per entrambe le modalità
```

## Installazione

### Tramite HACS (consigliata)
1. Apri **Home Assistant** → **HACS**.
2. Clicca sui tre puntini (`⋮`) in alto a destra → **Repository personalizzati**.
3. Incolla: `https://github.com/caste-labs/HA-bpt-th345-scheduler-card`
4. Seleziona categoria **Dashboard** (o *Lovelace*) e clicca su **Aggiungi**.
5. Cerca **BPT TH345 Scheduler Card** e clicca su **Scarica**.

### Installazione manuale
1. Copia `bpt-th345-scheduler-card.js` in `/config/www/bpt-th345-scheduler-card.js`.
2. In Home Assistant vai in **Impostazioni → Dashboard → Risorse** (`⋮` in alto a destra) e aggiungi:
   - URL: `/local/bpt-th345-scheduler-card.js`
   - Tipo risorsa: **Modulo JavaScript**

## Configurazione

Consulta la cartella `examples/` per gli esempi pronti all'uso:
- `examples/input_text.yaml`: 7 helper zona singola + 35 multi-stanza (non impostare `initial:`, altrimenti Home Assistant sovrascrive la programmazione ad ogni riavvio).
- `examples/input_number.yaml`: esempio setpoint `T1`/`T2`/`T3` (facoltativo se gestiti da UI).
- `examples/input_boolean.yaml`: helper `input_boolean` per la modalità manuale indipendente per zona/stanza (non impostare `initial:` sugli helper `manuale_*` per mantenere lo stato al riavvio).
- `examples/automations.yaml`: automazioni Home Assistant `>= 2024.10` con gestione della modalità manuale, ripristino immediato al ritorno in Auto e filtro `| string` per evitare `TypeError: object of type 'int' has no len()` in Jinja/YAML.
- `examples/lovelace-cards.yaml`: esempi YAML completi per entrambe le modalità.

## Licenza

Distribuito con licenza [MIT](LICENSE).