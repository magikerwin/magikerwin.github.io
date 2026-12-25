# Kuan-Ying Huang (Kerwin) — Personal Website

Zero-build, static **GitHub Pages** portfolio live at **https://magikerwin.github.io/**:

- **Interactive 3D Exhibition Ring → Vertical 3D DNA Double Helix**: scrolling unwinds all 20 works into a vertical 3D double helix connected via a single continuous SVG spine straight into **01 · Journey (`Career × Foundations`)**.
- **Searchable 4-Column Poster Gallery (`02 · Works`)**: 1-to-1 with the 3D Ring and DNA spine micro-glyphs, with category filters (`Pixel Camera`, `Web3D & WASM`, `3D & Vision`, `Research`, `Experiments`) and instant search.
- **Credentials, Contact & Triathlon Race Log**: Tabbed Verified Credentials (`03 · Credentials`), Contact card (`04 · Contact`), and an unlockable Triathlon Race Log modal triggered via the top-left avatar stopwatch (`SWIM → BIKE → RUN`).
- **Zero dependencies / zero build step**: pure HTML, CSS, and native ES Modules with WCAG AA (`>= 4.5:1`) contrast and full `prefers-reduced-motion` support.

---

## File Structure

```text
magikerwin.github.io/
├── index.html          # Page layout, semantic sections & Race Log modal
├── DESIGN_SYSTEM.md    # Design tokens, UX rules, 60 FPS checklist & QA guide
├── css/
│   ├── tokens.css      # Color and typography tokens
│   └── styles.css      # Layout, 3D Ring/DNA stage, gallery, modal, responsive rules
├── data/
│   └── site-data.js    # Single source of truth (profile, journey, works, certs, race log)
├── js/
│   ├── main.js         # Entry point & scroll reveal observer
│   ├── ring3d.js       # 3D Ring -> Vertical 3D DNA -> Unified Career Spine engine
│   ├── tile-art.js     # Vector poster presets, 24×24 DNA micro-glyphs & procedural fallback
│   └── ui.js           # Dynamic section renderers, filters, avatar stopwatch & Race Log
└── images/
    └── head_shot.png   # Portrait image
```

---

## Adding Content (`data/site-data.js`)

### Adding a New Work (Zero Design Needed)

Open [`data/site-data.js`](./data/site-data.js) and add one object to `SITE_DATA.projects`. It automatically updates the **3D Ring**, **Vertical 3D DNA**, **DNA spine micro-glyphs**, **Journey counts**, and **Poster Gallery** (supports any even or odd count):

```js
{
  category: "Experiments",
  kind: "GitHub",
  stack: "Rust · AI",
  title: "My New Project",
  url: "https://github.com/magikerwin/my-new-project",
}
```

#### How poster icons are generated
- **Zero config:** Omit `preset` and `theme`—`js/tile-art.js` matches topic keywords (`dna`, `splat`, `face`, `vehicle`, `pedestrian`, `map`, `video`, `robot`, `draw`, `ml`, etc.) or generates a deterministic geometric poster and color theme from the title.
- **Explicit preset + theme:** Pass `preset` (`nightsight`, `zoom`, `guided`, `palm`, `dna`, `splats`, `curve`, `matrix`, `camera`, `map`, `helmet`, `face`, `pedestrian`, `vehicle`, `robot`, `graph`, `nodes`, `blocks`, `trio`, `bars`, `type`) and `theme` (`space`, `crimson`, `cream`, `forest`, `orange`, `cobalt`, `obsidian`, `gold`, `paper`, `blush`, `slate`, `sand`, `indigo`, `stone`, `teal`).
- **Real image / screenshot:** Pass `image: "./images/my_demo.png"` to frame a photo with a matching footer label.
- **Custom SVG:** Pass `art: "<svg ...>...</svg>"` for a bespoke one-off vector.

### Adding a Triathlon Race

Append one object to `SITE_DATA.triathlonLog` in [`data/site-data.js`](./data/site-data.js) (see [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) for the schema). Total count, distance filter tabs, and PB cards update automatically.

---

## Local Preview & GitHub Pages Deployment

Because the site uses native ES Modules (`<script type="module">`), preview locally with any static HTTP server:

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

Changes merged into the `master` branch deploy automatically to **`https://magikerwin.github.io/`** via GitHub Pages.
