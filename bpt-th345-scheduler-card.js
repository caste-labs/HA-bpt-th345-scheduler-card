/**
 * BPT TH345 Interactive Scheduler Card for Home Assistant Lovelace
 * 3 livelli di temperatura (T1, T2, T3) x 48 fasce da 30 minuti x 7 giorni.
 * Supporta zona singola, multi-stanza, copia programmazione, blocco touch,
 * modalità manuale indipendente, ripristino rapido "Tutte Auto",
 * selettore Auto/Manuale a pillola, menu stanze custom con icone SVG e multilingua.
 */

const I18N = {
  it: {
    days: [
      { key: "lun", num: "1", short: "Lun", full: "Lunedì" },
      { key: "mar", num: "2", short: "Mar", full: "Martedì" },
      { key: "mer", num: "3", short: "Mer", full: "Mercoledì" },
      { key: "gio", num: "4", short: "Gio", full: "Giovedì" },
      { key: "ven", num: "5", short: "Ven", full: "Venerdì" },
      { key: "sab", num: "6", short: "Sab", full: "Sabato" },
      { key: "dom", num: "7", short: "Dom", full: "Domenica" },
    ],
    defaultTitle: "Cronotermostato",
    room: "Stanza",
    selectRoom: "Seleziona stanza",
    auto: "Auto",
    manual: "Manuale",
    autoTitle: "Modalità automatica",
    manualTitle: "Modalità manuale",
    allAuto: "Tutte Auto",
    allAutoTitle: "Ripristina tutte le stanze manuali in automatico",
    locked: "Bloccato",
    edit: "Modifica",
    lockTitle: "Blocca per scorrere senza modificare",
    unlockTitle: "Sblocca per modificare le fasce orarie",
    heating: "In riscaldamento",
    active: "Attivo",
    off: "Spento",
    unavailable: "Non disp.",
    avg: "AVG",
    coldestTitle: "Stanza più fredda",
    manualHeader: "Modalità manuale",
    dirtyBadge: "Non applicato",
    activeBadge: "Attivo",
    hintDirty: "Premi Imposta per applicare",
    hintActive: "Solo questa stanza resta in manuale",
    setpoint: "Setpoint attuale",
    thermostatOne: "termostato",
    thermostatMany: "termostati",
    apply: "Imposta",
    reset: "Ripristina",
    free: "Libero",
    freeTitle: "Trascina liberamente sull'altezza T1, T2 o T3",
    copyDayTo: "Copia giorno su:",
    weekdays: "Lun–Ven",
    weekend: "Sab–Dom",
    all: "Tutti",
    cancel: "Annulla",
    save: "Salva",
    saving: "Salvataggio...",
    init: "Inizializza",
    copyRoomTo: "Copia stanza su:",
    destRoom: "Stanza di destinazione",
    week: "Settimana",
    onlyDay: "Solo {day}",
    copy: "Copia",
    allRooms: "Tutte le stanze",
    zoneThermostats: "Termostati zona",
    close: "Chiudi",
    today: "Oggi",
    unsaved: "Modifiche non salvate",
    now: "Adesso ",
    unlockToEdit: "sblocca per modificare",
    tapOrDrag: "tocca o trascina",
    manualReadout: "Controllo manuale attivo per questa stanza · premi Auto per ripristinare",
    msgBackToAuto: "Tornato in Auto ({room}: T{lvl} {temp}).",
    msgAllBackToAuto: "Tutte le stanze ({count}) tornate in Auto.",
    msgErrAuto: "Errore ritorno in Auto: {err}",
    msgErrManualOn: "Errore attivazione manuale: {err}",
    msgNoClimate: "Nessuna entità climate configurata.",
    msgManualSet: "Impostato {temp}°C su {room}.",
    msgErrSet: "Errore impostazione: {err}",
    msgAnyOff: "Attenzione: almeno un termostato risulta spento (off).",
    msgUnsavedMulti: "Modifiche non salvate: {rooms} stanze ({days} giorni).",
    msgUnsavedSingle: "Modifiche non salvate su {days} giorn{suffix}.",
    msgLockedSuffix: " (disegno bloccato)",
    msgMissing: "Entità mancanti in HA ({count}): {preview}",
    msgInit: "Profilo predefinito attivo ({count} giorn{suffix} da inizializzare): premi Inizializza.",
    msgEditHint: "Modalità modifica attiva: trascina sulle barre per cambiare fascia.",
    msgCopiedDay: "Copiato su {label} (premi Salva per confermare).",
    msgCopiedRoom: "Copiato {src} → {dst} ({scope}). Premi Salva per confermare.",
    msgNoDiff: "Nessuna differenza: {dst} ha già lo stesso profilo ({scope}).",
    msgCancelled: "Modifiche annullate.",
    msgSavedMulti: "Salvato su Home Assistant ({rooms} stanze, {days} giorni).",
    msgSavedSingle: "Salvato su Home Assistant ({days} giorn{suffix}).",
    msgErrSave: "Errore di salvataggio: {err}",
  },
  en: {
    days: [
      { key: "lun", num: "1", short: "Mon", full: "Monday" },
      { key: "mar", num: "2", short: "Tue", full: "Tuesday" },
      { key: "mer", num: "3", short: "Wed", full: "Wednesday" },
      { key: "gio", num: "4", short: "Thu", full: "Thursday" },
      { key: "ven", num: "5", short: "Fri", full: "Friday" },
      { key: "sab", num: "6", short: "Sat", full: "Saturday" },
      { key: "dom", num: "7", short: "Sun", full: "Sunday" },
    ],
    defaultTitle: "Thermostat",
    room: "Room",
    selectRoom: "Select room",
    auto: "Auto",
    manual: "Manual",
    autoTitle: "Automatic mode",
    manualTitle: "Manual mode",
    allAuto: "All Auto",
    allAutoTitle: "Restore all manual rooms to automatic",
    locked: "Locked",
    edit: "Edit",
    lockTitle: "Lock to scroll without editing",
    unlockTitle: "Unlock to edit time slots",
    heating: "Heating",
    active: "Active",
    off: "Off",
    unavailable: "N/A",
    avg: "AVG",
    coldestTitle: "Coldest room",
    manualHeader: "Manual mode",
    dirtyBadge: "Not applied",
    activeBadge: "Active",
    hintDirty: "Press Apply to confirm",
    hintActive: "Only this room stays in manual mode",
    setpoint: "Current setpoint",
    thermostatOne: "thermostat",
    thermostatMany: "thermostats",
    apply: "Apply",
    reset: "Reset",
    free: "Free",
    freeTitle: "Drag freely across T1, T2 or T3 height",
    copyDayTo: "Copy day to:",
    weekdays: "Mon–Fri",
    weekend: "Sat–Sun",
    all: "All",
    cancel: "Cancel",
    save: "Save",
    saving: "Saving...",
    init: "Initialize",
    copyRoomTo: "Copy room to:",
    destRoom: "Target room",
    week: "Week",
    onlyDay: "{day} only",
    copy: "Copy",
    allRooms: "All rooms",
    zoneThermostats: "Zone thermostats",
    close: "Close",
    today: "Today",
    unsaved: "Unsaved changes",
    now: "Now ",
    unlockToEdit: "unlock to edit",
    tapOrDrag: "tap or drag",
    manualReadout: "Manual control active for this room · tap Auto to restore",
    msgBackToAuto: "Back to Auto ({room}: T{lvl} {temp}).",
    msgAllBackToAuto: "All rooms ({count}) restored to Auto.",
    msgErrAuto: "Error returning to Auto: {err}",
    msgErrManualOn: "Error enabling manual mode: {err}",
    msgNoClimate: "No climate entity configured.",
    msgManualSet: "Set {temp}°C on {room}.",
    msgErrSet: "Error setting temperature: {err}",
    msgAnyOff: "Warning: at least one thermostat is off.",
    msgUnsavedMulti: "Unsaved changes: {rooms} rooms ({days} days).",
    msgUnsavedSingle: "Unsaved changes on {days} day{suffix}.",
    msgLockedSuffix: " (editing locked)",
    msgMissing: "Missing entities in HA ({count}): {preview}",
    msgInit: "Default profile active ({count} day{suffix} to initialize): press Initialize.",
    msgEditHint: "Edit mode active: drag on the bars to change slots.",
    msgCopiedDay: "Copied to {label} (press Save to confirm).",
    msgCopiedRoom: "Copied {src} → {dst} ({scope}). Press Save to confirm.",
    msgNoDiff: "No difference: {dst} already has the same profile ({scope}).",
    msgCancelled: "Changes discarded.",
    msgSavedMulti: "Saved to Home Assistant ({rooms} rooms, {days} days).",
    msgSavedSingle: "Saved to Home Assistant ({days} day{suffix}).",
    msgErrSave: "Save error: {err}",
  },
  es: {
    days: [
      { key: "lun", num: "1", short: "Lun", full: "Lunes" },
      { key: "mar", num: "2", short: "Mar", full: "Martes" },
      { key: "mer", num: "3", short: "Mié", full: "Miércoles" },
      { key: "gio", num: "4", short: "Jue", full: "Jueves" },
      { key: "ven", num: "5", short: "Vie", full: "Viernes" },
      { key: "sab", num: "6", short: "Sáb", full: "Sábado" },
      { key: "dom", num: "7", short: "Dom", full: "Domingo" },
    ],
    defaultTitle: "Cronotermostato",
    room: "Habitación",
    selectRoom: "Seleccionar habitación",
    auto: "Auto",
    manual: "Manual",
    autoTitle: "Modo automático",
    manualTitle: "Modo manual",
    allAuto: "Todas Auto",
    allAutoTitle: "Restaurar todas las habitaciones manuales a automático",
    locked: "Bloqueado",
    edit: "Editar",
    lockTitle: "Bloquear para desplazarse sin editar",
    unlockTitle: "Desbloquear para editar horarios",
    heating: "Calentando",
    active: "Activo",
    off: "Apagado",
    unavailable: "No disp.",
    avg: "MED",
    coldestTitle: "Habitación más fría",
    manualHeader: "Modo manual",
    dirtyBadge: "Sin aplicar",
    activeBadge: "Activo",
    hintDirty: "Pulsa Aplicar para confirmar",
    hintActive: "Solo esta habitación queda en manual",
    setpoint: "Consigna actual",
    thermostatOne: "termostato",
    thermostatMany: "termostatos",
    apply: "Aplicar",
    reset: "Restablecer",
    free: "Libre",
    freeTitle: "Arrastra libremente a la altura T1, T2 o T3",
    copyDayTo: "Copiar día a:",
    weekdays: "Lun–Vie",
    weekend: "Sáb–Dom",
    all: "Todos",
    cancel: "Cancelar",
    save: "Guardar",
    saving: "Guardando...",
    init: "Inicializar",
    copyRoomTo: "Copiar hab. a:",
    destRoom: "Habitación destino",
    week: "Semana",
    onlyDay: "Solo {day}",
    copy: "Copiar",
    allRooms: "Todas",
    zoneThermostats: "Termostatos de zona",
    close: "Cerrar",
    today: "Hoy",
    unsaved: "Cambios sin guardar",
    now: "Ahora ",
    unlockToEdit: "desbloquea para editar",
    tapOrDrag: "toca o arrastra",
    manualReadout: "Control manual activo · pulsa Auto para restaurar",
    msgBackToAuto: "Vuelto a Auto ({room}: T{lvl} {temp}).",
    msgAllBackToAuto: "Todas las habitaciones ({count}) volvieron a Auto.",
    msgErrAuto: "Error al volver a Auto: {err}",
    msgErrManualOn: "Error al activar manual: {err}",
    msgNoClimate: "No hay entidad climate configurada.",
    msgManualSet: "Establecido {temp}°C en {room}.",
    msgErrSet: "Error al establecer: {err}",
    msgAnyOff: "Atención: al menos un termostato está apagado (off).",
    msgUnsavedMulti: "Cambios sin guardar: {rooms} habitaciones ({days} días).",
    msgUnsavedSingle: "Cambios sin guardar en {days} día{suffix}.",
    msgLockedSuffix: " (edición bloqueada)",
    msgMissing: "Entidades faltantes en HA ({count}): {preview}",
    msgInit: "Perfil predeterminado activo ({count} día{suffix}): pulsa Inicializar.",
    msgEditHint: "Modo edición activo: arrastra en las barras para cambiar.",
    msgCopiedDay: "Copiado a {label} (pulsa Guardar para confirmar).",
    msgCopiedRoom: "Copiado {src} → {dst} ({scope}). Pulsa Guardar para confirmar.",
    msgNoDiff: "Sin diferencias: {dst} ya tiene el mismo perfil ({scope}).",
    msgCancelled: "Cambios descartados.",
    msgSavedMulti: "Guardado en Home Assistant ({rooms} habitaciones, {days} días).",
    msgSavedSingle: "Guardado en Home Assistant ({days} día{suffix}).",
    msgErrSave: "Error al guardar: {err}",
  },
  fr: {
    days: [
      { key: "lun", num: "1", short: "Lun", full: "Lundi" },
      { key: "mar", num: "2", short: "Mar", full: "Mardi" },
      { key: "mer", num: "3", short: "Mer", full: "Mercredi" },
      { key: "gio", num: "4", short: "Jeu", full: "Jeudi" },
      { key: "ven", num: "5", short: "Ven", full: "Vendredi" },
      { key: "sab", num: "6", short: "Sam", full: "Samedi" },
      { key: "dom", num: "7", short: "Dim", full: "Dimanche" },
    ],
    defaultTitle: "Thermostat",
    room: "Pièce",
    selectRoom: "Choisir la pièce",
    auto: "Auto",
    manual: "Manuel",
    autoTitle: "Mode automatique",
    manualTitle: "Mode manuel",
    allAuto: "Toutes Auto",
    allAutoTitle: "Rétablir toutes les pièces manuelles en automatique",
    locked: "Verrouillé",
    edit: "Modifier",
    lockTitle: "Verrouiller pour défiler sans modifier",
    unlockTitle: "Déverrouiller pour modifier",
    heating: "Chauffe",
    active: "Actif",
    off: "Éteint",
    unavailable: "Indisp.",
    avg: "MOY",
    coldestTitle: "Pièce la plus froide",
    manualHeader: "Mode manuel",
    dirtyBadge: "Non appliqué",
    activeBadge: "Actif",
    hintDirty: "Appuyez sur Appliquer",
    hintActive: "Seule cette pièce reste en manuel",
    setpoint: "Consigne actuelle",
    thermostatOne: "thermostat",
    thermostatMany: "thermostats",
    apply: "Appliquer",
    reset: "Réinitialiser",
    free: "Libre",
    freeTitle: "Glissez librement sur T1, T2 ou T3",
    copyDayTo: "Copier le jour sur :",
    weekdays: "Lun–Ven",
    weekend: "Sam–Dim",
    all: "Tous",
    cancel: "Annuler",
    save: "Enregistrer",
    saving: "Enregistrement...",
    init: "Initialiser",
    copyRoomTo: "Copier la pièce sur :",
    destRoom: "Pièce cible",
    week: "Semaine",
    onlyDay: "{day} seul",
    copy: "Copier",
    allRooms: "Toutes les pièces",
    zoneThermostats: "Thermostats de zone",
    close: "Fermer",
    today: "Aujourd'hui",
    unsaved: "Modifications non enregistrées",
    now: "Maintenant ",
    unlockToEdit: "déverrouiller pour modifier",
    tapOrDrag: "toucher ou glisser",
    manualReadout: "Contrôle manuel actif · appuyez sur Auto pour restaurer",
    msgBackToAuto: "Retour en Auto ({room} : T{lvl} {temp}).",
    msgAllBackToAuto: "Toutes les pièces ({count}) sont revenues en Auto.",
    msgErrAuto: "Erreur retour Auto : {err}",
    msgErrManualOn: "Erreur activation manuel : {err}",
    msgNoClimate: "Aucune entité climate configurée.",
    msgManualSet: "{temp}°C défini sur {room}.",
    msgErrSet: "Erreur de réglage : {err}",
    msgAnyOff: "Attention : au moins un thermostat est éteint.",
    msgUnsavedMulti: "Non enregistré : {rooms} pièces ({days} jours).",
    msgUnsavedSingle: "Non enregistré sur {days} jour{suffix}.",
    msgLockedSuffix: " (verrouillé)",
    msgMissing: "Entités manquantes ({count}) : {preview}",
    msgInit: "Profil par défaut actif ({count} jour{suffix}) : cliquez sur Initialiser.",
    msgEditHint: "Mode édition actif : glissez sur les barres.",
    msgCopiedDay: "Copié sur {label} (cliquez sur Enregistrer).",
    msgCopiedRoom: "Copié {src} → {dst} ({scope}). Cliquez sur Enregistrer.",
    msgNoDiff: "Aucune différence : {dst} a déjà le même profil ({scope}).",
    msgCancelled: "Modifications annulées.",
    msgSavedMulti: "Enregistré ({rooms} pièces, {days} jours).",
    msgSavedSingle: "Enregistré ({days} jour{suffix}).",
    msgErrSave: "Erreur d'enregistrement : {err}",
  },
  de: {
    days: [
      { key: "lun", num: "1", short: "Mo", full: "Montag" },
      { key: "mar", num: "2", short: "Di", full: "Dienstag" },
      { key: "mer", num: "3", short: "Mi", full: "Mittwoch" },
      { key: "gio", num: "4", short: "Do", full: "Donnerstag" },
      { key: "ven", num: "5", short: "Fr", full: "Freitag" },
      { key: "sab", num: "6", short: "Sa", full: "Samstag" },
      { key: "dom", num: "7", short: "So", full: "Sonntag" },
    ],
    defaultTitle: "Thermostat",
    room: "Raum",
    selectRoom: "Raum wählen",
    auto: "Auto",
    manual: "Manuell",
    autoTitle: "Automatikmodus",
    manualTitle: "Manueller Modus",
    allAuto: "Alle Auto",
    allAutoTitle: "Alle manuellen Räume auf Automatik zurücksetzen",
    locked: "Gesperrt",
    edit: "Bearbeiten",
    lockTitle: "Sperren zum Scrollen",
    unlockTitle: "Entsperren zum Bearbeiten",
    heating: "Heizt",
    active: "Aktiv",
    off: "Aus",
    unavailable: "N/V",
    avg: "Ø",
    coldestTitle: "Kältester Raum",
    manualHeader: "Manueller Modus",
    dirtyBadge: "Nicht angewandt",
    activeBadge: "Aktiv",
    hintDirty: "Übernehmen drücken",
    hintActive: "Nur dieser Raum bleibt manuell",
    setpoint: "Aktueller Sollwert",
    thermostatOne: "Thermostat",
    thermostatMany: "Thermostate",
    apply: "Übernehmen",
    reset: "Zurücksetzen",
    free: "Frei",
    freeTitle: "Frei auf T1, T2 oder T3 ziehen",
    copyDayTo: "Tag kopieren auf:",
    weekdays: "Mo–Fr",
    weekend: "Sa–So",
    all: "Alle",
    cancel: "Abbrechen",
    save: "Speichern",
    saving: "Speichert...",
    init: "Initialisieren",
    copyRoomTo: "Raum kopieren auf:",
    destRoom: "Zielraum",
    week: "Woche",
    onlyDay: "Nur {day}",
    copy: "Kopieren",
    allRooms: "Alle Räume",
    zoneThermostats: "Zonen-Thermostate",
    close: "Schließen",
    today: "Heute",
    unsaved: "Ungespeicherte Änderungen",
    now: "Jetzt ",
    unlockToEdit: "zum Bearbeiten entsperren",
    tapOrDrag: "tippen oder ziehen",
    manualReadout: "Manueller Modus aktiv · Auto zum Wiederherstellen",
    msgBackToAuto: "Zurück zu Auto ({room}: T{lvl} {temp}).",
    msgAllBackToAuto: "Alle Räume ({count}) zurück auf Auto.",
    msgErrAuto: "Fehler bei Auto: {err}",
    msgErrManualOn: "Fehler bei Manuell: {err}",
    msgNoClimate: "Keine Climate-Entität konfiguriert.",
    msgManualSet: "{temp}°C für {room} eingestellt.",
    msgErrSet: "Einstellungsfehler: {err}",
    msgAnyOff: "Warnung: mindestens ein Thermostat ist aus.",
    msgUnsavedMulti: "Ungespeichert: {rooms} Räume ({days} Tage).",
    msgUnsavedSingle: "Ungespeichert für {days} Tag{suffix}.",
    msgLockedSuffix: " (gesperrt)",
    msgMissing: "Fehlende Entitäten ({count}): {preview}",
    msgInit: "Standardprofil aktiv ({count} Tag{suffix}): Initialisieren drücken.",
    msgEditHint: "Bearbeitungsmodus: Balken ziehen.",
    msgCopiedDay: "Kopiert auf {label} (Speichern zum Bestätigen).",
    msgCopiedRoom: "Kopiert {src} → {dst} ({scope}). Speichern zum Bestätigen.",
    msgNoDiff: "Kein Unterschied: {dst} hat bereits dasselbe Profil ({scope}).",
    msgCancelled: "Änderungen verworfen.",
    msgSavedMulti: "Gespeichert ({rooms} Räume, {days} Tage).",
    msgSavedSingle: "Gespeichert ({days} Tag{suffix}).",
    msgErrSave: "Speicherfehler: {err}",
  },
};

const DEFAULT_PATTERN = "111111112222333311111111333222222222333333331111";

const ICON_LOCK_CLOSED =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

const ICON_LOCK_OPEN =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';

const ICON_FLAME =
  '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>';

const ICON_CHEVRON =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

const ICON_HAND =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>';

const ICON_AUTO =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>';

const ICON_UP =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';

const ICON_DOWN =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

const ICON_PEN =
  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';

function escapeHtml(str) {
  const amp = String.fromCharCode(38);
  return String(str ?? "")
    .split(amp).join(amp + "amp;")
    .split("<").join(amp + "lt;")
    .split(">").join(amp + "gt;")
    .split('"').join(amp + "quot;")
    .split("'").join(amp + "#39;");
}

function slugifyId(str, fallback) {
  const s = String(str ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return s || fallback;
}

class BptTh345SchedulerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._domBuilt = false;
    this._lang = "it";

    const todayIdx = (new Date().getDay() + 6) % 7;
    this._selectedDay = I18N.it.days[todayIdx].key;
    this._selectedRoomId = null;
    this._roomDdOpen = false;
    this._copyRoomScope = "week";
    this._brush = "auto";
    this._viewMode = "all";
    this._locked = true;
    this._roomsModalOpen = false;

    this._manualModeMap = {};
    this._manualDraftMap = {};
    this._manualBusy = false;
    this._manualMsg = "";
    this._manualMsgType = "";
    this._manualMsgTimer = null;

    this._drafts = {};
    this._dirtyMap = {};
    this._isDragging = false;
    this._lastSlot = null;
    this._activePointerId = null;
    this._hoverSlot = null;
    this._saving = false;
    this._statusMsg = "";
    this._statusType = "";
    this._statusTimer = null;
    this._clockTimer = null;
    this._mediaQuery = null;
    this._onThemeChange = null;
    this._lastSig = "";
    this._primaryTempEntityId = null;
    this._primaryIsGroup = false;
    this._coldestEntityId = null;
  }

  _t(key, vars = {}) {
    const dict = I18N[this._lang] || I18N.it;
    let str = dict[key] ?? I18N.it[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  _days() {
    return (I18N[this._lang] || I18N.it).days;
  }

  static getConfigElement() {
    return undefined;
  }

  static getStubConfig() {
    return {
      title: "Zona Giorno",
      language: "it",
      entity_prefix: "input_text.crono_giorno",
      manual_entity: "input_boolean.manuale_zona_giorno",
      temps: {
        t1: "input_number.t_sleep_giorno",
        t2: "input_number.t_home_giorno",
        t3: "input_number.t_comfort_giorno",
      },
      labels: {
        t1: "Sleep",
        t2: "Home",
        t3: "Comfort",
      },
      room_entities: [
        { entity: "climate.termostato_salotto", name: "Salotto" },
        { entity: "climate.termostato_cucina", name: "Cucina" },
      ],
      switch_entity: "switch.tasmota2_2",
      show_manual: true,
      manual_requires_multi: false,
      manual_step: 0.5,
      manual_min: 10,
      manual_max: 26,
      show_border: true,
      show_header_badge: false,
      show_zone_flame: true,
      show_coldest: true,
      show_coldest_name: true,
      show_heating_badge: true,
      start_locked: true,
      auto_lock_on_save: true,
      lcd_mono: false,
    };
  }

  _parseDayEntities(src, label) {
    const dayEntities = {};
    for (const d of this._days()) {
      if (src.days && src.days[d.key]) {
        dayEntities[d.key] = src.days[d.key];
      } else if (src.entity_prefix) {
        dayEntities[d.key] = `${src.entity_prefix}_${d.key}`;
      }
      if (!dayEntities[d.key]) {
        throw new Error(`Entità mancante per il giorno '${d.key}' (${label}).`);
      }
    }
    return dayEntities;
  }

  _parseRoomEntities(src) {
    const roomEntities = [];
    if (Array.isArray(src.room_entities)) {
      for (const item of src.room_entities) {
        if (typeof item === "string" && item.trim()) {
          roomEntities.push({ entity: item.trim(), name: null });
        } else if (
          item &&
          typeof item === "object" &&
          typeof item.entity === "string" &&
          item.entity.trim()
        ) {
          roomEntities.push({
            entity: item.entity.trim(),
            name: typeof item.name === "string" && item.name.trim() ? item.name.trim() : null,
          });
        }
      }
    } else if (typeof src.entity === "string" && src.entity.trim()) {
      roomEntities.push({
        entity: src.entity.trim(),
        name:
          typeof src.short_name === "string" && src.short_name.trim()
            ? src.short_name.trim()
            : typeof src.name === "string" && src.name.trim()
            ? src.name.trim()
            : null,
      });
    } else if (typeof src.current_temp_entity === "string" && src.current_temp_entity.trim()) {
      roomEntities.push({ entity: src.current_temp_entity.trim(), name: null });
    }
    return roomEntities;
  }

  setConfig(config) {
    const reqLang = typeof config.language === "string" ? config.language.toLowerCase().trim() : "it";
    this._lang = I18N[reqLang] ? reqLang : "it";

    const defaultPattern =
      typeof config.default_pattern === "string" && /^[123]{48}$/.test(config.default_pattern)
        ? config.default_pattern
        : DEFAULT_PATTERN;

    const rooms = [];
    const usedIds = new Set();

    if (Array.isArray(config.rooms) && config.rooms.length > 0) {
      config.rooms.forEach((item, idx) => {
        if (!item || typeof item !== "object") {
          throw new Error(`Voce non valida in 'rooms' alla posizione ${idx + 1}.`);
        }
        if (!item.entity_prefix && !item.days) {
          throw new Error(
            `Specifica 'entity_prefix' oppure 'days' per la stanza '${item.name || idx + 1}'.`
          );
        }
        const name =
          typeof item.name === "string" && item.name.trim()
            ? item.name.trim()
            : `${this._t("room")} ${idx + 1}`;
        let baseId = slugifyId(item.id || name || item.entity_prefix, `room_${idx + 1}`);
        let uniqueId = baseId;
        let suffix = 2;
        while (usedIds.has(uniqueId)) {
          uniqueId = `${baseId}_${suffix++}`;
        }
        usedIds.add(uniqueId);

        const roomDefault =
          typeof item.default_pattern === "string" && /^[123]{48}$/.test(item.default_pattern)
            ? item.default_pattern
            : defaultPattern;

        rooms.push({
          id: uniqueId,
          name,
          shortName:
            typeof item.short_name === "string" && item.short_name.trim()
              ? item.short_name.trim()
              : null,
          dayEntities: this._parseDayEntities(item, name),
          room_entities: this._parseRoomEntities(item),
          manualEntity:
            typeof item.manual_entity === "string" && item.manual_entity.trim()
              ? item.manual_entity.trim()
              : null,
          defaultPattern: roomDefault,
        });
      });
    } else {
      if (!config.entity_prefix && !config.days) {
        throw new Error(
          "Specifica 'rooms' oppure 'entity_prefix' / la mappa 'days' (lun..dom)."
        );
      }
      rooms.push({
        id: "__default__",
        name: config.title || this._t("defaultTitle"),
        shortName: null,
        dayEntities: this._parseDayEntities(config, config.title || "zona"),
        room_entities: this._parseRoomEntities(config),
        manualEntity:
          typeof config.manual_entity === "string" && config.manual_entity.trim()
            ? config.manual_entity.trim()
            : null,
        defaultPattern,
      });
    }

    const barHeightNum = Number(config.bar_height);
    const rawOn = config.switch_labels?.on ?? config.switch_labels?.true;
    const rawOff = config.switch_labels?.off ?? config.switch_labels?.false;

    const allZoneEntities = [];
    const seenEntities = new Set();
    for (const r of rooms) {
      for (const re of r.room_entities) {
        if (!seenEntities.has(re.entity)) {
          seenEntities.add(re.entity);
          allZoneEntities.push(re);
        }
      }
    }
    if (Array.isArray(config.room_entities)) {
      for (const re of this._parseRoomEntities(config)) {
        if (!seenEntities.has(re.entity)) {
          seenEntities.add(re.entity);
          allZoneEntities.push(re);
        }
      }
    }

    const manualStep = Number(config.manual_step);
    const manualMin = Number(config.manual_min);
    const manualMax = Number(config.manual_max);

    this._config = {
      title: config.title || this._t("defaultTitle"),
      language: this._lang,
      rooms,
      isMultiRoom: rooms.length > 1,
      allZoneEntities,
      temps: {
        t1: config.temps?.t1 ?? 16.0,
        t2: config.temps?.t2 ?? 18.5,
        t3: config.temps?.t3 ?? 20.5,
      },
      labels: {
        t1: config.labels?.t1 || "Sleep",
        t2: config.labels?.t2 || "Home",
        t3: config.labels?.t3 || "Comfort",
      },
      colors: {
        t1: typeof config.colors?.t1 === "string" ? config.colors.t1.trim() : null,
        t2: typeof config.colors?.t2 === "string" ? config.colors.t2.trim() : null,
        t3: typeof config.colors?.t3 === "string" ? config.colors.t3.trim() : null,
        accent: typeof config.colors?.accent === "string" ? config.colors.accent.trim() : null,
        now_ring:
          typeof config.colors?.now_ring === "string" ? config.colors.now_ring.trim() : null,
      },
      switch_labels: {
        on: typeof rawOn === "string" ? rawOn : "ON",
        off: typeof rawOff === "string" ? rawOff : "OFF",
      },
      switch_entity: config.switch_entity || null,
      show_manual: config.show_manual !== false,
      manual_requires_multi: config.manual_requires_multi !== false,
      manual_step: Number.isFinite(manualStep) && manualStep > 0 ? manualStep : null,
      manual_min: Number.isFinite(manualMin) ? manualMin : null,
      manual_max: Number.isFinite(manualMax) ? manualMax : null,
      lcd_mono: Boolean(config.lcd_mono),
      show_border: config.show_border !== false,
      show_copy_bar: config.show_copy_bar !== false,
      show_room_copy_bar: config.show_room_copy_bar !== false,
      show_header_badge: config.show_header_badge === true,
      show_zone_flame: config.show_zone_flame !== false,
      show_coldest: config.show_coldest !== false,
      show_coldest_name: config.show_coldest_name !== false,
      show_heating_badge: config.show_heating_badge !== false,
      heating_label:
        typeof config.heating_label === "string" ? config.heating_label : this._t("heating"),
      bar_height: Number.isFinite(barHeightNum) && barHeightNum >= 48 ? Math.round(barHeightNum) : null,
      start_locked: config.start_locked !== false,
      auto_lock_on_save: config.auto_lock_on_save !== false,
      defaultPattern,
    };

    if (!this._selectedRoomId || !rooms.some((r) => r.id === this._selectedRoomId)) {
      this._selectedRoomId = rooms[0].id;
    }

    this._locked = this._config.start_locked;
    this._roomsModalOpen = false;
    this._roomDdOpen = false;
    this._copyRoomScope = "week";

    if (this._domBuilt) {
      this._domBuilt = false;
      this.shadowRoot.innerHTML = "";
    }
    this._drafts = {};
    this._dirtyMap = {};
    this._manualModeMap = {};
    this._manualDraftMap = {};
    this._lastSig = "";

    this._buildDom();
    if (this._hass) this._refresh(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    if (!this._domBuilt) this._buildDom();

    this._applyTheme();

    const sig = this._computeHassSignature();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._refresh(false);
    }
  }

  connectedCallback() {
    if (this._clockTimer) clearInterval(this._clockTimer);
    this._clockTimer = setInterval(() => {
      if (this._config && this._hass && this._domBuilt) {
        this._updateClockAndNowBar();
      }
    }, 30000);

    this._mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)") || null;
    if (this._mediaQuery) {
      this._onThemeChange = () => this._applyTheme();
      if (this._mediaQuery.addEventListener) {
        this._mediaQuery.addEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.addListener) {
        this._mediaQuery.addListener(this._onThemeChange);
      }
    }
    this._applyTheme();
  }

  disconnectedCallback() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
      this._statusTimer = null;
    }
    if (this._manualMsgTimer) {
      clearTimeout(this._manualMsgTimer);
      this._manualMsgTimer = null;
    }
    if (this._mediaQuery && this._onThemeChange) {
      if (this._mediaQuery.removeEventListener) {
        this._mediaQuery.removeEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.removeListener) {
        this._mediaQuery.removeListener(this._onThemeChange);
      }
      this._onThemeChange = null;
    }
  }

  _isDarkMode() {
    if (typeof this._hass?.themes?.darkMode === "boolean") {
      return this._hass.themes.darkMode;
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
  }

  _applyTheme() {
    if (!this._elCard) return;
    this._elCard.dataset.theme = this._isDarkMode() ? "dark" : "light";
  }

  _applyCustomStyles() {
    if (!this._elCard || !this._config) return;
    const { colors, bar_height, lcd_mono } = this._config;
    if (!lcd_mono) {
      if (colors.t1) this._elCard.style.setProperty("--c-t1", colors.t1);
      if (colors.t2) this._elCard.style.setProperty("--c-t2", colors.t2);
      if (colors.t3) this._elCard.style.setProperty("--c-t3", colors.t3);
      if (colors.now_ring) this._elCard.style.setProperty("--now-ring", colors.now_ring);
    }
    if (colors.accent) this._elCard.style.setProperty("--accent", colors.accent);
    if (bar_height) this._elCard.style.setProperty("--bar-height", `${bar_height}px`);
  }

  getCardSize() {
    return this._config?.isMultiRoom ? 10 : 9;
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
    };
  }

  _getRoomById(roomId) {
    if (!this._config?.rooms?.length) return null;
    return this._config.rooms.find((r) => r.id === roomId) || this._config.rooms[0];
  }

  _currentRoom() {
    return this._getRoomById(this._selectedRoomId);
  }

  _isManualAvailable() {
    if (!this._config?.show_manual) return false;
    if (!this._config.manual_requires_multi) return true;
    if (!this._config.switch_entity) return true;
    return this._hass?.states?.[this._config.switch_entity]?.state === "on";
  }

  _isRoomManual(roomId = this._selectedRoomId) {
    const room = this._getRoomById(roomId);
    if (!room) return false;
    if (room.manualEntity && this._hass?.states?.[room.manualEntity]) {
      return this._hass.states[room.manualEntity].state === "on";
    }
    return Boolean(this._manualModeMap[roomId]);
  }

  _getRoomClimateEntities(room = this._currentRoom()) {
    if (!room?.room_entities?.length) return [];
    return room.room_entities
      .map((re) => re.entity)
      .filter((eid) => eid.startsWith("climate."));
  }

  _getManualBounds(room = this._currentRoom()) {
    const clims = this._getRoomClimateEntities(room);
    const firstObj = clims.length ? this._hass?.states?.[clims[0]] : null;
    const step =
      this._config.manual_step ??
      (Number.isFinite(Number(firstObj?.attributes?.target_temp_step))
        ? Number(firstObj.attributes.target_temp_step)
        : 0.5);
    const min =
      this._config.manual_min ??
      (Number.isFinite(Number(firstObj?.attributes?.min_temp))
        ? Number(firstObj.attributes.min_temp)
        : 5);
    const max =
      this._config.manual_max ??
      (Number.isFinite(Number(firstObj?.attributes?.max_temp))
        ? Number(firstObj.attributes.max_temp)
        : 30);
    return { step, min, max };
  }

  _getRoomCurrentSetpoint(room = this._currentRoom()) {
    const clims = this._getRoomClimateEntities(room);
    if (!clims.length) return null;
    const vals = [];
    for (const eid of clims) {
      const t = parseFloat(this._hass?.states?.[eid]?.attributes?.temperature);
      if (Number.isFinite(t)) vals.push(t);
    }
    if (!vals.length) return null;
    return vals[0];
  }

  _roundToStep(val, step) {
    if (!Number.isFinite(step) || step <= 0) return Math.round(val * 10) / 10;
    return Math.round(val / step) * step;
  }

  _setManualMsg(msg, type = "info", durationMs = 3500) {
    this._manualMsg = msg;
    this._manualMsgType = type;
    if (this._manualMsgTimer) clearTimeout(this._manualMsgTimer);
    this._renderManualPanel();
    if (durationMs > 0) {
      this._manualMsgTimer = setTimeout(() => {
        this._manualMsg = "";
        this._manualMsgType = "";
        this._renderManualPanel();
      }, durationMs);
    }
  }

  async _setRoomMode(mode) {
    const room = this._currentRoom();
    if (!room || this._manualBusy) return;
    const isNowManual = this._isRoomManual(room.id);

    if (mode === "manual") {
      if (isNowManual) return;
      this._manualDraftMap[room.id] = undefined;
      this._manualModeMap[room.id] = true;
      if (room.manualEntity && this._hass?.states?.[room.manualEntity]) {
        this._manualBusy = true;
        try {
          await this._hass.callService("input_boolean", "turn_on", {
            entity_id: room.manualEntity,
          });
        } catch (err) {
          this._setManualMsg(this._t("msgErrManualOn", { err: err?.message || err }), "err", 5000);
        } finally {
          this._manualBusy = false;
        }
      }
      this._renderManualUi();
      this._renderRoomSelector();
      return;
    }

    this._manualModeMap[room.id] = false;
    delete this._manualDraftMap[room.id];

    const todayPattern = this._getDraftPattern(this._todayKey(), room.id);
    const nowLevel = todayPattern[this._nowSlot()] || "1";
    const tInfo = this._resolveTemp(nowLevel);
    const clims = this._getRoomClimateEntities(room);

    this._manualBusy = true;
    try {
      if (room.manualEntity && this._hass?.states?.[room.manualEntity]) {
        await this._hass.callService("input_boolean", "turn_off", {
          entity_id: room.manualEntity,
        });
      }
      if (clims.length && Number.isFinite(tInfo.num)) {
        await this._hass.callService("climate", "set_temperature", {
          entity_id: clims,
          temperature: tInfo.num,
        });
      }
      this._setStatus(
        this._t("msgBackToAuto", { room: room.name, lvl: nowLevel, temp: tInfo.text }),
        "ok",
        3000
      );
    } catch (err) {
      this._setStatus(this._t("msgErrAuto", { err: err?.message || err }), "err", 5000);
    } finally {
      this._manualBusy = false;
      this._lastSig = this._computeHassSignature();
      this._refresh(true);
    }
  }

  async _resetAllRoomsToAuto() {
    if (this._manualBusy) return;
    const manualRooms = this._config.rooms.filter((r) => this._isRoomManual(r.id));
    if (!manualRooms.length) return;

    this._manualBusy = true;
    this._renderRoomSelector();
    const todayKey = this._todayKey();
    const nowSlot = this._nowSlot();

    try {
      for (const room of manualRooms) {
        this._manualModeMap[room.id] = false;
        delete this._manualDraftMap[room.id];

        if (room.manualEntity && this._hass?.states?.[room.manualEntity]) {
          await this._hass.callService("input_boolean", "turn_off", {
            entity_id: room.manualEntity,
          });
        }

        const todayPattern = this._getDraftPattern(todayKey, room.id);
        const nowLevel = todayPattern[nowSlot] || "1";
        const tInfo = this._resolveTemp(nowLevel);
        const clims = this._getRoomClimateEntities(room);

        if (clims.length && Number.isFinite(tInfo.num)) {
          await this._hass.callService("climate", "set_temperature", {
            entity_id: clims,
            temperature: tInfo.num,
          });
        }
      }

      this._setStatus(
        this._t("msgAllBackToAuto", { count: manualRooms.length }),
        "ok",
        3200
      );
    } catch (err) {
      this._setStatus(this._t("msgErrAuto", { err: err?.message || err }), "err", 5000);
    } finally {
      this._manualBusy = false;
      this._lastSig = this._computeHassSignature();
      this._refresh(true);
    }
  }

  _stepManualTemp(deltaDir) {
    const room = this._currentRoom();
    if (!room) return;
    const { step, min, max } = this._getManualBounds(room);
    const curSetpoint = this._getRoomCurrentSetpoint(room);
    const base =
      typeof this._manualDraftMap[room.id] === "number"
        ? this._manualDraftMap[room.id]
        : Number.isFinite(curSetpoint)
        ? curSetpoint
        : 20.0;
    const next = Math.min(max, Math.max(min, this._roundToStep(base + deltaDir * step, step)));
    this._manualDraftMap[room.id] = Number(next.toFixed(1));
    this._renderManualPanel();
  }

  async _applyManualTemp() {
    const room = this._currentRoom();
    if (!room || this._manualBusy) return;
    const clims = this._getRoomClimateEntities(room);
    if (!clims.length) {
      this._setManualMsg(this._t("msgNoClimate"), "err", 4000);
      return;
    }
    const targetVal = this._manualDraftMap[room.id];
    if (typeof targetVal !== "number") return;

    this._manualBusy = true;
    this._renderManualPanel();
    try {
      if (room.manualEntity && this._hass?.states?.[room.manualEntity]) {
        await this._hass.callService("input_boolean", "turn_on", {
          entity_id: room.manualEntity,
        });
      }
      this._manualModeMap[room.id] = true;
      await this._hass.callService("climate", "set_temperature", {
        entity_id: clims,
        temperature: targetVal,
      });
      delete this._manualDraftMap[room.id];
      this._setManualMsg(
        this._t("msgManualSet", { temp: targetVal.toFixed(1), room: room.name }),
        "ok",
        3500
      );
    } catch (err) {
      this._setManualMsg(this._t("msgErrSet", { err: err?.message || err }), "err", 6000);
    } finally {
      this._manualBusy = false;
      this._renderManualPanel();
      this._renderRoomSelector();
    }
  }

  _resetManualDraft() {
    const room = this._currentRoom();
    if (!room) return;
    delete this._manualDraftMap[room.id];
    this._manualMsg = "";
    this._renderManualPanel();
  }

  _renderManualUi() {
    if (!this._elModeToggle) return;
    const avail = this._isManualAvailable();
    const room = this._currentRoom();
    const isManual = avail && room ? this._isRoomManual(room.id) : false;

    this._elModeToggle.hidden = !avail;
    this._elBtnModeAuto.classList.toggle("active", !isManual);
    this._elBtnModeManual.classList.toggle("active", isManual);

    this._elCard.classList.toggle("is-manual", isManual);
    this._elLockBtn.hidden = isManual;
    this._elDaySelector.hidden = isManual;
    this._elAutoView.hidden = isManual;
    this._elManualView.hidden = !isManual;
    this._elControlsRow.hidden = isManual;

    if (isManual) {
      this._elActionsWrap.hidden = true;
      this._renderManualPanel();
    } else {
      this._renderFooter();
    }
  }

  _renderManualPanel() {
    if (!this._elManualView || this._elManualView.hidden) return;
    const room = this._currentRoom();
    if (!room) return;

    const clims = this._getRoomClimateEntities(room);
    const curSetpoint = this._getRoomCurrentSetpoint(room);
    const hasDraft = typeof this._manualDraftMap[room.id] === "number";
    const shownVal = hasDraft
      ? this._manualDraftMap[room.id]
      : Number.isFinite(curSetpoint)
      ? curSetpoint
      : 20.0;

    this._elManualTitle.innerHTML = `${ICON_HAND}<span>${escapeHtml(this._t("manualHeader"))} · ${escapeHtml(room.name)}</span>`;
    this._elManualTemp.textContent = `${shownVal.toFixed(1)}°C`;

    if (hasDraft) {
      this._elManualBadge.textContent = this._t("dirtyBadge");
      this._elManualBadge.className = "manual-state-badge dirty";
      this._elManualHint.textContent = this._t("hintDirty");
    } else {
      this._elManualBadge.textContent = this._t("activeBadge");
      this._elManualBadge.className = "manual-state-badge";
      this._elManualHint.textContent = this._t("hintActive");
    }

    const spText = Number.isFinite(curSetpoint) ? `${curSetpoint.toFixed(1)}°C` : "--.-°C";
    const thUnit = clims.length === 1 ? this._t("thermostatOne") : this._t("thermostatMany");
    this._elManualCurrent.textContent = `${this._t("setpoint")}: ${spText} (${clims.length} ${thUnit})`;

    this._elBtnManualApply.textContent = this._config.isMultiRoom
      ? `${this._t("apply")} ${room.name}`
      : this._t("apply");
    this._elBtnManualApply.disabled = this._manualBusy || !hasDraft || !clims.length;
    this._elBtnManualReset.disabled = this._manualBusy || !hasDraft;

    const anyOff = clims.some((eid) => this._hass?.states?.[eid]?.state === "off");
    if (this._manualMsg) {
      this._elManualMsg.hidden = false;
      this._elManualMsg.textContent = this._manualMsg;
      this._elManualMsg.className = `manual-msg ${this._manualMsgType}`;
    } else if (anyOff) {
      this._elManualMsg.hidden = false;
      this._elManualMsg.textContent = this._t("msgAnyOff");
      this._elManualMsg.className = "manual-msg warn";
    } else {
      this._elManualMsg.hidden = true;
      this._elManualMsg.textContent = "";
    }
  }

  _getDirtySet(roomId, create = false) {
    if (!this._dirtyMap[roomId]) {
      if (!create) return null;
      this._dirtyMap[roomId] = new Set();
    }
    return this._dirtyMap[roomId];
  }

  _isDayDirty(roomId, dayKey) {
    return Boolean(this._dirtyMap[roomId]?.has(dayKey));
  }

  _isRoomDirty(roomId) {
    return (this._dirtyMap[roomId]?.size || 0) > 0;
  }

  _getDirtyEntries() {
    const out = [];
    for (const room of this._config.rooms) {
      const set = this._dirtyMap[room.id];
      if (!set || set.size === 0) continue;
      for (const dayKey of set) {
        out.push({ room, dayKey });
      }
    }
    return out;
  }

  _getDirtyStats() {
    let totalDays = 0;
    let totalRooms = 0;
    for (const room of this._config.rooms) {
      const sz = this._dirtyMap[room.id]?.size || 0;
      if (sz > 0) {
        totalRooms++;
        totalDays += sz;
      }
    }
    return { totalDays, totalRooms };
  }

  _setDraftPattern(roomId, dayKey, pattern) {
    const room = this._getRoomById(roomId);
    if (!room) return;
    const saved = this._getSavedState(dayKey, roomId);
    if (!saved.valid || pattern !== saved.pattern) {
      if (!this._drafts[roomId]) this._drafts[roomId] = {};
      this._drafts[roomId][dayKey] = pattern;
      this._getDirtySet(roomId, true).add(dayKey);
    } else {
      if (this._drafts[roomId]) {
        delete this._drafts[roomId][dayKey];
        if (Object.keys(this._drafts[roomId]).length === 0) {
          delete this._drafts[roomId];
        }
      }
      if (this._dirtyMap[roomId]) {
        this._dirtyMap[roomId].delete(dayKey);
        if (this._dirtyMap[roomId].size === 0) {
          delete this._dirtyMap[roomId];
        }
      }
    }
  }

  _todayKey() {
    return this._days()[(new Date().getDay() + 6) % 7].key;
  }

  _nowSlot() {
    const now = new Date();
    return now.getHours() * 2 + (now.getMinutes() >= 30 ? 1 : 0);
  }

  _slotToTime(slot) {
    const h = Math.floor(slot / 2);
    const m = slot % 2 === 0 ? "00" : "30";
    return `${String(h).padStart(2, "0")}:${m}`;
  }

  _slotRangeLabel(slot) {
    return `${this._slotToTime(slot)}–${this._slotToTime(slot + 1)}`;
  }

  _viewRange() {
    if (this._viewMode === "am") {
      return { start: 0, count: 24, startH: 0, spanH: 12, ticks: [0, 2, 4, 6, 8, 10, 12] };
    }
    if (this._viewMode === "pm") {
      return { start: 24, count: 24, startH: 12, spanH: 12, ticks: [12, 14, 16, 18, 20, 22, 24] };
    }
    return { start: 0, count: 48, startH: 0, spanH: 24, ticks: [0, 4, 8, 12, 16, 20, 24] };
  }

  _computeHassSignature() {
    const parts = [this._isDarkMode() ? "dark" : "light"];
    for (const room of this._config.rooms) {
      if (room.manualEntity) {
        parts.push(`m:${room.manualEntity}=${this._hass.states[room.manualEntity]?.state ?? ""}`);
      }
      for (const d of this._days()) {
        const eid = room.dayEntities[d.key];
        parts.push(this._hass.states[eid]?.state ?? "__MISSING__");
      }
    }
    for (const k of ["t1", "t2", "t3"]) {
      const ref = this._config.temps[k];
      if (typeof ref === "string" && ref.includes(".")) {
        parts.push(this._hass.states[ref]?.state ?? "");
      }
    }
    for (const re of this._config.allZoneEntities) {
      const obj = this._hass.states[re.entity];
      const val = obj?.attributes?.current_temperature ?? obj?.state ?? "";
      const target = obj?.attributes?.temperature ?? "";
      const hvac = obj?.attributes?.hvac_action ?? obj?.state ?? "";
      parts.push(`${re.entity}=${val},${target},${hvac}`);
    }
    if (this._config.switch_entity) {
      parts.push(this._hass.states[this._config.switch_entity]?.state ?? "");
    }
    return parts.join("|");
  }

  _getSavedState(dayKey, roomId = this._selectedRoomId) {
    const room = this._getRoomById(roomId);
    const eid = room?.dayEntities?.[dayKey];
    const st = eid ? this._hass?.states?.[eid]?.state : undefined;
    const valid = typeof st === "string" && /^[123]{48}$/.test(st);
    return {
      pattern: valid ? st : room?.defaultPattern || this._config.defaultPattern,
      valid,
      entityId: eid,
      missing: !eid || !this._hass?.states?.[eid],
    };
  }

  _getUninitializedEntries() {
    const out = [];
    for (const room of this._config.rooms) {
      for (const d of this._days()) {
        const s = this._getSavedState(d.key, room.id);
        if (!s.valid && !s.missing) {
          out.push({ room, dayKey: d.key });
        }
      }
    }
    return out;
  }

  _getMissingEntities() {
    const missing = [];
    for (const room of this._config.rooms) {
      for (const d of this._days()) {
        const eid = room.dayEntities[d.key];
        if (!this._hass?.states?.[eid]) {
          missing.push(eid);
        }
      }
    }
    return missing;
  }

  _getDraftPattern(dayKey, roomId = this._selectedRoomId) {
    if (this._isDayDirty(roomId, dayKey) && this._drafts[roomId]?.[dayKey]) {
      return this._drafts[roomId][dayKey];
    }
    return this._getSavedState(dayKey, roomId).pattern;
  }

  _resolveTemp(levelChar) {
    const key = `t${levelChar}`;
    const ref = this._config.temps[key];
    if (typeof ref === "string" && ref.includes(".")) {
      const obj = this._hass?.states?.[ref];
      const num = parseFloat(obj?.state);
      return {
        num: Number.isFinite(num) ? num : null,
        text: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
        entityId: ref,
      };
    }
    const num = parseFloat(ref);
    return {
      num: Number.isFinite(num) ? num : null,
      text: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
      entityId: null,
    };
  }

  _getEntityLabel(roomEntity, stateObj) {
    if (roomEntity.name) return roomEntity.name;
    const friendly = stateObj?.attributes?.friendly_name;
    if (typeof friendly === "string" && friendly.trim()) {
      return friendly.replace(/^Termostato\s+/i, "").trim();
    }
    return roomEntity.entity.split(".").pop().replace(/_/g, " ");
  }

  _analyzeEntities(entities) {
    if (!entities || entities.length === 0) return null;

    const valid = [];
    const details = [];
    const tooltipParts = [];
    for (const re of entities) {
      const obj = this._hass?.states?.[re.entity];
      const label = this._getEntityLabel(re, obj);
      if (!obj) {
        tooltipParts.push(`${label}: --.-°C`);
        details.push({
          entityId: re.entity,
          name: label,
          tempText: "--.-°C",
          targetText: null,
          hvacAction: "",
          stateText: this._t("unavailable"),
          isHeating: false,
        });
        continue;
      }
      const isClimate = re.entity.startsWith("climate.");
      const raw = isClimate ? obj.attributes?.current_temperature : obj.state;
      const num = parseFloat(raw);
      const targetNum = isClimate ? parseFloat(obj.attributes?.temperature) : NaN;
      const hvacAction = isClimate ? String(obj.attributes?.hvac_action || "") : "";
      const isHeating = hvacAction === "heating";
      let stateText = obj.state;
      if (isHeating) stateText = this._t("heating");
      else if (obj.state === "heat") stateText = this._t("active");
      else if (obj.state === "off") stateText = this._t("off");

      details.push({
        entityId: re.entity,
        name: label,
        tempText: Number.isFinite(num) ? `${num.toFixed(1)}°C` : "--.-°C",
        targetText: Number.isFinite(targetNum) ? `${targetNum.toFixed(1)}°C` : null,
        hvacAction,
        stateText,
        isHeating,
      });

      if (Number.isFinite(num)) {
        valid.push({ entityId: re.entity, name: label, temp: num });
        tooltipParts.push(`${label}: ${num.toFixed(1)}°C`);
      } else {
        tooltipParts.push(`${label}: --.-°C`);
      }
    }

    const heatingRooms = details.filter((r) => r.isHeating);
    const isHeating = heatingRooms.length > 0;
    const heatingTooltip = isHeating
      ? `${this._config.heating_label}: ${heatingRooms.map((r) => r.name).join(", ")}`
      : "";

    const isGroup = entities.length > 1;
    let avgNum = null;
    let avgText = "--.-°C";
    let coldest = null;

    if (valid.length > 0) {
      avgNum = valid.reduce((acc, r) => acc + r.temp, 0) / valid.length;
      avgText = `${avgNum.toFixed(1)}°C`;

      if (valid.length > 1) {
        coldest = valid[0];
        for (let i = 1; i < valid.length; i++) {
          if (valid[i].temp < coldest.temp) {
            coldest = valid[i];
          }
        }
      }
    }

    return {
      isGroup,
      avgNum,
      avgText,
      primaryEntityId: entities[0].entity,
      primaryTitle: tooltipParts.join(" · "),
      coldest: coldest
        ? {
            entityId: coldest.entityId,
            name: coldest.name,
            text: `${coldest.temp.toFixed(1)}°C`,
          }
        : null,
      rooms: details,
      isHeating,
      heatingTooltip,
    };
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId },
      })
    );
  }

  _toggleRoomsModal(forceState) {
    this._roomsModalOpen =
      typeof forceState === "boolean" ? forceState : !this._roomsModalOpen;
    if (!this._elRoomsModal) return;
    if (this._roomsModalOpen) {
      this._renderRoomsModal();
      this._elRoomsModal.hidden = false;
    } else {
      this._elRoomsModal.hidden = true;
    }
  }

  _renderRoomsModal() {
    if (!this._elRoomsList) return;
    const zoneInfo = this._analyzeEntities(this._config.allZoneEntities);
    this._elRoomsList.innerHTML = "";
    if (!zoneInfo || !zoneInfo.rooms.length) return;

    for (const room of zoneInfo.rooms) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "room-row";
      row.innerHTML = `
        <div class="room-left">
          <span class="room-name">${escapeHtml(room.name)}</span>
          <span class="room-sub">${escapeHtml(room.stateText)}${
        room.targetText ? ` · Set ${escapeHtml(room.targetText)}` : ""
      }</span>
        </div>
        <div class="room-right">
          <span class="room-temp${room.isHeating ? " heating" : ""}">${escapeHtml(room.tempText)}</span>
        </div>
      `;
      row.addEventListener("click", () => {
        this._toggleRoomsModal(false);
        this._openMoreInfo(room.entityId);
      });
      this._elRoomsList.appendChild(row);
    }
  }

  _setStatus(msg, type = "info", durationMs = 3000) {
    this._statusMsg = msg;
    this._statusType = type;
    if (this._statusTimer) clearTimeout(this._statusTimer);
    this._renderFooter();
    if (durationMs > 0) {
      this._statusTimer = setTimeout(() => {
        this._statusMsg = "";
        this._statusType = "";
        this._renderFooter();
      }, durationMs);
    }
  }

  _buildDom() {
    const monoClass = this._config.lcd_mono ? "lcd-mono" : "";
    const borderClass = this._config.show_border ? "" : "no-border";
    const initialTheme = this._isDarkMode() ? "dark" : "light";

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: transparent;
          height: auto;
        }

        [hidden] {
          display: none !important;
        }

        ha-card,
        ha-card[data-theme="dark"] {
          --text-main: var(--primary-text-color, #eef3f6);
          --text-muted: var(--secondary-text-color, #9bb0bc);
          --card-border: rgba(255, 255, 255, 0.16);
          --border-subtle: rgba(255, 255, 255, 0.12);
          --btn-bg: rgba(255, 255, 255, 0.06);
          --btn-hover: rgba(255, 255, 255, 0.13);
          --btn-border: rgba(255, 255, 255, 0.14);
          --btn-text: var(--primary-text-color, #d6e2e8);
          --select-opt-bg: #1e293b;
          --select-opt-ink: #eef3f6;
          --lcd-panel: rgba(0, 0, 0, 0.22);
          --lcd-ink: var(--primary-text-color, #e4eef2);
          --lcd-muted: var(--secondary-text-color, #8ea0aa);
          --lcd-shadow: inset 0 1px 6px rgba(0, 0, 0, 0.24);
          --modal-bg: #1e293b;
          --modal-border: rgba(255, 255, 255, 0.14);
          --seg-off: rgba(255, 255, 255, 0.08);
          --mark-hour: rgba(255, 255, 255, 0.10);
          --mark-major: rgba(255, 255, 255, 0.26);
          --c-t1: #38bdf8;
          --c-t2: #f59e0b;
          --c-t3: #ef4444;
          --accent: #38bdf8;
          --accent-soft: rgba(56, 189, 248, 0.18);
          --accent-border: rgba(56, 189, 248, 0.65);
          --manual-ink: #fb923c;
          --manual-bg: rgba(249, 115, 22, 0.18);
          --manual-border: rgba(249, 115, 22, 0.65);
          --ok: #4ade80;
          --ok-bg: rgba(74, 222, 128, 0.16);
          --ok-border: rgba(74, 222, 128, 0.35);
          --off-ink: #fca5a5;
          --off-bg: rgba(248, 113, 113, 0.14);
          --off-border: rgba(248, 113, 113, 0.32);
          --zone-heat-ink: #fb923c;
          --heat-ink: #fb923c;
          --heat-bg: rgba(249, 115, 22, 0.16);
          --heat-border: rgba(249, 115, 22, 0.42);
          --warn: #fbbf24;
          --danger: #f87171;
          --now-ring: #4ade80;
          --save-bg: #38bdf8;
          --save-ink: #0b1620;
          --hover-filter: brightness(1.22);
          --inactive-bar-opacity: 0.44;
          --editing-inactive-opacity: 0.72;
          --active-bar-filter: saturate(1.28) brightness(1.08);
          --bar-height: 92px;
        }

        ha-card[data-theme="light"] {
          --text-main: var(--primary-text-color, #1e293b);
          --text-muted: var(--secondary-text-color, #52606d);
          --card-border: rgba(15, 23, 42, 0.16);
          --border-subtle: rgba(15, 23, 42, 0.12);
          --btn-bg: rgba(15, 23, 42, 0.045);
          --btn-hover: rgba(15, 23, 42, 0.10);
          --btn-border: rgba(15, 23, 42, 0.15);
          --btn-text: var(--primary-text-color, #1e293b);
          --select-opt-bg: #ffffff;
          --select-opt-ink: #1e293b;
          --lcd-panel: rgba(15, 23, 42, 0.035);
          --lcd-ink: var(--primary-text-color, #0f172a);
          --lcd-muted: var(--secondary-text-color, #475569);
          --lcd-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.04);
          --modal-bg: #ffffff;
          --modal-border: rgba(15, 23, 42, 0.14);
          --seg-off: rgba(15, 23, 42, 0.09);
          --mark-hour: rgba(15, 23, 42, 0.12);
          --mark-major: rgba(15, 23, 42, 0.28);
          --c-t1: #0284c7;
          --c-t2: #d97706;
          --c-t3: #dc2626;
          --accent: #0284c7;
          --accent-soft: rgba(2, 132, 199, 0.14);
          --accent-border: rgba(2, 132, 199, 0.65);
          --manual-ink: #c2410c;
          --manual-bg: rgba(234, 88, 12, 0.14);
          --manual-border: rgba(234, 88, 12, 0.60);
          --ok: #15803d;
          --ok-bg: rgba(22, 163, 74, 0.13);
          --ok-border: rgba(22, 163, 74, 0.40);
          --off-ink: #b91c1c;
          --off-bg: rgba(220, 38, 38, 0.10);
          --off-border: rgba(220, 38, 38, 0.35);
          --zone-heat-ink: #ea580c;
          --heat-ink: #c2410c;
          --heat-bg: rgba(234, 88, 12, 0.12);
          --heat-border: rgba(234, 88, 12, 0.40);
          --warn: #b45309;
          --danger: #dc2626;
          --now-ring: #16a34a;
          --save-bg: #0284c7;
          --save-ink: #ffffff;
          --hover-filter: brightness(0.90);
          --inactive-bar-opacity: 0.40;
          --editing-inactive-opacity: 0.72;
          --active-bar-filter: saturate(1.28) brightness(0.92);
        }

        ha-card[data-theme].lcd-mono {
          --lcd-panel: #9aa78c;
          --lcd-ink: #1b2218;
          --lcd-muted: #2f392c;
          --lcd-shadow: inset 0 1px 6px rgba(27, 34, 24, 0.25);
          --seg-off: rgba(27, 34, 24, 0.11);
          --mark-hour: rgba(27, 34, 24, 0.16);
          --mark-major: rgba(27, 34, 24, 0.38);
          --c-t1: #232b20;
          --c-t2: #232b20;
          --c-t3: #232b20;
          --heat-ink: #1b2218;
          --heat-bg: rgba(27, 34, 24, 0.14);
          --heat-border: rgba(27, 34, 24, 0.36);
          --now-ring: #1b2218;
          --hover-filter: brightness(0.84);
          --inactive-bar-opacity: 0.36;
          --editing-inactive-opacity: 0.70;
          --active-bar-filter: brightness(0.72);
        }

        ha-card.lcd-mono .lcd-screen {
          border-color: rgba(27, 34, 24, 0.28);
        }

        ha-card.lcd-mono .swatch {
          box-shadow: 0 0 0 1px rgba(154, 167, 140, 0.85);
        }

        ha-card {
          position: relative;
          background: transparent !important;
          background-color: transparent !important;
          border: 1px solid var(--card-border);
          box-shadow: none;
          color: var(--text-main);
          border-radius: 16px;
          padding: 14px;
          height: auto;
          font-family: var(--ha-card-font-family, system-ui, -apple-system, sans-serif);
          box-sizing: border-box;
        }

        ha-card.no-border {
          border-color: transparent;
        }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          margin-bottom: 10px;
          flex-wrap: nowrap;
        }
        .title-wrap {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          flex: 1 1 auto;
        }
        .zone-title {
          font-size: clamp(17px, 4.5vw, 22px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.2px;
          color: var(--text-main);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .zone-flame {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--zone-heat-ink);
          flex-shrink: 0;
          cursor: pointer;
        }
        .zone-flame svg {
          width: 17px;
          height: 17px;
          display: block;
          animation: flamePulse 1.6s ease-in-out infinite;
        }
        .top-badges {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: nowrap;
          flex-shrink: 0;
        }
        .badge {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          background: var(--btn-bg);
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
          letter-spacing: 0.25px;
        }
        .badge.on {
          background: var(--ok-bg);
          color: var(--ok);
          border: 1px solid var(--ok-border);
        }
        .badge.off {
          background: var(--off-bg);
          color: var(--off-ink);
          border: 1px solid var(--off-border);
        }

        /* Pulsante Auto / Manuale a pillola arrotondata e dinamico */
        .mode-toggle {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          padding: 2px;
          border: 1px solid var(--btn-border);
          border-radius: 999px;
          background: var(--btn-bg);
          box-sizing: border-box;
        }
        .mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          border: 1px solid transparent;
          border-radius: 999px;
          background: transparent;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.2;
          padding: 3px 9px;
          cursor: pointer;
          white-space: nowrap;
          transition:
            background-color 0.22s ease,
            color 0.22s ease,
            border-color 0.22s ease,
            box-shadow 0.22s ease,
            transform 0.14s ease;
        }
        .mode-btn:hover:not(.active) {
          background: var(--btn-hover);
          color: var(--text-main);
        }
        .mode-btn:active {
          transform: scale(0.95);
        }
        .mode-btn.active {
          background: var(--accent-soft);
          color: var(--accent);
          border-color: var(--accent-border);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }
        .mode-btn.manual-btn.active {
          background: var(--manual-bg);
          color: var(--manual-ink);
          border-color: var(--manual-border);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }
        .mode-btn svg {
          display: block;
          flex-shrink: 0;
        }

        .lock-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid var(--btn-border);
          background: var(--btn-bg);
          color: var(--btn-text);
          cursor: pointer;
          font-family: inherit;
          line-height: 1.2;
          transition: background 0.14s, border-color 0.14s, color 0.14s;
        }
        .lock-btn:hover {
          background: var(--btn-hover);
        }
        .lock-btn.unlocked {
          background: var(--accent-soft);
          border-color: var(--accent);
          color: var(--accent);
        }
        .lock-btn svg {
          display: block;
          flex-shrink: 0;
        }

        .room-selector-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }
        .room-selector-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          flex-shrink: 0;
        }
        .select-wrap {
          position: relative;
          flex: 1;
          min-width: 0;
        }

        /* Menu a tendina custom per le stanze con badge SVG */
        .room-dd {
          position: relative;
          flex: 1;
          min-width: 0;
        }
        .room-dd-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          background: var(--btn-bg);
          color: var(--text-main);
          border: 1px solid var(--btn-border);
          border-radius: 10px;
          padding: 6px 10px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.3;
          cursor: pointer;
          transition: background 0.14s, border-color 0.14s;
          box-sizing: border-box;
        }
        .room-dd-btn:hover,
        .room-dd.open .room-dd-btn {
          background: var(--btn-hover);
          border-color: var(--accent-border);
        }
        .room-dd-main {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
          overflow: hidden;
        }
        .room-dd-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .room-dd-temp {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          margin-left: auto;
          flex-shrink: 0;
        }
        .room-dd-dirty {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--warn);
          flex-shrink: 0;
        }
        .room-dd-chevron {
          display: flex;
          align-items: center;
          color: var(--text-muted);
          transition: transform 0.18s ease;
          flex-shrink: 0;
        }
        .room-dd.open .room-dd-chevron {
          transform: rotate(180deg);
        }
        .room-icon-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 999px;
          flex-shrink: 0;
        }
        .room-icon-pill.heat {
          color: var(--zone-heat-ink);
          background: var(--heat-bg);
          border: 1px solid var(--heat-border);
        }
        .room-icon-pill.heat svg {
          width: 11px;
          height: 11px;
          animation: flamePulse 1.6s ease-in-out infinite;
        }
        .room-icon-pill.manual {
          color: var(--manual-ink);
          background: var(--manual-bg);
          border: 1px solid var(--manual-border);
        }
        .room-icon-pill.manual svg {
          width: 11px;
          height: 11px;
        }
        .room-dd-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          z-index: 50;
          background: var(--modal-bg);
          border: 1px solid var(--modal-border);
          border-radius: 12px;
          padding: 5px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .room-dd-opt {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 7px 9px;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          color: var(--text-main);
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          text-align: left;
          transition: background 0.12s, border-color 0.12s;
          box-sizing: border-box;
        }
        .room-dd-opt:hover {
          background: var(--btn-hover);
        }
        .room-dd-opt.selected {
          background: var(--accent-soft);
          border-color: var(--accent-border);
        }

        .all-auto-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
          white-space: nowrap;
          border: 1px solid var(--accent-border);
          background: var(--accent-soft);
          color: var(--accent);
          border-radius: 999px;
          padding: 5px 10px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.2;
          cursor: pointer;
          transition: background 0.14s ease, transform 0.1s ease;
        }
        .all-auto-btn:hover:not(:disabled) {
          background: var(--btn-hover);
        }
        .all-auto-btn:active:not(:disabled) {
          transform: scale(0.95);
        }
        .all-auto-btn:disabled {
          opacity: 0.45;
          cursor: default;
        }
        .copy-room-select {
          width: 100%;
          appearance: none;
          -webkit-appearance: none;
          background: var(--btn-bg);
          color: var(--text-main);
          border: 1px solid var(--btn-border);
          border-radius: 8px;
          padding: 5px 26px 5px 8px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.3;
          cursor: pointer;
          transition: background 0.12s, border-color 0.12s;
          box-sizing: border-box;
        }
        .copy-room-select:hover {
          background: var(--btn-hover);
          border-color: var(--accent-border);
        }
        .copy-room-select:focus {
          outline: none;
          border-color: var(--accent);
        }
        .copy-room-select option {
          background-color: var(--select-opt-bg);
          color: var(--select-opt-ink);
        }
        .select-chevron {
          position: absolute;
          right: 9px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
          display: flex;
          align-items: center;
        }
        .select-wrap.compact .select-chevron {
          right: 6px;
        }

        .day-selector {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 4px;
          margin-bottom: 10px;
        }
        .day-btn {
          position: relative;
          border: 1px solid var(--border-subtle);
          background: var(--btn-bg);
          color: var(--btn-text);
          border-radius: 8px;
          padding: 6px 2px 8px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1px;
          font-family: inherit;
          transition: background 0.12s, color 0.12s, border-color 0.12s;
        }
        .day-btn:hover {
          background: var(--btn-hover);
        }
        .day-btn .d-num {
          font-size: 10px;
          opacity: 0.72;
          font-weight: 600;
        }
        .day-btn .d-name {
          font-size: 12px;
          font-weight: 700;
        }
        .day-btn.selected {
          background: var(--accent-soft);
          border-color: var(--accent-border);
          color: var(--text-main);
        }
        .day-btn.selected::after {
          content: "";
          position: absolute;
          left: 20%;
          right: 20%;
          bottom: 2px;
          height: 3px;
          border-radius: 2px;
          background: var(--accent);
        }
        .day-btn .dot-today,
        .day-btn .dot-dirty {
          position: absolute;
          top: 4px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }
        .day-btn .dot-today {
          left: 5px;
          background: var(--ok);
        }
        .day-btn .dot-dirty {
          right: 5px;
          background: var(--warn);
        }

        .lcd-screen {
          background: var(--lcd-panel);
          color: var(--lcd-ink);
          border-radius: 12px;
          padding: 12px 12px 10px;
          border: 1px solid var(--border-subtle);
          box-shadow: var(--lcd-shadow);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        ha-card.is-editing .lcd-screen {
          border-color: var(--accent-border);
          box-shadow: 0 0 0 2px var(--accent-soft), var(--lcd-shadow);
        }
        ha-card.is-manual .lcd-screen {
          border-color: var(--manual-border);
          box-shadow: 0 0 0 2px var(--manual-bg), var(--lcd-shadow);
        }

        .lcd-header {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 10px;
        }
        .lcd-time-temp {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 8px;
          flex-wrap: wrap;
        }
        .lcd-clock-wrap {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex-wrap: nowrap;
          flex-shrink: 0;
        }
        .lcd-temps-right {
          display: flex;
          align-items: baseline;
          justify-content: flex-end;
          gap: 8px;
          margin-left: auto;
          flex-wrap: nowrap;
          min-width: 0;
        }
        .lcd-clock {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: 0.8px;
          line-height: 1;
        }
        .heating-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 8px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.2;
          color: var(--heat-ink);
          background: var(--heat-bg);
          border: 1px solid var(--heat-border);
          white-space: nowrap;
        }
        .heating-badge svg {
          display: block;
          flex-shrink: 0;
          animation: flamePulse 1.6s ease-in-out infinite;
        }
        @keyframes flamePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.72; transform: scale(0.92); }
        }
        .lcd-temp {
          display: inline-flex;
          align-items: baseline;
          gap: 5px;
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 23px;
          font-weight: 700;
          letter-spacing: 0.4px;
          line-height: 1;
          cursor: pointer;
          opacity: 0.94;
          white-space: nowrap;
        }
        .lcd-temp:hover {
          text-decoration: underline;
        }
        .avg-badge {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--lcd-muted);
          opacity: 0.85;
        }
        .lcd-coldest {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--c-t1);
          line-height: 1.1;
          cursor: pointer;
          opacity: 0.92;
          white-space: nowrap;
        }
        .lcd-coldest:hover {
          text-decoration: underline;
          opacity: 1;
        }
        .lcd-readout {
          font-size: 12px;
          font-weight: 600;
          color: var(--lcd-muted);
          text-align: left;
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        }
        .lcd-readout strong {
          color: var(--lcd-ink);
        }

        .manual-view {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 8px;
          border-top: 1px dashed var(--border-subtle);
        }
        .manual-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .manual-title {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 800;
          color: var(--manual-ink);
        }
        .manual-state-badge {
          font-size: 11px;
          font-weight: 700;
          color: var(--lcd-muted);
        }
        .manual-state-badge.dirty {
          color: var(--manual-ink);
        }
        .manual-control {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 6px 0;
        }
        .manual-temp-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }
        .manual-temp {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 38px;
          font-weight: 800;
          line-height: 1;
          color: var(--lcd-ink);
        }
        .manual-hint {
          font-size: 11.5px;
          font-weight: 600;
          color: var(--lcd-muted);
        }
        .manual-arrows {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .arrow-btn {
          width: 48px;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          border: 1px solid var(--btn-border);
          background: var(--btn-bg);
          color: var(--lcd-ink);
          cursor: pointer;
          transition: background 0.12s, border-color 0.12s;
        }
        .arrow-btn:hover {
          background: var(--btn-hover);
          border-color: var(--manual-border);
        }
        .manual-current {
          text-align: center;
          font-size: 12px;
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          color: var(--lcd-muted);
        }
        .manual-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .btn-manual-apply {
          border: none;
          border-radius: 9px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          font-family: inherit;
          background: var(--manual-ink);
          color: #ffffff;
        }
        .btn-manual-apply:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .btn-manual-reset {
          background: transparent;
          color: var(--btn-text);
          border: 1px solid var(--btn-border);
          border-radius: 9px;
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .btn-manual-reset:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .manual-msg {
          text-align: center;
          font-size: 11.5px;
          font-weight: 700;
        }
        .manual-msg.ok { color: var(--ok); }
        .manual-msg.err { color: var(--danger); }
        .manual-msg.warn { color: var(--warn); }

        .chart-grid {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 6px;
          align-items: stretch;
        }
        .y-axis {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          font-size: 11px;
          font-weight: 800;
          color: var(--lcd-muted);
          user-select: none;
          text-align: right;
          padding-right: 2px;
        }
        .bars {
          display: grid;
          grid-template-columns: repeat(var(--cols, 48), minmax(0, 1fr));
          gap: 1.5px;
          height: var(--bar-height, 92px);
          touch-action: pan-y pinch-zoom;
          user-select: none;
          -webkit-user-select: none;
          cursor: default;
          position: relative;
          --dim-opacity: var(--inactive-bar-opacity, 0.44);
        }
        ha-card.is-editing .bars {
          touch-action: none;
          cursor: crosshair;
          --dim-opacity: var(--editing-inactive-opacity, 0.72);
        }
        .bar {
          display: flex;
          flex-direction: column-reverse;
          gap: 3px;
          position: relative;
          border-radius: 2px;
          padding: 1px 0;
        }
        .bar.hour-mark {
          box-shadow: -1px 0 0 var(--mark-hour);
        }
        .bar.major-mark {
          box-shadow: -1px 0 0 var(--mark-major);
        }
        .bar.is-now {
          outline: 1.5px solid var(--now-ring);
          outline-offset: 0px;
          z-index: 2;
        }
        .bar.is-hover {
          filter: var(--hover-filter);
        }
        .seg {
          flex: 1;
          border-radius: 2px;
          background: var(--seg-off);
          transition: background 0.06s linear, opacity 0.14s ease;
        }
        .bar[data-level="1"] .seg-1 {
          background: var(--c-t1);
        }
        .bar[data-level="2"] .seg-1,
        .bar[data-level="2"] .seg-2 {
          background: var(--c-t2);
        }
        .bar[data-level="3"] .seg-1,
        .bar[data-level="3"] .seg-2,
        .bar[data-level="3"] .seg-3 {
          background: var(--c-t3);
        }
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="1"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="2"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="2"] .seg-2,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-1,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-2,
        .bars.has-now .bar:not(.is-now):not(.is-hover)[data-level="3"] .seg-3 {
          opacity: var(--dim-opacity);
        }
        .bars.has-now .bar.is-now[data-level="1"] .seg-1,
        .bars.has-now .bar.is-now[data-level="2"] .seg-1,
        .bars.has-now .bar.is-now[data-level="2"] .seg-2,
        .bars.has-now .bar.is-now[data-level="3"] .seg-1,
        .bars.has-now .bar.is-now[data-level="3"] .seg-2,
        .bars.has-now .bar.is-now[data-level="3"] .seg-3 {
          opacity: 1;
          filter: var(--active-bar-filter);
        }

        .x-axis-wrap {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 6px;
          margin-top: 5px;
        }
        .x-axis {
          position: relative;
          height: 14px;
          font-size: 10px;
          font-weight: 700;
          color: var(--lcd-muted);
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        }
        .x-tick {
          position: absolute;
          top: 0;
          transform: translateX(-50%);
          white-space: nowrap;
        }
        .x-tick.first {
          transform: translateX(0);
        }
        .x-tick.last {
          transform: translateX(-100%);
        }

        .controls-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .pill-group {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }
        .pill-btn {
          border: 1px solid var(--btn-border);
          background: var(--btn-bg);
          color: var(--btn-text);
          border-radius: 8px;
          padding: 5px 8px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: background 0.12s, border-color 0.12s;
        }
        .pill-btn:hover {
          background: var(--btn-hover);
        }
        .pill-btn.active {
          background: var(--accent-soft);
          border-color: var(--accent);
          color: var(--text-main);
        }
        .pill-btn.legend-chip {
          cursor: default;
          background: transparent;
          border-color: var(--border-subtle);
        }
        .pill-btn.legend-chip:hover {
          background: transparent;
        }
        .swatch {
          width: 8px;
          height: 8px;
          border-radius: 2px;
          display: inline-block;
        }
        .swatch.t1 { background: var(--c-t1); }
        .swatch.t2 { background: var(--c-t2); }
        .swatch.t3 { background: var(--c-t3); }
        .temp-link {
          opacity: 0.84;
          font-weight: 600;
          cursor: pointer;
        }
        .temp-link:hover {
          text-decoration: underline;
          opacity: 1;
        }

        .actions-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px solid var(--border-subtle);
        }
        .actions-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .room-copy-row {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          padding-top: 8px;
          border-top: 1px dashed var(--border-subtle);
        }
        .room-copy-select-wrap {
          flex: 1 1 130px;
          min-width: 120px;
        }
        .scope-group {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        .btn-copy-room {
          border: 1px solid var(--accent-border);
          background: var(--accent-soft);
          color: var(--text-main);
          border-radius: 8px;
          padding: 5px 10px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.12s;
        }
        .btn-copy-room:hover {
          background: var(--btn-hover);
        }
        .copy-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          margin-right: 2px;
          white-space: nowrap;
        }
        .save-group {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-left: auto;
        }
        .btn-save {
          background: var(--save-bg);
          color: var(--save-ink);
          border: none;
          border-radius: 8px;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          font-family: inherit;
          transition: opacity 0.12s, transform 0.08s;
        }
        .btn-save:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .btn-cancel {
          background: transparent;
          color: var(--btn-text);
          border: 1px solid var(--btn-border);
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
        .btn-cancel:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .status-line {
          margin-top: 6px;
          font-size: 11px;
          min-height: 15px;
          color: var(--text-muted);
        }
        .status-line.ok { color: var(--ok); }
        .status-line.err { color: var(--danger); }
        .status-line.warn { color: var(--warn); }

        .rooms-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.48);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
          box-sizing: border-box;
        }
        .rooms-dialog {
          width: 100%;
          max-width: 380px;
          max-height: 80vh;
          display: flex;
          flex-direction: column;
          background: var(--modal-bg);
          color: var(--text-main);
          border: 1px solid var(--modal-border);
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
          overflow: hidden;
        }
        .rooms-dialog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .rooms-dialog-title {
          font-size: 15px;
          font-weight: 800;
          color: var(--text-main);
        }
        .rooms-close-btn {
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 18px;
          line-height: 1;
          padding: 4px 6px;
          border-radius: 8px;
          cursor: pointer;
        }
        .rooms-close-btn:hover {
          background: var(--btn-hover);
          color: var(--text-main);
        }
        .rooms-list {
          padding: 10px 12px 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          overflow-y: auto;
        }
        .room-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          background: var(--btn-bg);
          color: var(--text-main);
          font-family: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.12s, border-color 0.12s;
        }
        .room-row:hover {
          background: var(--btn-hover);
          border-color: var(--accent-border);
        }
        .room-left {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .room-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
        }
        .room-sub {
          font-size: 11px;
          color: var(--text-muted);
        }
        .room-temp {
          font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
          white-space: nowrap;
        }
        .room-temp.heating {
          color: var(--zone-heat-ink);
        }

        .zoom-short { display: none; }
        .free-ico { display: none; }
        .free-ico svg { display: block; }

        /* Adattamento schermi stretti / telefono: tiene "Auto", toglie "Manuale" e testo lucchetto */
        @media (max-width: 520px) {
          ha-card { padding: 12px; }
          .zone-title { font-size: 19px; }
          .zone-flame svg { width: 17px; height: 17px; }
          .mode-btn.manual-btn .mode-lbl { display: none; }
          .mode-btn { padding: 3px 7px; }
          .mode-btn.manual-btn { padding: 3px 7px; }
          .lock-btn span { display: none; }
          .lock-btn { padding: 4px 7px; }
          .badge { padding: 3px 7px; font-size: 10.5px; }
          .lcd-time-temp { gap: 4px; flex-wrap: nowrap; }
          .lcd-clock-wrap { gap: 4px; }
          .lcd-temps-right { gap: 6px; }
          .lcd-clock { font-size: 19px; letter-spacing: 0.4px; }
          .heating-badge { padding: 2px 4px; }
          .heating-label { display: none; }
          .lcd-temp { font-size: 17px; gap: 3px; }
          .avg-badge { font-size: 9px; }
          .lcd-coldest { font-size: 11px; }
          .lcd-readout { text-align: left; }
          .bars { height: calc(var(--bar-height, 92px) - 8px); gap: 1px; }
          .day-btn .d-name { font-size: 11px; }
          .controls-row { flex-wrap: nowrap; gap: 4px; }
          .pill-group { flex-wrap: nowrap; gap: 3px; }
          .brush-lvl { display: none; }
          .zoom-full { display: none; }
          .zoom-short { display: inline; }
          .pill-btn { padding: 5px 5.5px; font-size: 10.5px; gap: 3px; white-space: nowrap; }
        }

        /* Schermi molto piccoli (<= 420px): sostituisce "Libero" con icona matita */
        @media (max-width: 420px) {
          .free-lbl { display: none; }
          .free-ico { display: inline-flex; align-items: center; }
          .free-btn { padding: 5px 6px; }
        }
      </style>

      <ha-card class="${monoClass} ${borderClass}" data-theme="${initialTheme}">
        <div class="topbar">
          <div class="title-wrap">
            <div class="zone-title" id="zoneTitle"></div>
            <span class="zone-flame" id="zoneFlame" hidden aria-label="${escapeHtml(this._t("heating"))}">${ICON_FLAME}</span>
          </div>
          <div class="top-badges">
            <span class="badge" id="activeBandBadge" hidden></span>
            <span class="badge" id="switchBadge" hidden></span>
            <div class="mode-toggle" id="modeToggle" hidden>
              <button type="button" class="mode-btn" id="btnModeAuto" title="${escapeHtml(this._t("autoTitle"))}">${ICON_AUTO}<span class="mode-lbl">${escapeHtml(this._t("auto"))}</span></button>
              <button type="button" class="mode-btn manual-btn" id="btnModeManual" title="${escapeHtml(this._t("manualTitle"))}">${ICON_HAND}<span class="mode-lbl">${escapeHtml(this._t("manual"))}</span></button>
            </div>
            <button type="button" class="lock-btn" id="lockBtn" aria-pressed="false"></button>
          </div>
        </div>

        <div class="room-selector-row" id="roomSelectorRow" hidden>
          <span class="room-selector-label">${escapeHtml(this._t("room"))}</span>
          <div class="room-dd" id="roomDropdown">
            <button type="button" class="room-dd-btn" id="roomDdBtn" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(this._t("selectRoom"))}">
              <span class="room-dd-main" id="roomDdMain"></span>
              <span class="room-dd-temp" id="roomDdTemp"></span>
              <span class="room-dd-chevron">${ICON_CHEVRON}</span>
            </button>
            <div class="room-dd-menu" id="roomDdMenu" role="listbox" hidden></div>
          </div>
          <button type="button" class="all-auto-btn" id="btnAllAuto" hidden title="${escapeHtml(this._t("allAutoTitle"))}"></button>
        </div>

        <div class="day-selector" id="daySelector"></div>

        <div class="lcd-screen">
          <div class="lcd-header">
            <div class="lcd-time-temp">
              <div class="lcd-clock-wrap">
                <span class="lcd-clock" id="lcdClock">--:--</span>
                <span class="heating-badge" id="heatingBadge" hidden>${ICON_FLAME}<span class="heating-label" id="heatingLabel">${escapeHtml(this._t("heating"))}</span></span>
              </div>
              <div class="lcd-temps-right">
                <span class="lcd-temp" id="lcdTemp" hidden>
                  <span class="avg-badge" id="avgBadge">${escapeHtml(this._t("avg"))}</span><span id="lcdTempVal"></span>
                </span>
                <span class="lcd-coldest" id="lcdColdest" hidden title="${escapeHtml(this._t("coldestTitle"))}"></span>
              </div>
            </div>
            <div class="lcd-readout" id="lcdReadout"></div>
          </div>

          <div id="autoView">
            <div class="chart-grid">
              <div class="y-axis">
                <span>T3</span>
                <span>T2</span>
                <span>T1</span>
              </div>
              <div class="bars" id="bars"></div>
            </div>

            <div class="x-axis-wrap">
              <div></div>
              <div class="x-axis" id="xAxis"></div>
            </div>
          </div>

          <div class="manual-view" id="manualView" hidden>
            <div class="manual-top">
              <span class="manual-title" id="manualTitle"></span>
              <span class="manual-state-badge" id="manualBadge"></span>
            </div>
            <div class="manual-control">
              <div class="manual-temp-box">
                <span class="manual-temp" id="manualTemp">--.-°C</span>
                <span class="manual-hint" id="manualHint"></span>
              </div>
              <div class="manual-arrows">
                <button type="button" class="arrow-btn" id="btnManualUp" aria-label="+">${ICON_UP}</button>
                <button type="button" class="arrow-btn" id="btnManualDown" aria-label="-">${ICON_DOWN}</button>
              </div>
            </div>
            <div class="manual-current" id="manualCurrent"></div>
            <div class="manual-actions">
              <button type="button" class="btn-manual-apply" id="btnManualApply">${escapeHtml(this._t("apply"))}</button>
              <button type="button" class="btn-manual-reset" id="btnManualReset">${escapeHtml(this._t("reset"))}</button>
            </div>
            <div class="manual-msg" id="manualMsg" hidden></div>
          </div>
        </div>

        <div class="controls-row" id="controlsRow">
          <div class="pill-group" id="brushGroup"></div>
          <div class="pill-group" id="zoomGroup"></div>
        </div>

        <div class="actions-wrap" id="actionsWrap">
          <div class="actions-row" id="actionsRow">
            <div class="pill-group" id="copyGroup">
              <span class="copy-label">${escapeHtml(this._t("copyDayTo"))}</span>
              <button type="button" class="pill-btn" data-copy="weekdays">${escapeHtml(this._t("weekdays"))}</button>
              <button type="button" class="pill-btn" data-copy="weekend">${escapeHtml(this._t("weekend"))}</button>
              <button type="button" class="pill-btn" data-copy="all">${escapeHtml(this._t("all"))}</button>
            </div>
            <div class="save-group">
              <button type="button" class="btn-cancel" id="btnCancel" disabled>${escapeHtml(this._t("cancel"))}</button>
              <button type="button" class="btn-save" id="btnSave" disabled>${escapeHtml(this._t("save"))}</button>
            </div>
          </div>

          <div class="room-copy-row" id="roomCopyRow" hidden>
            <span class="copy-label">${escapeHtml(this._t("copyRoomTo"))}</span>
            <div class="select-wrap compact room-copy-select-wrap">
              <select class="copy-room-select" id="copyRoomSelect" aria-label="${escapeHtml(this._t("destRoom"))}"></select>
              <span class="select-chevron">${ICON_CHEVRON}</span>
            </div>
            <div class="scope-group">
              <button type="button" class="pill-btn active" id="copyScopeWeek">${escapeHtml(this._t("week"))}</button>
              <button type="button" class="pill-btn" id="copyScopeDay"></button>
            </div>
            <button type="button" class="btn-copy-room" id="btnCopyRoom">${escapeHtml(this._t("copy"))}</button>
          </div>
        </div>

        <div class="status-line" id="statusLine" hidden></div>

        <div class="rooms-backdrop" id="roomsModal" hidden>
          <div class="rooms-dialog" role="dialog" aria-modal="true" aria-labelledby="roomsDialogTitle">
            <div class="rooms-dialog-header">
              <span class="rooms-dialog-title" id="roomsDialogTitle">${escapeHtml(this._t("zoneThermostats"))}</span>
              <button type="button" class="rooms-close-btn" id="roomsCloseBtn" aria-label="${escapeHtml(this._t("close"))}">✕</button>
            </div>
            <div class="rooms-list" id="roomsList"></div>
          </div>
        </div>
      </ha-card>
    `;

    this._elCard = this.shadowRoot.querySelector("ha-card");
    this._elTitle = this.shadowRoot.getElementById("zoneTitle");
    this._elZoneFlame = this.shadowRoot.getElementById("zoneFlame");
    this._elBandBadge = this.shadowRoot.getElementById("activeBandBadge");
    this._elSwitchBadge = this.shadowRoot.getElementById("switchBadge");
    this._elModeToggle = this.shadowRoot.getElementById("modeToggle");
    this._elBtnModeAuto = this.shadowRoot.getElementById("btnModeAuto");
    this._elBtnModeManual = this.shadowRoot.getElementById("btnModeManual");
    this._elLockBtn = this.shadowRoot.getElementById("lockBtn");
    this._elRoomSelectorRow = this.shadowRoot.getElementById("roomSelectorRow");
    this._elRoomDd = this.shadowRoot.getElementById("roomDropdown");
    this._elRoomDdBtn = this.shadowRoot.getElementById("roomDdBtn");
    this._elRoomDdMain = this.shadowRoot.getElementById("roomDdMain");
    this._elRoomDdTemp = this.shadowRoot.getElementById("roomDdTemp");
    this._elRoomDdMenu = this.shadowRoot.getElementById("roomDdMenu");
    this._elBtnAllAuto = this.shadowRoot.getElementById("btnAllAuto");
    this._elDaySelector = this.shadowRoot.getElementById("daySelector");
    this._elClock = this.shadowRoot.getElementById("lcdClock");
    this._elHeatingBadge = this.shadowRoot.getElementById("heatingBadge");
    this._elHeatingLabel = this.shadowRoot.getElementById("heatingLabel");
    this._elTemp = this.shadowRoot.getElementById("lcdTemp");
    this._elAvgBadge = this.shadowRoot.getElementById("avgBadge");
    this._elTempVal = this.shadowRoot.getElementById("lcdTempVal");
    this._elColdest = this.shadowRoot.getElementById("lcdColdest");
    this._elReadout = this.shadowRoot.getElementById("lcdReadout");
    this._elAutoView = this.shadowRoot.getElementById("autoView");
    this._elManualView = this.shadowRoot.getElementById("manualView");
    this._elManualTitle = this.shadowRoot.getElementById("manualTitle");
    this._elManualBadge = this.shadowRoot.getElementById("manualBadge");
    this._elManualTemp = this.shadowRoot.getElementById("manualTemp");
    this._elManualHint = this.shadowRoot.getElementById("manualHint");
    this._elBtnManualUp = this.shadowRoot.getElementById("btnManualUp");
    this._elBtnManualDown = this.shadowRoot.getElementById("btnManualDown");
    this._elManualCurrent = this.shadowRoot.getElementById("manualCurrent");
    this._elBtnManualApply = this.shadowRoot.getElementById("btnManualApply");
    this._elBtnManualReset = this.shadowRoot.getElementById("btnManualReset");
    this._elManualMsg = this.shadowRoot.getElementById("manualMsg");
    this._elBars = this.shadowRoot.getElementById("bars");
    this._elXAxis = this.shadowRoot.getElementById("xAxis");
    this._elControlsRow = this.shadowRoot.getElementById("controlsRow");
    this._elBrushGroup = this.shadowRoot.getElementById("brushGroup");
    this._elZoomGroup = this.shadowRoot.getElementById("zoomGroup");
    this._elActionsWrap = this.shadowRoot.getElementById("actionsWrap");
    this._elActionsRow = this.shadowRoot.getElementById("actionsRow");
    this._elCopyGroup = this.shadowRoot.getElementById("copyGroup");
    this._elRoomCopyRow = this.shadowRoot.getElementById("roomCopyRow");
    this._elCopyRoomSelect = this.shadowRoot.getElementById("copyRoomSelect");
    this._elCopyScopeWeek = this.shadowRoot.getElementById("copyScopeWeek");
    this._elCopyScopeDay = this.shadowRoot.getElementById("copyScopeDay");
    this._elBtnCopyRoom = this.shadowRoot.getElementById("btnCopyRoom");
    this._elBtnSave = this.shadowRoot.getElementById("btnSave");
    this._elBtnCancel = this.shadowRoot.getElementById("btnCancel");
    this._elStatus = this.shadowRoot.getElementById("statusLine");
    this._elRoomsModal = this.shadowRoot.getElementById("roomsModal");
    this._elRoomsDialogTitle = this.shadowRoot.getElementById("roomsDialogTitle");
    this._elRoomsCloseBtn = this.shadowRoot.getElementById("roomsCloseBtn");
    this._elRoomsList = this.shadowRoot.getElementById("roomsList");

    this._elTitle.textContent = this._config.title;
    this._elRoomsDialogTitle.textContent = `${this._t("zoneThermostats")} · ${this._config.title}`;
    if (this._elHeatingLabel) {
      this._elHeatingLabel.textContent = this._config.heating_label;
    }
    this._elRoomSelectorRow.hidden = !this._config.isMultiRoom;

    this._applyCustomStyles();

    this._elLockBtn.addEventListener("click", () => this._toggleLock());
    this._elBtnModeAuto.addEventListener("click", () => this._setRoomMode("auto"));
    this._elBtnModeManual.addEventListener("click", () => this._setRoomMode("manual"));
    this._elBtnAllAuto.addEventListener("click", () => this._resetAllRoomsToAuto());
    this._elBtnManualUp.addEventListener("click", () => this._stepManualTemp(1));
    this._elBtnManualDown.addEventListener("click", () => this._stepManualTemp(-1));
    this._elBtnManualApply.addEventListener("click", () => this._applyManualTemp());
    this._elBtnManualReset.addEventListener("click", () => this._resetManualDraft());

    this._elZoneFlame.addEventListener("click", () => {
      if (this._config.allZoneEntities.length > 1) {
        this._toggleRoomsModal(true);
      } else if (this._config.allZoneEntities.length === 1) {
        this._openMoreInfo(this._config.allZoneEntities[0].entity);
      }
    });

    this._elRoomDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this._roomDdOpen = !this._roomDdOpen;
      this._elRoomDd.classList.toggle("open", this._roomDdOpen);
      this._elRoomDdBtn.setAttribute("aria-expanded", String(this._roomDdOpen));
      this._elRoomDdMenu.hidden = !this._roomDdOpen;
    });

    this.shadowRoot.addEventListener("click", (e) => {
      if (this._roomDdOpen && !this._elRoomDd.contains(e.target)) {
        this._roomDdOpen = false;
        this._elRoomDd.classList.remove("open");
        this._elRoomDdBtn.setAttribute("aria-expanded", "false");
        this._elRoomDdMenu.hidden = true;
      }
    });

    this._elCopyScopeWeek.addEventListener("click", () => {
      this._copyRoomScope = "week";
      this._renderCopyRoomControls();
    });
    this._elCopyScopeDay.addEventListener("click", () => {
      this._copyRoomScope = "day";
      this._renderCopyRoomControls();
    });
    this._elBtnCopyRoom.addEventListener("click", () => this._copySelectedRoom());

    this._elDaySelector.innerHTML = "";
    for (const d of this._days()) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-btn";
      btn.dataset.day = d.key;
      btn.innerHTML = `<span class="d-num">${d.num}</span><span class="d-name">${d.short}</span>`;
      btn.addEventListener("click", () => {
        this._selectedDay = d.key;
        this._hoverSlot = null;
        this._renderDayButtons();
        this._renderCopyRoomControls();
        this._renderBars();
        this._updateReadout();
      });
      this._elDaySelector.appendChild(btn);
    }

    const zooms = [
      { id: "all", label: "00–24", mobile: "24H" },
      { id: "am", label: "00–12", mobile: "AM" },
      { id: "pm", label: "12–24", mobile: "PM" },
    ];
    for (const z of zooms) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.dataset.zoom = z.id;
      btn.innerHTML = `<span class="zoom-full">${z.label}</span><span class="zoom-short">${z.mobile}</span>`;
      btn.addEventListener("click", () => {
        this._viewMode = z.id;
        this._renderZoomButtons();
        this._renderBars();
        this._renderXAxis();
      });
      this._elZoomGroup.appendChild(btn);
    }

    this._elCopyGroup.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => this._copySelectedDay(btn.dataset.copy));
    });

    this._elBtnSave.addEventListener("click", () => this._saveAll());
    this._elBtnCancel.addEventListener("click", () => this._cancelChanges());

    this._elTemp.addEventListener("click", () => {
      if (this._primaryIsGroup) {
        this._toggleRoomsModal(true);
      } else if (this._primaryTempEntityId) {
        this._openMoreInfo(this._primaryTempEntityId);
      }
    });

    this._elColdest.addEventListener("click", () => {
      if (this._coldestEntityId) {
        this._openMoreInfo(this._coldestEntityId);
      }
    });

    this._elRoomsCloseBtn.addEventListener("click", () => this._toggleRoomsModal(false));
    this._elRoomsModal.addEventListener("click", (e) => {
      if (e.target === this._elRoomsModal) {
        this._toggleRoomsModal(false);
      }
    });

    this._elBars.addEventListener("pointerdown", (e) => this._onPointerDown(e));
    this._elBars.addEventListener("pointermove", (e) => this._onPointerMove(e));
    this._elBars.addEventListener("pointerup", (e) => this._onPointerUp(e));
    this._elBars.addEventListener("pointercancel", (e) => this._onPointerCancel(e));
    this._elBars.addEventListener("pointerleave", () => {
      if (!this._isDragging) {
        this._hoverSlot = null;
        this._updateHoverHighlight();
        this._updateReadout();
      }
    });

    this._renderZoomButtons();
    this._renderXAxis();
    this._domBuilt = true;
    this._applyTheme();
    this._updateLockUi();
  }

  _toggleLock() {
    this._locked = !this._locked;
    if (this._locked) {
      this._isDragging = false;
      this._lastSlot = null;
      this._activePointerId = null;
    }
    this._updateLockUi();
    this._renderBrushButtons();
    this._renderCopyRoomControls();
    this._updateReadout();
    this._renderFooter();
  }

  _updateLockUi() {
    if (!this._elCard || !this._elLockBtn) return;
    this._elCard.classList.toggle("is-editing", !this._locked);
    this._elLockBtn.classList.toggle("unlocked", !this._locked);
    this._elLockBtn.setAttribute("aria-pressed", String(!this._locked));

    if (this._locked) {
      this._elLockBtn.innerHTML = `${ICON_LOCK_CLOSED}<span>${escapeHtml(this._t("locked"))}</span>`;
      this._elLockBtn.title = this._t("unlockTitle");
    } else {
      this._elLockBtn.innerHTML = `${ICON_LOCK_OPEN}<span>${escapeHtml(this._t("edit"))}</span>`;
      this._elLockBtn.title = this._t("lockTitle");
    }
  }

  _renderRoomSelector() {
    if (!this._config.isMultiRoom || !this._elRoomDd) return;

    const rooms = this._config.rooms;
    const curRoom = this._currentRoom();

    const buildIconsHtml = (room, info) => {
      const manualPill = this._isRoomManual(room.id)
        ? `<span class="room-icon-pill manual" title="${escapeHtml(this._t("manual"))}">${ICON_HAND}</span>`
        : "";
      const heatPill = info?.isHeating
        ? `<span class="room-icon-pill heat" title="${escapeHtml(this._t("heating"))}">${ICON_FLAME}</span>`
        : "";
      return `${manualPill}${heatPill}`;
    };

    if (curRoom) {
      const curInfo = this._hass ? this._analyzeEntities(curRoom.room_entities) : null;
      const dirtyDot = this._isRoomDirty(curRoom.id) ? `<span class="room-dd-dirty"></span>` : "";
      this._elRoomDdMain.innerHTML = `${buildIconsHtml(curRoom, curInfo)}<span class="room-dd-name">${escapeHtml(curRoom.name)}</span>${dirtyDot}`;
      this._elRoomDdTemp.textContent = curInfo ? curInfo.avgText : "";
    }

    this._elRoomDdMenu.innerHTML = "";
    for (const r of rooms) {
      const info = this._hass ? this._analyzeEntities(r.room_entities) : null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `room-dd-opt${r.id === this._selectedRoomId ? " selected" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(r.id === this._selectedRoomId));
      const dirtyDot = this._isRoomDirty(r.id) ? `<span class="room-dd-dirty"></span>` : "";
      btn.innerHTML = `
        ${buildIconsHtml(r, info)}
        <span class="room-dd-name">${escapeHtml(r.name)}</span>
        ${dirtyDot}
        <span class="room-dd-temp">${info ? escapeHtml(info.avgText) : ""}</span>
      `;
      btn.addEventListener("click", () => {
        this._selectedRoomId = r.id;
        this._roomDdOpen = false;
        this._elRoomDd.classList.remove("open");
        this._elRoomDdBtn.setAttribute("aria-expanded", "false");
        this._elRoomDdMenu.hidden = true;
        this._hoverSlot = null;
        this._manualMsg = "";
        this._renderRoomSelector();
        this._renderCopyRoomControls();
        this._renderDayButtons();
        this._updateHeader();
        this._renderBars();
        this._updateReadout();
        this._renderManualUi();
      });
      this._elRoomDdMenu.appendChild(btn);
    }

    if (this._elBtnAllAuto) {
      const manualCount = rooms.filter((r) => this._isRoomManual(r.id)).length;
      const showAllAuto = this._config.isMultiRoom && this._isManualAvailable() && manualCount > 0;
      this._elBtnAllAuto.hidden = !showAllAuto;
      this._elBtnAllAuto.disabled = this._manualBusy;
      if (showAllAuto) {
        this._elBtnAllAuto.innerHTML = `${ICON_AUTO}<span>${escapeHtml(this._t("allAuto"))} (${manualCount})</span>`;
      }
    }
  }

  _renderCopyRoomControls() {
    if (!this._config.isMultiRoom || !this._elCopyRoomSelect) return;

    const prevTarget = this._elCopyRoomSelect.value;
    const others = this._config.rooms.filter((r) => r.id !== this._selectedRoomId);
    const desiredValues = [...others.map((r) => r.id), "__all__"];

    const existingOpts = this._elCopyRoomSelect.options;
    const needsRebuild =
      existingOpts.length !== desiredValues.length ||
      desiredValues.some((v, i) => existingOpts[i]?.value !== v);

    if (needsRebuild) {
      this._elCopyRoomSelect.innerHTML = "";
      for (const r of others) {
        const opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.name;
        this._elCopyRoomSelect.appendChild(opt);
      }
      const allOpt = document.createElement("option");
      allOpt.value = "__all__";
      allOpt.textContent = this._t("allRooms");
      this._elCopyRoomSelect.appendChild(allOpt);
    }

    if (prevTarget && desiredValues.includes(prevTarget)) {
      this._elCopyRoomSelect.value = prevTarget;
    } else if (desiredValues.length > 0) {
      this._elCopyRoomSelect.value = desiredValues[0];
    }

    const dayObj = this._days().find((d) => d.key === this._selectedDay);
    this._elCopyScopeDay.textContent = this._t("onlyDay", { day: dayObj?.short || this._selectedDay });
    this._elCopyScopeWeek.classList.toggle("active", this._copyRoomScope === "week");
    this._elCopyScopeDay.classList.toggle("active", this._copyRoomScope === "day");
  }

  _refresh(forceBars) {
    if (!this._domBuilt || !this._hass) return;

    this._applyTheme();
    this._updateLockUi();
    this._renderRoomSelector();
    this._renderCopyRoomControls();
    this._renderDayButtons();
    this._renderBrushButtons();
    this._updateHeader();
    this._updateClockAndNowBar();

    if (this._roomsModalOpen) {
      this._renderRoomsModal();
    }

    if (!this._isDragging && (forceBars || !this._isDayDirty(this._selectedRoomId, this._selectedDay))) {
      this._renderBars();
    } else if (!this._isDragging) {
      this._updateReadout();
    }

    this._renderManualUi();
  }

  _updateHeader() {
    const curRoom = this._currentRoom();
    const roomInfo = curRoom ? this._analyzeEntities(curRoom.room_entities) : null;
    const zoneInfo = this._analyzeEntities(this._config.allZoneEntities);

    if (this._elZoneFlame) {
      const showZoneFlame = Boolean(this._config.show_zone_flame && zoneInfo?.isHeating);
      this._elZoneFlame.hidden = !showZoneFlame;
      if (showZoneFlame) {
        this._elZoneFlame.title = zoneInfo.heatingTooltip;
      }
    }

    if (roomInfo) {
      if (this._elHeatingBadge) {
        const showHeat = this._config.show_heating_badge && roomInfo.isHeating;
        this._elHeatingBadge.hidden = !showHeat;
        if (showHeat) {
          this._elHeatingBadge.title = roomInfo.heatingTooltip;
        }
      }

      this._elTemp.hidden = false;
      this._elAvgBadge.hidden = !roomInfo.isGroup;
      this._elTempVal.textContent = roomInfo.avgText;
      this._elTemp.title = roomInfo.primaryTitle;
      this._primaryTempEntityId = roomInfo.primaryEntityId;
      this._primaryIsGroup = roomInfo.isGroup;
    } else {
      if (this._elHeatingBadge) this._elHeatingBadge.hidden = true;
      this._elTemp.hidden = true;
      this._primaryTempEntityId = null;
      this._primaryIsGroup = false;
    }

    if (this._config.show_coldest && zoneInfo?.coldest) {
      this._elColdest.hidden = false;
      this._coldestEntityId = zoneInfo.coldest.entityId;
      this._elColdest.textContent = this._config.show_coldest_name
        ? `↓ ${zoneInfo.coldest.text} ${zoneInfo.coldest.name}`
        : `↓ ${zoneInfo.coldest.text}`;
      this._elColdest.title = `${this._t("coldestTitle")}: ${zoneInfo.coldest.name} (${zoneInfo.coldest.text})`;
    } else {
      this._elColdest.hidden = true;
      this._coldestEntityId = null;
    }

    if (this._config.switch_entity) {
      const sw = this._hass?.states?.[this._config.switch_entity];
      const isOn = sw?.state === "on";
      this._elSwitchBadge.hidden = false;
      this._elSwitchBadge.textContent = isOn
        ? this._config.switch_labels.on
        : this._config.switch_labels.off;
      this._elSwitchBadge.className = `badge ${isOn ? "on" : "off"}`;
    } else {
      this._elSwitchBadge.hidden = true;
    }

    if (this._config.show_header_badge) {
      const todayPattern = this._getDraftPattern(this._todayKey(), this._selectedRoomId);
      const nowLevel = todayPattern[this._nowSlot()] || "1";
      const tInfo = this._resolveTemp(nowLevel);
      const bandLabel = this._config.labels["t" + nowLevel];
      this._elBandBadge.hidden = false;
      this._elBandBadge.textContent = `T${nowLevel} · ${bandLabel} (${tInfo.text})`;
    } else {
      this._elBandBadge.hidden = true;
    }
  }

  _updateClockAndNowBar() {
    const now = new Date();
    this._elClock.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const isToday = this._selectedDay === this._todayKey();
    const nowSlot = this._nowSlot();

    this._elBars.classList.toggle("has-now", isToday);
    this._elBars.querySelectorAll(".bar").forEach((bar) => {
      const s = Number(bar.dataset.slot);
      bar.classList.toggle("is-now", isToday && s === nowSlot);
    });
    this._updateHeader();
    this._updateReadout();
  }

  _renderDayButtons() {
    const today = this._todayKey();
    this._elDaySelector.querySelectorAll(".day-btn").forEach((btn) => {
      const key = btn.dataset.day;
      btn.classList.toggle("selected", key === this._selectedDay);

      btn.querySelector(".dot-today")?.remove();
      btn.querySelector(".dot-dirty")?.remove();

      if (key === today) {
        const dot = document.createElement("span");
        dot.className = "dot-today";
        dot.title = this._t("today");
        btn.appendChild(dot);
      }
      if (this._isDayDirty(this._selectedRoomId, key)) {
        const dot = document.createElement("span");
        dot.className = "dot-dirty";
        dot.title = this._t("unsaved");
        btn.appendChild(dot);
      }
    });
  }

  _renderBrushButtons() {
    this._elBrushGroup.innerHTML = "";

    if (!this._locked) {
      const autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = `pill-btn free-btn ${this._brush === "auto" ? "active" : ""}`;
      autoBtn.innerHTML = `<span class="free-ico">${ICON_PEN}</span><span class="free-lbl">${escapeHtml(this._t("free"))}</span>`;
      autoBtn.title = this._t("freeTitle");
      autoBtn.setAttribute("aria-label", this._t("free"));
      autoBtn.addEventListener("click", () => {
        this._brush = "auto";
        this._renderBrushButtons();
      });
      this._elBrushGroup.appendChild(autoBtn);
    }

    for (const lvl of ["1", "2", "3"]) {
      const tInfo = this._resolveTemp(lvl);
      const chip = this._locked
        ? document.createElement("div")
        : document.createElement("button");

      if (!this._locked) chip.type = "button";
      chip.className = this._locked
        ? "pill-btn legend-chip"
        : `pill-btn ${this._brush === lvl ? "active" : ""}`;
      chip.innerHTML = `<span class="swatch t${lvl}"></span><span class="brush-lvl">T${lvl}</span>`;

      const tempSpan = document.createElement("span");
      tempSpan.className = "temp-link";
      tempSpan.textContent = tInfo.text;
      if (tInfo.entityId) {
        tempSpan.title = this._config.labels["t" + lvl];
        tempSpan.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this._openMoreInfo(tInfo.entityId);
        });
      }
      chip.appendChild(tempSpan);

      if (!this._locked) {
        chip.addEventListener("click", () => {
          this._brush = lvl;
          this._renderBrushButtons();
        });
      }
      this._elBrushGroup.appendChild(chip);
    }
  }

  _renderZoomButtons() {
    this._elZoomGroup.querySelectorAll("[data-zoom]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.zoom === this._viewMode);
    });
  }

  _renderXAxis() {
    const { startH, spanH, ticks } = this._viewRange();
    this._elXAxis.innerHTML = "";
    ticks.forEach((h, idx) => {
      const el = document.createElement("span");
      el.className = "x-tick";
      if (idx === 0) el.classList.add("first");
      if (idx === ticks.length - 1) el.classList.add("last");
      el.style.left = `${((h - startH) / spanH) * 100}%`;
      el.textContent = String(h);
      this._elXAxis.appendChild(el);
    });
  }

  _renderBars() {
    const { start, count } = this._viewRange();
    const pattern = this._getDraftPattern(this._selectedDay, this._selectedRoomId);
    const todayKey = this._todayKey();
    const nowSlot = this._nowSlot();
    const isToday = this._selectedDay === todayKey;

    this._elBars.style.setProperty("--cols", String(count));
    this._elBars.classList.toggle("has-now", isToday);
    this._elBars.innerHTML = "";

    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const slot = start + i;
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.dataset.slot = String(slot);
      bar.dataset.level = pattern[slot] || "1";

      if (i > 0 && slot % 8 === 0) bar.classList.add("major-mark");
      else if (i > 0 && slot % 2 === 0) bar.classList.add("hour-mark");

      if (isToday && slot === nowSlot) {
        bar.classList.add("is-now");
      }

      bar.innerHTML = `<span class="seg seg-1"></span><span class="seg seg-2"></span><span class="seg seg-3"></span>`;
      frag.appendChild(bar);
    }
    this._elBars.appendChild(frag);
    this._updateHoverHighlight();
  }

  _updateHoverHighlight() {
    this._elBars.querySelectorAll(".bar").forEach((bar) => {
      bar.classList.toggle("is-hover", Number(bar.dataset.slot) === this._hoverSlot);
    });
  }

  _updateReadout() {
    const room = this._currentRoom();
    if (this._isManualAvailable() && room && this._isRoomManual(room.id)) {
      this._elReadout.textContent = this._t("manualReadout");
      return;
    }

    const pattern = this._getDraftPattern(this._selectedDay, this._selectedRoomId);
    let slot = this._hoverSlot;
    let prefix = "";
    if (slot === null) {
      if (this._selectedDay === this._todayKey()) {
        slot = this._nowSlot();
        prefix = this._t("now");
      } else {
        const dayObj = this._days().find((d) => d.key === this._selectedDay);
        this._elReadout.textContent = this._locked
          ? `${dayObj?.full || ""} · ${this._t("unlockToEdit")}`
          : `${dayObj?.full || ""} · ${this._t("tapOrDrag")}`;
        return;
      }
    }
    const lvl = pattern[slot] || "1";
    const tInfo = this._resolveTemp(lvl);
    const lbl = this._config.labels["t" + lvl];
    this._elReadout.innerHTML = `${prefix}<strong>${this._slotRangeLabel(
      slot
    )}</strong> · T${lvl} ${escapeHtml(lbl)} (${escapeHtml(tInfo.text)})`;
  }

  _daySuffix(count) {
    if (this._lang === "it") return count === 1 ? "o" : "i";
    if (this._lang === "de") return count === 1 ? "" : "e";
    return count === 1 ? "" : "s";
  }

  _renderFooter() {
    const { totalDays, totalRooms } = this._getDirtyStats();
    const uninit = this._getUninitializedEntries();
    const missing = this._getMissingEntities();
    const canInitSave = totalDays === 0 && uninit.length > 0;
    const showActions = !this._locked || totalDays > 0 || canInitSave;

    this._elActionsWrap.hidden = !showActions;
    this._elCopyGroup.hidden = this._locked || !this._config.show_copy_bar;
    this._elRoomCopyRow.hidden =
      this._locked || !this._config.isMultiRoom || !this._config.show_room_copy_bar;

    this._elBtnSave.disabled = this._saving || (!totalDays && !canInitSave);
    this._elBtnCancel.disabled = this._saving || !totalDays;

    if (this._saving) {
      this._elBtnSave.textContent = this._t("saving");
    } else if (totalRooms > 1) {
      this._elBtnSave.textContent = `${this._t("save")} (${totalRooms})`;
    } else if (totalDays > 1) {
      this._elBtnSave.textContent = `${this._t("save")} (${totalDays})`;
    } else if (canInitSave) {
      this._elBtnSave.textContent =
        uninit.length > 7 ? `${this._t("init")} (${uninit.length})` : this._t("init");
    } else {
      this._elBtnSave.textContent = this._t("save");
    }

    this._elStatus.className = "status-line";
    let text = "";
    if (this._statusMsg) {
      text = this._statusMsg;
      if (this._statusType) this._elStatus.classList.add(this._statusType);
    } else if (totalDays > 0) {
      this._elStatus.classList.add("warn");
      text =
        totalRooms > 1
          ? this._t("msgUnsavedMulti", { rooms: totalRooms, days: totalDays })
          : this._t("msgUnsavedSingle", { days: totalDays, suffix: this._daySuffix(totalDays) });
      if (this._locked) text += this._t("msgLockedSuffix");
    } else if (missing.length > 0 && this._hass) {
      this._elStatus.classList.add("err");
      const preview = missing.slice(0, 2).join(", ") + (missing.length > 2 ? ", ..." : "");
      text = this._t("msgMissing", { count: missing.length, preview });
    } else if (canInitSave) {
      this._elStatus.classList.add("warn");
      text = this._t("msgInit", { count: uninit.length, suffix: this._daySuffix(uninit.length) });
    } else if (!this._locked) {
      text = this._t("msgEditHint");
    }

    this._elStatus.textContent = text;
    this._elStatus.hidden = !text;
  }

  _pointerToSlotAndLevel(e) {
    const rect = this._elBars.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const { start, count } = this._viewRange();
    const relX = Math.max(0, Math.min(0.99999, (e.clientX - rect.left) / rect.width));
    const slot = start + Math.floor(relX * count);

    let level;
    if (this._brush === "auto") {
      const relY = (e.clientY - rect.top) / rect.height;
      level = relY < 1 / 3 ? "3" : relY < 2 / 3 ? "2" : "1";
    } else {
      level = this._brush;
    }
    return { slot, level };
  }

  _setSlot(slot, level) {
    if (slot < 0 || slot >= 48) return;
    const roomId = this._selectedRoomId;
    const day = this._selectedDay;
    const current = this._getDraftPattern(day, roomId);
    if (current[slot] === level) return;

    const updated = current.slice(0, slot) + level + current.slice(slot + 1);
    this._setDraftPattern(roomId, day, updated);

    const bar = this._elBars.querySelector(`.bar[data-slot="${slot}"]`);
    if (bar) bar.dataset.level = level;
  }

  _onPointerDown(e) {
    if (this._locked) {
      const hit = this._pointerToSlotAndLevel(e);
      if (hit) {
        this._hoverSlot = hit.slot;
        this._updateHoverHighlight();
        this._updateReadout();
      }
      return;
    }

    if (e.button !== 0 && e.pointerType === "mouse") return;
    const hit = this._pointerToSlotAndLevel(e);
    if (!hit) return;

    e.preventDefault();
    this._isDragging = true;
    this._activePointerId = e.pointerId;
    this._lastSlot = hit.slot;
    this._hoverSlot = hit.slot;

    try {
      this._elBars.setPointerCapture(e.pointerId);
    } catch (_) {
      /* ignore */
    }

    this._setSlot(hit.slot, hit.level);
    this._updateHoverHighlight();
    this._updateReadout();
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
  }

  _onPointerMove(e) {
    if (this._locked) {
      if (e.pointerType === "mouse") {
        const hit = this._pointerToSlotAndLevel(e);
        if (hit) {
          this._hoverSlot = hit.slot;
          this._updateHoverHighlight();
          this._updateReadout();
        }
      }
      return;
    }

    const hit = this._pointerToSlotAndLevel(e);
    if (!hit) return;

    this._hoverSlot = hit.slot;
    if (this._isDragging && e.pointerId === this._activePointerId) {
      e.preventDefault();
      if (this._lastSlot === null) this._lastSlot = hit.slot;
      const step = hit.slot >= this._lastSlot ? 1 : -1;
      for (let s = this._lastSlot; s !== hit.slot + step; s += step) {
        this._setSlot(s, hit.level);
      }
      this._lastSlot = hit.slot;
      this._renderRoomSelector();
      this._renderDayButtons();
      this._renderFooter();
    }
    this._updateHoverHighlight();
    this._updateReadout();
  }

  _onPointerUp(e) {
    if (this._locked || !this._isDragging) return;
    this._isDragging = false;
    this._lastSlot = null;
    try {
      if (this._activePointerId !== null) {
        this._elBars.releasePointerCapture(this._activePointerId);
      }
    } catch (_) {
      /* ignore */
    }
    this._activePointerId = null;
    this._updateHeader();
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
  }

  _onPointerCancel(e) {
    if (this._locked) {
      this._hoverSlot = null;
      this._updateHoverHighlight();
      this._updateReadout();
      return;
    }
    this._onPointerUp(e);
  }

  _copySelectedDay(mode) {
    if (this._locked) return;
    const roomId = this._selectedRoomId;
    const sourcePattern = this._getDraftPattern(this._selectedDay, roomId);
    let targets = [];
    if (mode === "weekdays") targets = ["lun", "mar", "mer", "gio", "ven"];
    else if (mode === "weekend") targets = ["sab", "dom"];
    else targets = this._days().map((d) => d.key);

    for (const dayKey of targets) {
      this._setDraftPattern(roomId, dayKey, sourcePattern);
    }
    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();
    const label =
      mode === "weekdays"
        ? this._t("weekdays")
        : mode === "weekend"
        ? this._t("weekend")
        : this._t("all");
    this._setStatus(this._t("msgCopiedDay", { label }), "warn", 3500);
  }

  _copySelectedRoom() {
    if (this._locked || !this._config.isMultiRoom) return;
    const sourceRoom = this._currentRoom();
    const targetValue = this._elCopyRoomSelect?.value;
    if (!sourceRoom || !targetValue) return;

    const targetRooms =
      targetValue === "__all__"
        ? this._config.rooms.filter((r) => r.id !== sourceRoom.id)
        : this._config.rooms.filter((r) => r.id === targetValue);
    if (targetRooms.length === 0) return;

    const dayKeys = this._copyRoomScope === "week" ? this._days().map((d) => d.key) : [this._selectedDay];
    let changedCount = 0;

    for (const tr of targetRooms) {
      for (const dk of dayKeys) {
        const srcPattern = this._getDraftPattern(dk, sourceRoom.id);
        const before = this._getDraftPattern(dk, tr.id);
        this._setDraftPattern(tr.id, dk, srcPattern);
        if (srcPattern !== before) changedCount++;
      }
    }

    this._renderRoomSelector();
    this._renderDayButtons();
    this._renderFooter();

    const targetLabel =
      targetValue === "__all__" ? this._t("allRooms") : targetRooms[0].name;
    const dayObj = this._days().find((d) => d.key === this._selectedDay);
    const scopeLabel =
      this._copyRoomScope === "week"
        ? this._t("week")
        : this._t("onlyDay", { day: dayObj?.full || this._selectedDay });

    if (changedCount > 0) {
      this._setStatus(
        this._t("msgCopiedRoom", { src: sourceRoom.name, dst: targetLabel, scope: scopeLabel }),
        "warn",
        4200
      );
    } else {
      this._setStatus(
        this._t("msgNoDiff", { dst: targetLabel, scope: scopeLabel }),
        "info",
        3000
      );
    }
  }

  _cancelChanges() {
    this._drafts = {};
    this._dirtyMap = {};
    if (this._config.auto_lock_on_save) {
      this._locked = true;
    }
    this._updateLockUi();
    this._renderRoomSelector();
    this._renderCopyRoomControls();
    this._renderDayButtons();
    this._renderBrushButtons();
    this._renderBars();
    this._updateHeader();
    this._updateReadout();
    this._setStatus(this._t("msgCancelled"), "info", 2200);
  }

  async _saveAll() {
    if (!this._hass || this._saving) return;

    const dirtyEntries = this._getDirtyEntries();
    const toSave = dirtyEntries.length > 0 ? dirtyEntries : this._getUninitializedEntries();
    if (toSave.length === 0) return;

    const missing = toSave.filter(
      ({ room, dayKey }) => !this._hass.states[room.dayEntities[dayKey]]
    );
    if (missing.length > 0) {
      const names = missing.slice(0, 3).map(({ room, dayKey }) => room.dayEntities[dayKey]);
      const preview = names.join(", ") + (missing.length > 3 ? ", ..." : "");
      this._setStatus(this._t("msgMissing", { count: missing.length, preview }), "err", 6000);
      return;
    }

    this._saving = true;
    this._renderFooter();
    const savedRooms = new Set();

    try {
      for (const { room, dayKey } of toSave) {
        const entityId = room.dayEntities[dayKey];
        const value = this._isDayDirty(room.id, dayKey)
          ? this._drafts[room.id][dayKey]
          : room.defaultPattern;
        await this._hass.callService("input_text", "set_value", {
          entity_id: entityId,
          value,
        });
        savedRooms.add(room.id);
        if (this._drafts[room.id]) {
          delete this._drafts[room.id][dayKey];
          if (Object.keys(this._drafts[room.id]).length === 0) delete this._drafts[room.id];
        }
        if (this._dirtyMap[room.id]) {
          this._dirtyMap[room.id].delete(dayKey);
          if (this._dirtyMap[room.id].size === 0) delete this._dirtyMap[room.id];
        }
      }
      if (this._config.auto_lock_on_save) {
        this._locked = true;
      }
      this._setStatus(
        savedRooms.size > 1
          ? this._t("msgSavedMulti", { rooms: savedRooms.size, days: toSave.length })
          : this._t("msgSavedSingle", { days: toSave.length, suffix: this._daySuffix(toSave.length) }),
        "ok",
        3200
      );
    } catch (err) {
      this._setStatus(this._t("msgErrSave", { err: err?.message || err }), "err", 5000);
    } finally {
      this._saving = false;
      this._lastSig = this._computeHassSignature();
      this._refresh(true);
    }
  }
}

if (!customElements.get("bpt-th345-scheduler-card")) {
  customElements.define("bpt-th345-scheduler-card", BptTh345SchedulerCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "bpt-th345-scheduler-card")) {
  window.customCards.push({
    type: "bpt-th345-scheduler-card",
    name: "BPT TH345 Scheduler Card",
    description:
      "Grafico interattivo a 3 fasce (T1/T2/T3) ogni 30 minuti per giorno e singola stanza.",
  });
}