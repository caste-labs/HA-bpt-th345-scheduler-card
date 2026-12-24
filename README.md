# BPT TH345 Scheduler Card

🇬🇧 **English** | [🇮🇹 Italiano](README.it.md)

A custom **Home Assistant (Lovelace)** card written in pure JavaScript with zero external dependencies, inspired by the weekly three-level temperature chart (`T1`, `T2`, `T3`) of the **BPT TH345** programmable thermostat.

It lets you schedule heating in **30-minute slots** (48 slots per day) in either **single-zone** or **multi-room** mode with a custom dropdown selector, saving profiles directly into Home Assistant `input_text` helpers, with **independent per-room Manual Mode** and **multi-language support**.

## Preview

| Standard View (Living Area) | Active Heating (Living Area) |
| :---: | :---: |
| ![Living Area](screenshots/Zona%20giorno.png) | ![Living Area Heating](screenshots/Zona%20giorno%20-%20Riscaldamento.png) |

| 12–24 View & Heating (Sleeping Area) | LCD Mono Mode (Living Area) |
| :---: | :---: |
| ![Sleeping Area 12-24 Heating](screenshots/Zona%20notte%20-%2012-24%20-%20Riscaldamento.png) | ![Living Area LCD-mode](screenshots/Zona%20giorno%20-%20LCD-mode.png) |

| Manual Mode (Living Area) | Per-Room Manual & "All Auto" (Sleeping Area) |
| :---: | :---: |
| ![Living Area Manual Mode](screenshots/Zona%20giorno%20-%20Manuale.png) | ![Sleeping Area Per-Room Manual](screenshots/Zona%20notte%20-%20Manuale%20per%20stanze.png) |

### Edit Mode (Sleeping Area)
<img src="screenshots/Zona%20notte%20-%20Modifica.png" width="520" alt="Sleeping Area - Edit Mode">

## Key Features

- **30-minute scheduling (`T1` / `T2` / `T3`):** 48 daily slots stored as 48-digit strings (`1`, `2`, `3`) inside `input_text` helpers (one helper per day: `lun`–`dom`), avoiding time-overlap issues.
- **Independent Manual Mode (`Auto / Manual`):**
  - Rounded, animated **Auto / Manual** pill selector next to the lock button.
  - Supports per-room manual control via `manual_entity` (single-zone or inside each entry of `rooms:`).
  - Dedicated manual view with setpoint display, up/down step buttons, **Apply** / **Reset** actions, and automatic restore of the active schedule temperature when switching back to **Auto**.
- **Quick Reset (`All Auto`):** in multi-room cards, an **All Auto (N)** pill appears next to the room dropdown whenever at least one room is in manual mode to restore all of them in a single tap.
- **Multi-Language Support (`language`):** built-in translations for **Italian (`it`)**, **English (`en`)**, **Spanish (`es`)**, **French (`fr`)**, and **German (`de`)**.
- **Mouse and touch interaction:** drag across the bars in *Free* mode or pick a fixed brush (`T1`, `T2`, `T3`).
- **Time zoom:** switch between `00–24`, `00–12`, and `12–24` views for comfortable half-hour editing on smartphones.
- **Touch protection lock:** when locked (`start_locked: true`), dashboard scrolling on mobile is safe (`touch-action: pan-y pinch-zoom`). With `auto_lock_on_save: true`, the lock automatically closes again after saving or canceling.
- **Current slot highlight:** on the current day, inactive slots are dimmed while keeping their original color, and the active slot stays crisp and bright (even when viewing the other half-day `00–12` or `12–24`).
- **Single-zone and multi-room modes:** adding `rooms:` enables a custom dropdown selector with styled **SVG badges** for **heating** (flame) and **manual mode** (hand), each room's temperature, and a `•` dot for unsaved drafts.
- **Quick copy:** duplicate a day to *Mon–Fri*, *Sat–Sun*, or *All*, and in multi-room mode copy schedules between rooms (full week by default, or current day only).
- **Informative LCD display:** clock, zone average temperature (`AVG` when multiple thermostats are present; single temperature without `AVG` on a single room), coldest room, heating badge (flame icon only on screens `≤ 520px`), and a zone flame next to the title when at least one thermostat in the zone is heating.
- **Summary popup:** click the average temperature or the zone flame to open a popup listing all thermostats in the zone.
- **Responsive mobile UI:**
  - Single-line top bar that prevents badges, toggles, and the lock button from wrapping.
  - Compact layout (`≤ 520px`): hides **Manual** and lock labels (icons only), hides `T1`/`T2`/`T3` labels on brush chips, and shortens zoom buttons to `24H` / `AM` / `PM`.
  - Ultra-compact layout (`≤ 420px`): replaces the **Free** text label with a clean SVG pencil icon while preserving `title` and `aria-label`.
- **Themes & customization:** automatic dark/light theme adaptation, customizable colors (`colors:`), and a classic monochrome LCD mode (`lcd_mono: true`).
- **Quick initialization:** **Initialize** button to populate all `input_text` helpers with `default_pattern` on first setup.

## New Configuration Options (v1.1.0)

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `language` | string | `"it"` | Card UI language: `it`, `en`, `es`, `fr`, `de`. |
| `manual_entity` | string | `null` | `input_boolean` entity for Manual Mode (single-zone root or inside each `rooms:` entry). |
| `show_manual` | boolean | `true` | Shows or hides the **Auto / Manual** mode selector. |
| `manual_requires_multi` | boolean | `true` | When `true`, Manual Mode is only available if `switch_entity` is `"on"`. |
| `manual_step` | number | thermostat step | Temperature increment/decrement step in Manual Mode (e.g. `0.1` or `0.5`). |
| `manual_min` | number | thermostat min | Minimum selectable temperature in Manual Mode. |
| `manual_max` | number | thermostat max | Maximum selectable temperature in Manual Mode. |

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
    ├── input_boolean.yaml        # Helpers for independent Manual Mode
    ├── automations.yaml          # Home Assistant automations (with '| string' fix & Manual Mode)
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
- `examples/input_boolean.yaml`: `input_boolean` helpers for independent per-room Manual Mode (do not set `initial:` on `manuale_*` helpers so the state persists across restarts).
- `examples/automations.yaml`: Home Assistant `>= 2024.10` automations with Manual Mode handling, immediate restore when switching back to Auto, and `| string` on numeric patterns to prevent `TypeError: object of type 'int' has no len()` in Jinja/YAML.
- `examples/lovelace-cards.yaml`: complete card YAML for both Single-Zone and Multi-Room modes.

## License

Distributed under the [MIT](LICENSE) License.