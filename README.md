# JARVIS – Personal Agent

A mobile-first iPhone web app/PWA for local planning and user-approved iOS Shortcuts actions.

## Current build

- Local task list, routines, notes, memory categories and WebUntis text notes.
- German chat interface with simple local commands.
- iOS Shortcuts URL-scheme bridge. JARVIS can pass text to shortcuts you create.
- Optional speech input/output when supported by the browser.
- Offline app shell through the service worker.

## iPhone setup

1. Open the published JARVIS website in Safari.
2. Use Share → Add to Home Screen.
3. Open the iPhone app **Shortcuts** and create the shortcuts listed below. Names must match the names configured in JARVIS → iPhone-Aktionen.
4. The first run may ask iOS for permission. Review the action before allowing it.

### Shortcuts to create

- **JARVIS - Website öffnen**: accept text input, then use the input as a URL in the **Open URLs** action.
- **JARVIS - Notiz speichern**: accept text input, then create a note using that text.
- **JARVIS - Erinnerung erstellen**: accept text input, then create a reminder using that text.

JARVIS passes the text with Apple's documented Shortcuts URL scheme:
`shortcuts://run-shortcut?name=...&input=text&text=...`

The shortcuts are not silently installed or executed by the website. You create them and approve actions on your iPhone.

## Important limitations

- A web app cannot move a system-wide mouse pointer, tap arbitrary parts of the iPhone screen, or control unrelated apps freely.
- Shortcuts can perform only actions exposed by iOS and the apps installed on the device. Some actions require confirmation or permission.
- The current chat is a local command handler, **not a connected general-purpose AI model**. It does not have ChatGPT's internal knowledge or access to a ChatGPT conversation.
- Do not put an AI API key in this repository or in browser JavaScript. A real AI connection needs a protected server-side endpoint, authentication, rate limits and clear permission boundaries. No API key is included in this project.
- Local data is stored in this browser on this device. It is not automatically synced or backed up.

## Development

Static HTML/CSS/JavaScript PWA. No build step or external runtime dependency is required.
