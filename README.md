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
The app imports WebLLM from esm.run and loads LFM2.5-350M-q4f16_1-MLC only after the user taps the load button. First download requires internet. WebGPU and sufficient device memory are required; iOS Safari support varies. Local data features work even if the model cannot load.

## Shortcuts
Create your own shortcuts in Apple's Shortcuts app with these names, or change them in JARVIS settings:
- JARVIS - Website öffnen
- JARVIS - Notiz speichern
- JARVIS - Erinnerung erstellen

Configure each shortcut to accept text input and perform only the action you want. JARVIS asks before handing the input to iOS. The shortcuts are not installed automatically.

## Privacy
Workspace data is stored in this browser's localStorage. It is not automatically synced or backed up. Clearing website data or changing browser profiles may remove it. Do not store passwords or sensitive secrets in the app.
