# rui. — Personal Portfolio & SOVR Hub

Static personal portfolio for **Iván (Rui / `@ruuiii-tk`)**, hosted at [ruuiii-tk.github.io](https://ruuiii-tk.github.io/).

## Structure

```text
├── index.html             # Main portfolio (bio, focus areas, SOVR spotlight, devlog, links)
├── sovr/
│   ├── index.html         # Dedicated SOVR page (vision vs. reality, device matrix, beta testers)
│   └── wiki/
│       └── index.html     # Audited Hardware Wiki (Galaxy A50, S10/S10+, Tab A8)
└── assets/
    ├── styles.css         # Monochrome high-contrast stylesheet (auto light/dark + manual toggle)
    ├── devlog-data.js     # Bilingual devlog entries (ES / EN)
    ├── wiki-data.js       # Audited hardware component database (ES / EN)
    ├── app.js             # OS theme/language detection, i18n, seamless transitions & wiki UI
    └── devices/           # Official Samsung press renders (a50.png, s10.png, tab-a8.png)
```

## Features

- **Automatic Theme & Language Detection:** Reads browser/OS preferences (`prefers-color-scheme` and `navigator.language`) on load and persists manual overrides in `localStorage`.
- **Zero Build Step:** Pure HTML, CSS, and vanilla JavaScript ready for direct deployment on GitHub Pages.
- **Hardware Wiki:** Full IC/sensor/display/PMIC/audio audit verified against Samsung kernel Device Trees, with category filtering, instant search, and device press photo slots.

## Local Preview

```bash
python3 -m http.server 8765
```
