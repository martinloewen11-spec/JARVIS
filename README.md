# JARVIS · Personal Intelligence

A complete mobile-first rebuild for GitHub Pages.

## Features
- Futuristic dark dashboard with responsive desktop sidebar and iPhone bottom navigation.
- Local WebLLM inference with LFM2.5 350M when WebGPU is available.
- Local task, calendar, project, notes, memory, routines and school workspaces.
- Browser speech input and speech synthesis where supported.
- Human-confirmed iOS Shortcuts handoff.
- Local browser storage and offline app shell.

## iOS limitations
A GitHub Pages PWA cannot control iOS globally, move a system cursor, tap arbitrary areas in other apps, or read their screens. It can interact with its own UI and invoke explicitly configured iOS Shortcuts and supported URL schemes. iOS may show confirmation or permission prompts.

## Local model
The app automatically initializes LFM2.5-350M-q4f16_1-MLC on app launch through WebLLM from esm.run. The first download requires internet and may take several minutes; WebLLM/browser caching can allow later launches to reuse model files. WebGPU and sufficient device memory are required; iOS Safari support varies. If WebGPU is unavailable or loading fails, local data features still work and the manual load button can be retried. The model is not bundled into the service-worker app shell because its weights are large.

## Shortcuts
Create your own shortcuts in Apple's Shortcuts app with these names, or change them in JARVIS settings:
- JARVIS - Website öffnen
- JARVIS - Notiz speichern
- JARVIS - Erinnerung erstellen

Configure each shortcut to accept text input and perform only the action you want. JARVIS asks before handing the input to iOS. The shortcuts are not installed automatically.

## Privacy
Workspace data is stored in this browser's localStorage. It is not automatically synced or backed up. Clearing website data or changing browser profiles may remove it. Do not store passwords or sensitive secrets in the app.


## Erweiterte Sprachaktionen
Mit geladenem lokalen Modell kann JARVIS natürliche Aufträge als Aktionen erkennen: Aufgaben, Notizen, Gedächtnis, Projekte, Routinen und Termine erstellen; Aufgaben abhaken; Listen anzeigen; zwischen eigenen App-Bereichen navigieren; und iPhone-Aktionen an einen von dir eingerichteten Kurzbefehl übergeben. Vor jeder Änderung fragt JARVIS nach Bestätigung.

Der universelle Kurzbefehl heißt standardmäßig `JARVIS - Aktion ausführen`. JARVIS übergibt einen JSON-Text wie `{"action":"start_timer","input":"10 Minuten"}`. Erstelle in Apples Kurzbefehle-App einen Kurzbefehl, der Texteingabe annimmt, diese in ein Wörterbuch umwandelt, die Werte `action` und `input` ausliest und mit Wenn-Zweigen nur die gewünschten Aktionen ausführt. Beispiele: Timer starten, Fokus setzen, Nachricht senden (Empfänger und Text vorher prüfen), Erinnerung erstellen, Notiz erstellen oder eine fest ausgewählte App öffnen. Nachrichten und andere folgenreiche Aktionen sollten zusätzlich in Kurzbefehle bestätigt werden.

Beispielbefehle:
- „Erstelle einen Termin für Mathe am 2026-12-20 um 15:00 Uhr.“
- „Markiere Mathe lernen als erledigt.“
- „Zeige meine Projekte.“
- „Starte einen Timer für 10 Minuten.“
- „Aktiviere Fokus Nicht stören.“
- „Öffne die Kamera-App.“

Der lokale Aktionsparser ist eine KI-Auswertung und kann sich irren. Prüfe deshalb immer die angezeigte Aktion. Eine PWA kann weiterhin weder den systemweiten iOS-Zeiger bewegen noch beliebige Bildschirmstellen antippen oder andere Apps auslesen.


Offline-Befehle sind ebenfalls für einfache Aktionen vorhanden: Projekte und Routinen anlegen, Aufgaben abhaken, Listen ansehen sowie Timer/Fokus/App-Aktionen an den universellen Kurzbefehl übergeben. Für einen Offline-Termin kann das Format `Erstelle Termin: Mathe | 2026-12-20 | 15:00` verwendet werden. Mit geladenem Modell kann die natürlichsprachliche Erkennung weitere Formulierungen verstehen.


## Live-Sprachmodus
Im Assistenten kann der Nutzer den Live-Gesprächsmodus manuell starten. JARVIS hört dann eine Äußerung, sendet sie automatisch an die lokale Aktionslogik bzw. das geladene lokale Modell, liest die Antwort über die deutsche Systemstimme vor und startet danach die nächste Spracheingabe. Der Modus muss durch Tippen gestartet werden, da iOS Mikrofonzugriff nicht automatisch beim App-Öffnen erlaubt. Die Verfügbarkeit von SpeechRecognition und kontinuierlicher Spracheingabe hängt vom Browser ab; bei fehlender Unterstützung bleibt die manuelle Mikrofonfunktion verfügbar. Der Nutzer kann den Modus jederzeit beenden.


## iPhone-Agentenbrücke (Ausbaustufe 1)
JARVIS kann iOS-Kurzbefehle über Apples dokumentiertes URL-Schema mit Texteingabe starten. In den Einstellungen lässt sich die automatische Übergabe für begrenzte Routineaktionen aktivieren: unterstützte App öffnen, Website öffnen, Timer und Fokus. Diese Option ist standardmäßig ausgeschaltet. Erinnerungen und andere Aktionen mit Außenwirkung benötigen weiterhin eine Bestätigung. Der Aktionsverlauf zeigt, welche Aufträge an iOS übergeben wurden; JARVIS kann den tatsächlichen Abschluss nicht zuverlässig aus der PWA heraus verifizieren.

Der universelle Kurzbefehl `JARVIS - Aktion ausführen` muss manuell erstellt werden und die JSON-Eingabe `action` und `input` auswerten. Unterstützte Aktionsnamen: `open_app`, `open_url`, `start_timer`, `set_focus`, `create_reminder`. In Kurzbefehle dürfen nur die Aktionen eingerichtet werden, die du bewusst freigibst. Die PWA kann andere Apps nicht systemweit fernsteuern.
