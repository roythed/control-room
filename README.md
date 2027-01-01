# Control Room

[עברית](README.he.md) · **English**

[![Tests](https://github.com/roythed/control-room/actions/workflows/tests.yml/badge.svg)](https://github.com/roythed/control-room/actions/workflows/tests.yml)

An offline, bilingual (Hebrew and English) learning app for entry-level **NOC**, **SOC** and **penetration testing** roles. It combines lessons, a knowledge base and hands-on practice, and everything runs on the device.

**[Open the app](https://roythed.github.io/control-room/)** · **[Download](https://roythed.github.io/control-room/#get)**

| Home | Lab | Knowledge base |
|---|---|---|
| ![Home screen](docs/screenshots/en/home.jpg) | ![Lab](docs/screenshots/en/lab.jpg) | ![Knowledge base](docs/screenshots/en/kb.jpg) |

## What is inside

- **38 chapters** in four tracks: shared basics, NOC, SOC and PT. Each ends with a quiz.
- **34 vulnerabilities** in one structure: what it is, types, how to test, how it looks in logs, how to fix it, and a step-by-step demo.
- **30 in-depth guides** to protocols, tools and systems.
- **600+ questions**, plus generated exercises with new numbers every time.
- **Simulated practice:** troubleshooting exercises, a command line, labs and shift scenarios. Nothing connects to real systems.

## Install

Every installer is on the **[download page](https://roythed.github.io/control-room/#get)** inside the app, with the installation steps under each button.

| System | What you get |
|---|---|
| Windows | ZIP with Control Room.exe |
| Mac (Apple or Intel processor) | ZIP with the app |
| Android | [Control-Room.apk](https://roythed.github.io/control-room/downloads/Control-Room.apk) |
| iPhone and iPad | Open [the app](https://roythed.github.io/control-room/) in Safari, then Share, Add to Home Screen |
| Browser | [Open the app](https://roythed.github.io/control-room/), or download [a local copy](https://roythed.github.io/control-room/downloads/Control-Room-Browser.zip) |

The Windows and Mac builds are not signed with a paid developer certificate, so the system shows a warning on first launch. After installation the app updates from its site. Fingerprint of the update file, version 41: `1605-EDAD-63E2-5EF1`. User guide: [English](site/en/manual.pdf), [Hebrew](site/manual.pdf).

## Security and privacy

- Progress stays on the device, encrypted with AES-256-GCM and a key derived from your password. There is no analytics or tracking.
- Updates are signed with ECDSA P-256. The app refuses a file whose signature does not match.
- Installed copies check the app's own site once a day for a new version. The check sends nothing about you and can be turned off.
- A strict Content Security Policy blocks network access except to the app's own site and servers you turned on yourself.

Details and how to report a problem: [SECURITY.md](SECURITY.md).

## Development

No framework and no build step for the app itself: HTML, CSS and JavaScript in `site/`.

```bash
git clone https://github.com/roythed/control-room.git
cd control-room
python3 -m http.server -d site 8000   # http://localhost:8000
```

Structure, translation, tests and packaging: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). Version history: [CHANGELOG.md](CHANGELOG.md).

## Responsible use

The offensive-security material is educational. It explains how attacks work, how to detect them and how to fix the cause. Test only systems you have written permission to test.

## Credits and license

Created by Roy Dgany. Built in conversation with Claude, Anthropic's AI assistant.

Copyright © Roy Dgany. All rights reserved; see [LICENSE](LICENSE). Third-party components: [NOTICE.md](NOTICE.md).
