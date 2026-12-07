<div align="center">

<img src="assets/favicon.svg" width="72" alt="Crate logo">

# Crate · Dig through my little apps

**An app library you flip through like records in a crate.**

[**▶ Try the live demo**](https://danquintiliano.github.io/crate-app-launcher/) · [Screenshots](#screenshots) · [How AI built it](#how-ai-built-it)

![Shelf](https://img.shields.io/badge/shelf-Personal_tools-ff5a36?style=flat-square)
![Stack](https://img.shields.io/badge/stack-HTML_·_CSS_3D_·_vanilla_JS-3fd0c9?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-0-3ddc97?style=flat-square)
![Data](https://img.shields.io/badge/data-local_only-ffb547?style=flat-square)
![License](https://img.shields.io/badge/license-all_rights_reserved-lightgrey?style=flat-square)

<img src="media/demo.gif" width="720" alt="Crate demo">

</div>

> **Portfolio demo.** Everything you see is invented sample content. Your changes are saved only in this browser, and the page makes no network calls.

Every app is a record sleeve standing in a wooden crate. Flip through with arrows, a swipe or the scroll wheel, jump to a section with the divider cards, then pull a record out to spin it and read its liner notes.

## Why

App launchers are usually a grid of identical icons. A crate makes browsing feel like digging for something good, and gives every app its own cover.

## What it does

| | Feature | Details |
|---|---|---|
| 💿 | **Flip-through crate** | 3D sleeves fan back in the crate, the current one lifts up. Arrows, wheel, swipe, or press a letter to jump. |
| 🗂 | **Divider cards** | Tools, Home and Play tabs stick out of the crate and jump to that section. |
| 📝 | **Liner notes** | Pull a record out: the vinyl slides and spins, and the notes list what it is, when it was last pressed and its tags. |
| 🔎 | **Find a record** | Type a name or tag and the crate flips to it. Enter pulls it out. |
| ♿ | **Keyboard and screen readers** | The crate is one focusable control with a live caption, and the notes are a focus-trapped dialog. |

**Keyboard:** `←` `→` flip · `Enter` pull out · `Esc` put it back · letters jump

## Its own design

A record shop after hours: a neon sign that flickers now and then, a walnut crate, bold condensed type on each sleeve, typewriter liner notes. Loosely inspired by a launcher I built for my own tools, reimagined as something you browse by hand.

Every app in this portfolio gets its own layout, type and interaction for its purpose. None of them share a template.

## Screenshots

| Desktop | Phone |
|---|---|
| <img src="media/screenshots/desktop.png" alt="Crate on desktop" width="560"> | <img src="media/screenshots/mobile.png" alt="Crate on a phone" width="220"> |

## How AI built it

I designed and directed this project with an AI agent team:

1. **Brief.** I wrote the concept, the feel I wanted and the rules (own design, invented data, no network calls).
2. **Build.** A builder agent wrote the static HTML, CSS and vanilla JavaScript, with no frameworks and no dependencies.
3. **Self-check.** Automated browser runs at desktop, tablet and phone widths checked for console errors, layout overflow and outside requests.
4. **Real-user QA.** A separate tester agent used it like a first-time visitor and sent back fixes before publishing.
5. **Privacy pass.** A scan made sure no personal details ended up in the code, text or images.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## License

All rights reserved. See [LICENSE](LICENSE). Shared to show my work; please don't reuse the code or design without asking.
