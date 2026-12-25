# Relay UX

[Try all thirteen examples](https://shadman-a.github.io/relay-ux/) · [Read the docs](https://shadman-a.github.io/relay-ux/docs/) · [Browse the UI kit](https://shadman-a.github.io/relay-ux/ui-kit/)

Relay explores how a decision can travel between screens without losing its context. Start in [Sales](https://shadman-a.github.io/relay-ux/#sales), pick a week, then choose **Draft from selection → Insert with source → Preview slides**. The exact figure you picked becomes a cited finding and a slide.

| Example | What to try |
| --- | --- |
| [Journey](https://shadman-a.github.io/relay-ux/#journey) | Add a coffee stop and watch the time before boarding change. |
| [Messages](https://shadman-a.github.io/relay-ux/#messages) | Price and approve an annual offer in the thread. Undo the reply. |
| [Review](https://shadman-a.github.io/relay-ux/#review) | Reconcile the seat count on an order with the CRM. |
| [Sales](https://shadman-a.github.io/relay-ux/#sales) | Switch between weeks and fiscal periods, then select a finding. |
| [Brief](https://shadman-a.github.io/relay-ux/#brief) | Edit a paragraph, insert a cited finding, and follow it back to the chart. |
| [Present](https://shadman-a.github.io/relay-ux/#present) | Compare your presenter notes with the audience view. |

Choose **More** for seven additional examples. **Back** returns to the previous screen in the first set. The [film index](https://shadman-a.github.io/relay-ux/docs/#film) connects nineteen moments from the film to design decisions.

| Example | What to try |
| --- | --- |
| [Globe](https://shadman-a.github.io/relay-ux/#globe) | Keep one place selected across three views. |
| [Arrival](https://shadman-a.github.io/relay-ux/#arrival) | Preview what the hotel will see. |
| [Reply](https://shadman-a.github.io/relay-ux/#reply) | Put a promise on the calendar. |
| [Focus](https://shadman-a.github.io/relay-ux/#focus) | Fit the queue to the available minutes. |
| [Desk](https://shadman-a.github.io/relay-ux/#desk) | Resume at the same page. |
| [Sources](https://shadman-a.github.io/relay-ux/#sources) | Attach evidence to a phrase. |
| [Kitchen](https://shadman-a.github.io/relay-ux/#kitchen) | Make a shortage actionable. |

All records are fictional. The demo runs entirely in the browser. It simulates replies, CRM updates and presentations. Reloading clears your edits. Screen links include only the name of the view.

## Downloads

- [UI kit ZIP](https://shadman-a.github.io/relay-ux/downloads/relay-ui-kit.zip) includes a globe and world map, a time filter, an approval component, CSS and JSON tokens, local fonts, 40 SVG icons, and a reference page.
- [18-page UX guide](https://shadman-a.github.io/relay-ux/docs/Relay-UX.pdf) shows the desktop and phone layouts.
- [Offline demo ZIP](https://shadman-a.github.io/relay-ux/downloads/relay-offline.zip) puts all thirteen interactive examples and their fonts into [one HTML file](https://shadman-a.github.io/relay-ux/downloads/Relay-UX.html). Unzip it and open `Relay-UX.html` in a browser.

## Run locally

```sh
git clone https://github.com/shadman-a/relay-ux.git
cd relay-ux
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The browser loads static HTML, CSS and JavaScript directly.

## Use the kit

Copy [ui-kit](ui-kit/) next to your HTML page. Load the stylesheet and add the `relay` class to the containing element.

```html
<link rel="stylesheet" href="./ui-kit/relay.css">
<section class="relay">
  <div class="actions">
    <button type="button" class="primary">Approve 10%</button>
    <span class="tag ok">48 seats verified</span>
  </div>
</section>
```

For a complete example, open [starter.html](https://shadman-a.github.io/relay-ux/ui-kit/starter.html). See the [kit notes](ui-kit/README.md) for the control states and file layout.

## Edit and publish

| File | Purpose |
| --- | --- |
| [main.js](main.js) | Original six views, shared state, URL fragments and keyboard controls |
| [atlas.js](atlas.js) | Selection, team filters and comparisons for 60 sample sites |
| [scenes.js](scenes.js) and [scenes.css](scenes.css) | Additional interactions, illustrations and layouts |
| [ui-kit/globe.js](ui-kit/globe.js) and [ui-kit/time-budget.js](ui-kit/time-budget.js) | Reusable map and time controls |
| [layout.css](layout.css) and [style.css](style.css) | Navigation, responsive screens and transitions |
| [ui-kit/relay.css](ui-kit/relay.css) | Components shared by the demo and kit |
| [docs/index.html](docs/index.html) | Walkthrough, keyboard instructions and design notes |
| [tools/package.py](tools/package.py) | Rebuilds the kit ZIP and offline demo with Python 3 |

Run `python3 tools/package.py` after editing the demo or kit and commit the updated downloads with your changes. GitHub Pages serves the root of `main`. All project links work under `/relay-ux/`.

## Geographic data

The map uses public-domain [Natural Earth](https://www.naturalearthdata.com/) land at 1:110m via [world-atlas](https://github.com/topojson/world-atlas). D3 Geo projects the same locations onto the globe and flat map. Software licenses are bundled in [world.js](ui-kit/world.js). The file is checked in for offline use. To regenerate it, run these commands from the repository root.

```sh
npm install --no-save --no-package-lock d3-geo@3.1.1 d3-array@3.2.5 internmap@2.0.3 world-atlas@2.0.2 topojson-client@3.1.0 esbuild@0.25.5
node tools/world.mjs
python3 tools/package.py
```

## Credits

The interaction studies draw on [Microsoft’s Productivity Future Vision (2011)](https://www.youtube.com/watch?v=HbvyjMhFpQM). Relay is an independent project. The examples use original interface drawings and link to the relevant moments in the film. Open Sans is bundled under its [Apache 2.0 license](ui-kit/fonts/LICENSE.txt).
