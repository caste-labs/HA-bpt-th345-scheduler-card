# BPT TH345 Scheduler Card

[🇬🇧 English](README.md) | 🇮🇹 **Italiano**

Card personalizzata per **Home Assistant (Lovelace)** in JavaScript puro, senza dipendenze esterne, ispirata al grafico settimanale a tre livelli di temperatura (`T1`, `T2`, `T3`) del cronotermostato **BPT TH345**.

Permette di programmare il riscaldamento ogni **30 minuti** (48 fasce al giorno) in modalità **zona singola** oppure **multi-stanza** con menù a tendina, salvando i profili direttamente in helper `input_text` di Home Assistant.

## Anteprima

| Vista Standard (Zona Giorno) | Riscaldamento Attivo (Zona Giorno) |
| :---: | :---: |
| ![Zona Giorno](screenshots/Zona%20giorno.png) | ![Zona Giorno in riscaldamento](screenshots/Zona%20giorno%20-%20Riscaldamento.png) |

| Vista 12-24 e Riscaldamento (Zona Notte) | Modalità LCD Mono (Zona Giorno) |
| :---: | :---: |
| ![Zona Notte 12-24 Riscaldamento](screenshots/Zona%20notte%20-%2012-24%20-%20Riscaldamento.png) | ![Zona Giorno LCD-mode](screenshots/Zona%20giorno%20-%20LCD-mode.png) |

| Modalità Modifica (Zona Notte) | Smartphone (Tema Scuro) |
| :---: | :---: |
| <img src="screenshots/Zona%20notte%20-%20Modifica.png" width="460" alt="Zona Notte - Modifica"> | <img src="screenshots/Smartphone%20con%20tema%20scuro.jpg" width="280" alt="Smartphone con tema scuro"> |

## Funzionalità principali

- **Programmazione ogni 30 minuti (T1 / T2 / T3):** 48 slot giornalieri salvati come stringhe di 48 cifre (`1`, `2`, `3`) negli helper `input_text` (un helper per giorno: `lun`–`dom`), senza rischio di sovrapposizione oraria.
- **Interazione mouse e touch:** trascina sulle barre in modalità *Libero* oppure seleziona un pennello fisso (`T1`, `T2`, `T3`).
- **Zoom orario:** viste `00–24`, `00–12` e `12–24` per regolare comodamente le mezz'ore anche da smartphone.
- **Lucchetto di protezione touch:** quando la card è bloccata (`start_locked: true`), lo scorrimento della dashboard su telefono è sicuro (`touch-action: pan-y pinch-zoom`). Con `auto_lock_on_save: true` il lucchetto si richiude automaticamente dopo il salvataggio o l'annullamento.
- **Evidenziazione fascia corrente:** nella giornata odierna le fasce non correnti vengono attenuate mantenendo il colore originale e quella attiva resta piena e nitida (anche visualizzando l'altra metà giornata `00–12` o `12–24`).
- **Modalità zona singola e multi-stanza:** con `rooms:` attiva il menù a tendina con temperatura per stanza, icona fiamma di riscaldamento e pallino `•` per bozze non salvate.
- **Copia rapida:** duplica la giornata su *Lun–Ven*, *Sab–Dom* o *Tutti*, e in modalità multi-stanza copia il profilo da una stanza all'altra (settimana intera predefinita oppure solo giorno corrente).
- **Display LCD informativo:** orologio, temperatura media di zona (`AVG` quando sono presenti più termostati; temperatura singola senza `AVG` su stanza singola), stanza più fredda, badge `In riscaldamento` (su schermi `≤ 520px` solo icona fiamma) e fuocherello di zona accanto al titolo se almeno un termostato della zona sta riscaldando.
- **Popup riepilogativo:** cliccando sulla temperatura media o sul fuocherello di zona si apre il riepilogo di tutti i termostati della zona.
- **Temi e personalizzazione:** adattamento automatico a tema scuro/chiaro, colori personalizzabili (`colors:`) e modalità monocromatica stile LCD classico (`lcd_mono: true`).
- **Inizializzazione rapida:** pulsante **Inizializza** per riempire al primo avvio tutti gli helper `input_text` con `default_pattern`.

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
    ├── automations.yaml          # Automazioni Home Assistant (con fix '| string')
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
- `examples/automations.yaml`: automazioni Home Assistant `>= 2024.10` con filtro `| string` per evitare `TypeError: object of type 'int' has no len()` in Jinja/YAML.
- `examples/lovelace-cards.yaml`: esempi YAML completi per entrambe le modalità.

## Licenza

Distribuito con licenza [MIT](LICENSE).
