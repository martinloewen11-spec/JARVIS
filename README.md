# JARVIS – Personal Agent

A mobile-first, local-first personal assistant PWA for iPhone.

## Current capabilities

- Local task list, routines, notes, memory categories and WebUntis text notes.
- German command chat for creating and listing local tasks, notes and routines.
- Optional on-device language model through [WebLLM](https://github.com/mlc-ai/web-llm). No API key, account or paid inference service is required.
- The model is loaded only after the user taps **Lokales KI-Modell laden**. Current default: `LFM2.5-350M-q4f16_1-MLC`. It needs WebGPU, a first-time network download and substantial device memory. Some iPhones/browsers may not support it.
- Reusable Agent Skills in the open `SKILL.md` format. Relevant skill instructions are fetched on demand and supplied to the local model.
- User-confirmed iOS Shortcuts URL-scheme bridge for supported actions.
- Speech input/output when the browser supports it.
- Service-worker cache for the app shell, agent engine and skill files.

## iPhone setup

1. Open the published JARVIS website in Safari.
2. Use Share → Add to Home Screen.
3. In JARVIS, tap **Lokales KI-Modell laden** if you want to try on-device AI. The initial download may be several hundred MB and should be done on Wi-Fi.
4. Open **iPhone-Aktionen** and create the Shortcuts listed below. Names must match the configured names.

### Shortcuts to create

- **JARVIS - Website öffnen**: accept text input, then use the input as a URL in **Open URLs**.
- **JARVIS - Notiz speichern**: accept text input, then create a note using that text.
- **JARVIS - Erinnerung erstellen**: accept text input, then create a reminder using that text.

JARVIS passes text using Apple's documented URL scheme:
`shortcuts://run-shortcut?name=...&input=text&text=...`

Shortcuts are not silently installed or executed by the website. You create them and approve actions on your iPhone.

## Agent Skills

- `skills/index.json` contains skill metadata and keywords.
- Skill instructions live in folders with a `SKILL.md` file.
- The agent loads the most relevant skill on demand.
- Current skills: task management, notes and memory, iOS Shortcuts, WebUntis/school notes, and daily planning.

## Important limitations

- A web app cannot move a system-wide mouse pointer, tap arbitrary parts of the iPhone screen, or freely control unrelated apps.
- iOS Shortcuts can only perform actions exposed by iOS and installed apps. Some actions require confirmation or permission.
- The local model is small and may make mistakes. It is not ChatGPT and does not inherit ChatGPT's private knowledge, account, or conversation history.
- No paid AI API or cloud model is connected. The optional model runs locally after download.
- Do not put an API key in this repository or browser JavaScript.
- Local personal data is stored in this browser on this device. It is not automatically synced or backed up.

## Open-source components

- WebLLM by MLC AI: Apache-2.0. Loaded from the project's published ESM CDN; model weights are downloaded on demand.
- Agent Skills format: open standard; this repository's JARVIS-specific skill instructions are original project content.
- iOS Shortcuts URL scheme: documented by Apple.

## Development

Static HTML/CSS/JavaScript PWA. No build step is required.
