# Relay UX

[Try the six examples](https://shadman-a.github.io/relay-ux/) · [Read the docs](https://shadman-a.github.io/relay-ux/docs/) · [Browse the UI kit](https://shadman-a.github.io/relay-ux/ui-kit/)

Relay explores how a decision can travel between screens without losing its context. Start in [Sales](https://shadman-a.github.io/relay-ux/#sales), pick a week, then choose **Draft from selection → Insert with source → Preview slides**. The exact figure you picked becomes a cited finding and a slide.

| Example | What to try |
| --- | --- |
| [Journey](https://shadman-a.github.io/relay-ux/#journey) | Add a coffee stop and watch the time before boarding change. |
| [Messages](https://shadman-a.github.io/relay-ux/#messages) | Price and approve an annual offer in the thread. Undo the reply. |
| [Review](https://shadman-a.github.io/relay-ux/#review) | Reconcile the seat count on an order with the CRM. |
| [Sales](https://shadman-a.github.io/relay-ux/#sales) | Switch between weeks and fiscal periods, then select a finding. |
| [Brief](https://shadman-a.github.io/relay-ux/#brief) | Edit a paragraph, insert a cited finding, and follow it back to the chart. |
| [Present](https://shadman-a.github.io/relay-ux/#present) | Compare your presenter notes with the audience view. |

All records are fictional. The demo runs entirely in the browser. It simulates replies, CRM updates and presentations. Reloading clears your edits. Screen links include only the name of the view.

Use the sun or moon in the header to switch themes without losing your work. Relay follows your device setting until you pick a theme. It remembers that choice across the demo, docs and UI kit when browser storage is available.

## Downloads

- [UI kit ZIP](https://shadman-a.github.io/relay-ux/downloads/relay-ui-kit.zip) includes a working approval component, CSS and JSON tokens, local fonts, 40 SVG icons, and a reference page.
- [Ten-page UX guide](https://shadman-a.github.io/relay-ux/docs/Relay-UX.pdf) shows desktop and phone layouts, with two night views for comparison.
- [Offline demo ZIP](https://shadman-a.github.io/relay-ux/downloads/relay-offline.zip) puts all six interactive examples and their fonts into [one HTML file](https://shadman-a.github.io/relay-ux/downloads/Relay-UX.html). Unzip it and open `Relay-UX.html` in a browser.

## Run locally

```sh
git clone https://github.com/shadman-a/relay-ux.git
cd relay-ux
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The browser loads static HTML, CSS and JavaScript directly.

## Use the kit

Try the [glass preview](https://shadman-a.github.io/relay-ux/ui-kit/#glass) to adjust the tint, opacity and blur over the airport map. Copy the generated markup into your project. The kit includes solid fallbacks for increased contrast and reduced transparency.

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
| [main.js](main.js) | Six views, shared state, URL fragments and keyboard controls |
| [layout.css](layout.css) and [style.css](style.css) | Navigation, responsive screens and transitions |
| [ui-kit/relay.css](ui-kit/relay.css) | Components shared by the demo and kit |
| [docs/index.html](docs/index.html) | Walkthrough, keyboard instructions and design notes |
| [tools/package.py](tools/package.py) | Rebuilds the kit ZIP and offline demo with Python 3 |

Run `python3 tools/package.py` after editing the demo or kit and commit the updated downloads with your changes. GitHub Pages serves the root of `main`. All project links work under `/relay-ux/`.

## Credits

The interaction studies draw on [Microsoft’s Productivity Future Vision (2011)](https://www.youtube.com/watch?v=HbvyjMhFpQM). Relay is an independent project. The examples use original interface drawings and link to the relevant moments in the film. Open Sans is bundled under its [Apache 2.0 license](ui-kit/fonts/LICENSE.txt).
