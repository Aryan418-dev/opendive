# OpenDive

**OpenDive lets you control your desktop by voice or text.**

Tell your computer what to do by speaking or typing, and watch it work across your apps in real time. Open source, runs on macOS, Windows and Linux.

## What is inside

- **The desktop app (repo root).** An Electron app built for low-friction control: a command bar that gets out of the way while it works, voice listening, clicks, typing and scrolling across your apps, on-screen labels, instant offline commands that need no model, mouse takeover, Esc twice to stop, and your choice of brain: Gemini Live (default), OpenAI Realtime, ChatGPT through Codex, OpenRouter, Vercel AI Gateway, or a local Ollama model.
- **`opendive/`, the agent brain.** A streaming Python core: a planner that writes one command per line and runs each as it lands, a fast decision model for quick judgments (is this speech for me, is the step done, is this action risky), a rule-based safety gate, six timing clocks for every action, an MCP server so other agents can drive it, a versioned protocol, and a Swift menu-bar app for macOS with Rust clients for Windows and Linux.

## Quick start (desktop app)

Needs Node.js 22.13+ and npm.

```sh
git clone https://github.com/Aryan418-dev/opendive.git
cd opendive
npm ci
npm start
```

In setup, pick a connection (a Google AI Studio key for Gemini Live is the fastest start), allow the permissions it asks for, then press Ctrl+Space and talk or type. Move your mouse or press Esc twice to take control back or stop everything.

## Quick start (opendive brain, macOS)

macOS 14 or later, Xcode Command Line Tools, Python 3.11+.

```sh
cd opendive
make app
open app/build/OpenDive.app
```

## Where this is going

The two engines become one. Port order from opendive into the desktop app: dry-run mode, the fast decision-model split, the deeper safety gate, the full command grammar, the six timing clocks, and the MCP server.

## License

MIT. Built on the MIT-licensed [OpenDive](https://github.com/Aryan418-dev/opendive) and [OpenDive](https://github.com/Aryan418-dev/opendive) engines.
