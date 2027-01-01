# Control Room

[עברית](README.he.md) · **English**

[![Tests](https://github.com/roythed/control-room/actions/workflows/tests.yml/badge.svg)](https://github.com/roythed/control-room/actions/workflows/tests.yml)

An offline, bilingual (Hebrew and English) learning app for entry-level **NOC**, **SOC** and **penetration testing** roles. It combines lessons, a knowledge base and hands-on practice, and everything runs on the device.

**[Open the app](https://roythed.github.io/control-room/)** · **[Download](#install)**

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

| System | How |
|---|---|
| Android | [Control-Room.apk](https://roythed.github.io/control-room/downloads/Control-Room.apk) |
| iPhone and iPad | Open [the app](https://roythed.github.io/control-room/) in Safari, then Share, Add to Home Screen |
| Any computer, no install | [Open the app](https://roythed.github.io/control-room/), or [Control-Room-Browser.zip](https://roythed.github.io/control-room/downloads/Control-Room-Browser.zip) to keep a local copy |
| Windows and Mac apps | Built with `build_all.sh`, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) |

The [signed update file](https://roythed.github.io/control-room/downloads/update.json) is for installed copies. User guide: [English](site/en/manual.pdf), [Hebrew](site/manual.pdf).

## Security and privacy

- Progress stays on the device, encrypted with AES-256-GCM and a key derived from your password. There is no analytics or tracking.
- Updates are signed with ECDSA P-256. The app refuses a file whose signature does not match.
- A strict Content Security Policy blocks network access except to servers you turned on yourself.

Details and how to report a problem: [SECURITY.md](SECURITY.md).

## Development

No framework and no build step for the app itself: HTML, CSS and JavaScript in `site/`.

```bash
git clone https://github.com/roythed/control-room.git
cd control-room
python3 -m http.server -d site 8000   # http://localhost:8000
```

Structure, translation, tests and packaging: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). Version history (Hebrew): [CHANGELOG.md](CHANGELOG.md).

## Responsible use

The offensive-security material is educational. It explains how attacks work, how to detect them and how to fix the cause. Test only systems you have written permission to test.

## Credits and license

Created by Roy Dgany. Built in conversation with Claude, Anthropic's AI assistant.

Copyright © Roy Dgany. All rights reserved; see [LICENSE](LICENSE). Third-party components: [NOTICE.md](NOTICE.md).
