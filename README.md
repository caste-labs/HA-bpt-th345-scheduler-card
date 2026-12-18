# BPT TH345 Scheduler Card

Card personalizzata per **Home Assistant (Lovelace)** in JavaScript puro, senza dipendenze esterne, ispirata al grafico settimanale a tre livelli di temperatura (`T1`, `T2`, `T3`) del cronotermostato **BPT TH345**.

Permette di programmare il riscaldamento ogni **30 minuti** (48 fasce al giorno) in modalità **zona singola** oppure **multi-stanza** con menù a tendina, salvando i profili direttamente in helper `input_text` di Home Assistant.

## Anteprima

| Vista Standard (Zona Giorno) | Riscaldamento Attivo (Zona Giorno) |
| :---: | :---: |
| ![Zona Giorno](screenshots/Zona%20giorno.png) | ![Zona Giorno in riscaldamento](screenshots/Zona%20giorno%20-%20Riscaldamento.png) |

| Vista 12-24 e Riscaldamento (Zona Notte) | Modalità LCD Mono (Zona Giorno) |
| :---: | :---: |
| ![Zona Notte 12-24 Riscaldamento](screenshots/Zona%20notte%20-%2012-24%20-%20Riscaldamento.png) | ![Zona Giorno LCD-mode](screenshots/Zona%20giorno%20-%20LCD-mode.png) |

### Modalità Modifica (Zona Notte)
<img src="screenshots/Zona%20notte%20-%20Modifica.png" width="520" alt="Zona Notte - Modifica">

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
bpt-th345-scheduler-card/
├── bpt-th345-scheduler-card.js   # Card Lovelace (JavaScript puro)
├── hacs.json                     # Metadati per installazione via HACS
├── LICENSE                       # Licenza MIT
├── README.md
├── .gitignore
├── screenshots/                  # Immagini anteprima (opzionali)
└── examples/
    ├── input_text.yaml           # Helper settimanali (zona singola e multi-stanza)
    ├── input_number.yaml         # Esempio setpoint T1/T2/T3
    ├── automations.yaml          # Automazioni Home Assistant (con fix '| string')
    └── lovelace-cards.yaml       # Esempi YAML per entrambe le modalità
```

## Installazione

### Opzione A — Manuale (senza HACS)

1. Copia `bpt-th345-scheduler-card.js` in `/config/www/custom-cards/bpt-th345-scheduler-card.js`.
2. In Home Assistant vai su **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
3. Inserisci:
   - **URL:** `/local/custom-cards/bpt-th345-scheduler-card.js?v=1`
   - **Tipo:** `Modulo JavaScript`
4. Forza il ricaricamento del browser (`Ctrl + Shift + R`). *(Quando aggiorni il file JS, incrementa `?v=1` → `?v=2` per evitare problemi di cache.)*

### Opzione B — Tramite HACS

1. Apri **HACS → Frontend → ⋮ → Repository personalizzati**.
2. Inserisci `https://github.com/caste-labs/bpt-th345-scheduler-card` e seleziona la categoria **Dashboard**.
3. Scarica la card e ricarica il browser (`Ctrl + Shift + R`).

*(Per far riconoscere correttamente la card da HACS, dopo aver caricato il repository crea una **Release** GitHub, ad esempio `v1.0.0`.)*

## Configurazione di Home Assistant

1. **Helper `input_text`:** copia gli helper da [`examples/input_text.yaml`](examples/input_text.yaml) (adatta i nomi delle stanze se usi la modalità multi-stanza). **Non aggiungere `initial:`**, altrimenti i profili verrebbero resettati ad ogni riavvio.
2. **Helper `input_number` (se non li hai già):** usa [`examples/input_number.yaml`](examples/input_number.yaml) per definire i setpoint `T1`, `T2` e `T3`.
3. **Riavvio / ricarica YAML:** controlla la configurazione in **Strumenti per sviluppatore → YAML**. Se hai aggiunto `input_text:` per la prima volta in `configuration.yaml`, riavvia Home Assistant; altrimenti ricarica *Input text*.
4. **Automazioni:** adatta gli `entity_id` in [`examples/automations.yaml`](examples/automations.yaml) e ricarica le automazioni.
   > **Nota tecnica (`| string`):** in Home Assistant una variabile Jinja composta da sole cifre può essere convertita automaticamente in `int`. Il filtro `| string` incluso negli esempi evita l'errore `TypeError: object of type 'int' has no len()`.
5. **Card in Lovelace:** incolla uno degli esempi in [`examples/lovelace-cards.yaml`](examples/lovelace-cards.yaml) e premi **Inizializza** una volta per salvare il profilo predefinito negli helper.

## Opzioni di configurazione

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `title` | string | — | Titolo della card / zona |
| `entity_prefix` | string | — | Prefisso `input_text` per modalità zona singola (es. `input_text.crono_giorno`) |
| `room_entities` | list | — | Lista di termostati `{entity, name}` per modalità zona singola |
| `rooms` | list | — | Lista stanze `{id, name, entity_prefix, room_entities}` per modalità multi-stanza |
| `temps` | object | — | Mappa `{t1, t2, t3}` verso gli helper `input_number` dei setpoint |
| `labels` | object | — | Etichette testuali `{t1, t2, t3}` (es. `Sleep`, `Home`, `Comfort`) |
| `colors` | object | tema | Colori personalizzati `{t1, t2, t3, accent, now_ring}` (ignorati su barre/bordo quando `lcd_mono: true`) |
| `switch_entity` | string | — | Entità `switch` opzionale per abilitare/spegnere la gestione multizona |
| `switch_labels` | object | `{"on": "ON", "off": "OFF"}` | Testi del badge di stato legato a `switch_entity` |
| `show_border` | boolean | `true` | Mostra il bordo esterno della card |
| `show_header_badge` | boolean | `false` | Mostra il badge della fascia target nell'intestazione accanto a ON/OFF |
| `show_coldest` | boolean | `true` | Mostra la temperatura più fredda della zona |
| `show_coldest_name` | boolean | `true` | Mostra il nome della stanza più fredda accanto alla temperatura |
| `show_heating_badge` | boolean | `true` | Mostra il badge di riscaldamento nello schermo LCD (solo fiamma su mobile `≤ 520px`) |
| `heating_label` | string | `"In riscaldamento"` | Testo del badge di riscaldamento su desktop |
| `show_zone_flame` | boolean | `true` | Mostra la fiamma accanto al titolo quando almeno un termostato della zona sta riscaldando |
| `show_copy_bar` | boolean | `true` | Mostra la barra *Copia su: Lun–Ven / Sab–Dom / Tutti* in modifica |
| `show_room_copy_bar` | boolean | `true` | Mostra la copia rapida da una stanza all'altra (in modalità multi-stanza) |
| `bar_height` | number | `92` | Altezza delle barre in pixel (minimo `48`) |
| `start_locked` | boolean | `true` | Avvia la card con il lucchetto chiuso |
| `auto_lock_on_save` | boolean | `true` | Richiude il lucchetto automaticamente dopo *Salva* o *Annulla* |
| `lcd_mono` | boolean | `false` | Attiva la visualizzazione monocromatica stile display LCD classico |
| `default_pattern` | string | 48 cifre | Profilo predefinito usato dal pulsante **Inizializza** |

## Licenza

Distribuito con licenza [MIT](LICENSE).
