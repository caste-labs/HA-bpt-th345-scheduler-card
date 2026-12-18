# BPT TH345 Scheduler Card

🇬🇧 **English** | [🇮🇹 Italiano](README.it.md)

A custom **Home Assistant (Lovelace)** card written in pure JavaScript with zero external dependencies, inspired by the weekly three-level temperature chart (`T1`, `T2`, `T3`) of the **BPT TH345** programmable thermostat.

It lets you schedule heating in **30-minute slots** (48 slots per day) in either **single-zone** or **multi-room** mode with a dropdown selector, saving profiles directly into Home Assistant `input_text` helpers.

## Preview

| Standard View (Living Area) | Active Heating (Living Area) |
| :---: | :---: |
| ![Living Area](screenshots/Zona%20giorno.png) | ![Living Area Heating](screenshots/Zona%20giorno%20-%20Riscaldamento.png) |

| 12–24 View & Heating (Sleeping Area) | LCD Mono Mode (Living Area) |
| :---: | :---: |
| ![Sleeping Area 12-24 Heating](screenshots/Zona%20notte%20-%2012-24%20-%20Riscaldamento.png) | ![Living Area LCD-mode](screenshots/Zona%20giorno%20-%20LCD-mode.png) |

| Edit Mode (Sleeping Area) | Mobile Dark Theme |
| :---: | :---: |
| <img src="screenshots/Zona%20notte%20-%20Modifica.png" width="460" alt="Sleeping Area - Edit Mode"> | <img src="screenshots/Smartphone%20con%20tema%20scuro.jpg" width="280" alt="Mobile Dark Theme"> |

## Key Features

- **30-minute scheduling (`T1` / `T2` / `T3`):** 48 daily slots stored as 48-digit strings (`1`, `2`, `3`) inside `input_text` helpers (one helper per day: `lun`–`dom`), avoiding time-overlap issues.
- **Mouse and touch interaction:** drag across the bars in *Free* mode or pick a fixed brush (`T1`, `T2`, `T3`).
- **Time zoom:** switch between `00–24`, `00–12`, and `12–24` views for comfortable half-hour editing on smartphones.
- **Touch protection lock:** when locked (`start_locked: true`), dashboard scrolling on mobile is safe (`touch-action: pan-y pinch-zoom`). With `auto_lock_on_save: true`, the lock automatically closes again after saving or canceling.
- **Current slot highlight:** on the current day, inactive slots are dimmed while keeping their original color, and the active slot stays crisp and bright (even when viewing the other half-day `00–12` or `12–24`).
- **Single-zone and multi-room modes:** adding `rooms:` enables a dropdown selector showing each room's temperature, heating flame icon, and a `•` dot for unsaved drafts.
- **Quick copy:** duplicate a day to *Mon–Fri*, *Sat–Sun*, or *All*, and in multi-room mode copy schedules between rooms (full week by default, or current day only).
- **Informative LCD display:** clock, zone average temperature (`AVG` when multiple thermostats are present; single temperature without `AVG` on a single room), coldest room, `In riscaldamento` / heating badge (flame icon only on screens `≤ 520px`), and a zone flame next to the title when at least one thermostat in the zone is heating.
- **Summary popup:** click the average temperature or the zone flame to open a popup listing all thermostats in the zone.
- **Themes & customization:** automatic dark/light theme adaptation, customizable colors (`colors:`), and a classic monochrome LCD mode (`lcd_mono: true`).
- **Quick initialization:** **Initialize** button to populate all `input_text` helpers with `default_pattern` on first setup.

## Repository Structure

```text
HA-bpt-th345-scheduler-card/
├── bpt-th345-scheduler-card.js   # Lovelace card (pure JavaScript)
├── hacs.json                     # Metadata for HACS installation
├── LICENSE                       # MIT License
├── README.md                     # Documentation (English)
├── README.it.md                  # Documentation (Italian)
├── .gitignore
├── screenshots/                  # Preview images
└── examples/
    ├── input_text.yaml           # Weekly helpers (single-zone & multi-room)
    ├── input_number.yaml         # Example T1/T2/T3 setpoints
    ├── automations.yaml          # Home Assistant automations (with '| string' fix)
    └── lovelace-cards.yaml       # YAML examples for both modes
```

## Installation

### Via HACS (Recommended)
1. Open **Home Assistant** → **HACS**.
2. Click the three dots (`⋮`) in the top-right corner → **Custom repositories**.
3. Paste: `https://github.com/caste-labs/HA-bpt-th345-scheduler-card`
4. Select category **Dashboard** (or *Lovelace*) and click **Add**.
5. Search for **BPT TH345 Scheduler Card** and click **Download**.

### Manual Installation
1. Copy `bpt-th345-scheduler-card.js` to `/config/www/bpt-th345-scheduler-card.js`.
2. In Home Assistant go to **Settings → Dashboards → Resources** (top-right `⋮`) and add:
   - URL: `/local/bpt-th345-scheduler-card.js`
   - Resource type: **JavaScript Module**

## Configuration

See the `examples/` folder for ready-to-use configurations:
- `examples/input_text.yaml`: 7 helpers for single-zone + 35 helpers for multi-room (do not set `initial:`, otherwise Home Assistant resets schedules on every restart).
- `examples/input_number.yaml`: optional `T1`/`T2`/`T3` setpoint helpers.
- `examples/automations.yaml`: Home Assistant `>= 2024.10` automations using `| string` on numeric patterns to prevent `TypeError: object of type 'int' has no len()` in Jinja/YAML.
- `examples/lovelace-cards.yaml`: complete card YAML for both Single-Zone and Multi-Room modes.

## License

Distributed under the [MIT](LICENSE) License.
