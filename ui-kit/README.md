# Relay UI kit

Open `index.html` to browse the kit. Open `starter.html` for a small, working offer approval example. Both files work locally. The ZIP includes a local component catalog. Links to the PDF and the full examples open GitHub.

## Integrate

Copy the `ui-kit` folder beside your own HTML file and keep the relative paths intact. Use `relay.css` for the full kit or `tokens.css` for variables alone. The stylesheet defines global custom properties on `:root` and scopes component rules to descendants of `.relay`. Load your overrides after the kit.

```html
<link rel="stylesheet" href="./ui-kit/relay.css">
<div class="relay">
  <div class="vstack">
    <label for="reply" class="kicker">Reply to Ana</label>
    <textarea id="reply" rows="3"></textarea>
    <div class="actions">
      <button class="primary" type="button">Reply in thread</button>
      <button class="secondary" type="button">Cancel</button>
    </div>
  </div>
</div>
```

## Component map

| Selector | Use |
| --- | --- |
| `.primary`, `.secondary`, `.textbtn`, `.altbtn` | Main action, alternate action, quiet action and tinted action |
| `.choice`, `.switch` | Related options. Use a labeled group and set `aria-pressed` on each button. |
| `.req`, `.reqL`, `.reqR` | Place a decision beside its outcome. On small screens they stack. |
| `.resolved` | Confirmation and an undo action |
| `.tag`, `.tag.ok`, `.tag.orange`, `.tag.gray` | Default, success, attention and pending labels |
| `.meta`, `.kicker`, `.num`, `.sm` | Labels, section titles, tabular numerals and supporting text |
| `.row`, `.vstack`, `.split`, `.actions` | Horizontal, vertical, separated and wrapping layouts |
| `.ic`, `.sr` | Inline icon sizes and visually hidden text |

## Behavior

For a working example, copy the whole `[data-approval]` section from `starter.html`. Load `starter.js` at the end of the body. Set `seats` and `monthlyRate` in that script. The initial discount is the button with `aria-pressed="true"`. The example calculates its total locally and returns focus to the relevant action after approval or undo.

Use a visible label with each state. Pair an icon-only action with an accessible name. Keep the `aria-live` result near its inputs. Reduced motion preferences disable transitions inside the kit.

## Assets

- `tokens.css` and `tokens.json` use matching property names. For the CSS form, prefix the key with `--`, as in `var(--ocean)`.
- `icons/` contains 40 individual SVGs. Inline an SVG to inherit the parent text color. Use `aria-hidden="true"` for a decorative icon.
- `fonts/` contains the Inter variable font and Open Sans Light, Regular and Semibold in WOFF2. Keep `fonts/Inter-LICENSE.txt` and `fonts/LICENSE.txt` with the fonts.
- `reference.css` and `reference.js` are for the catalog. The starter only needs `relay.css`, its imports, the fonts and `starter.js`.

## Globe and map

Open `index.html#globe` for a working example and a copyable snippet. Load `globe.css` and then the scripts `world.js` and `globe.js`. The offline map includes Natural Earth land via world-atlas and the projection functions from D3 Geo. Retain the license notices in `world.js`.

Give `<relay-globe>` a height. Call `configure({points, selected, center, flat})` on the element. Each point has a unique `id`, a `name`, `coords` in [longitude, latitude] order, a positive `value` and an optional boolean `planned` flag. The demo uses estimates between 90 and 940. Scale your input to this range for comparable marker sizes.

- Set `selected` to a point ID and `center` to a coordinate pair. Set `flat` to true for a world map.
- Listen for `site-select`. Its `detail` contains the point ID. Update selection in your host app, then call `configure` again.
- Listen for `globe-turn` to retain the center after dragging. Provide a labeled site selector for keyboard access. Arrow keys rotate a focused globe.

## Time filter

Load `time-budget.js`, then use `new RelayBudget(tasks, minutes)`. Each task needs a unique `id` and a positive whole number of `minutes`. Use `available` for a filtered list and `remaining` to show the current budget.

`complete(id)` returns false when the task was already completed or no longer fits. `undo()` restores the last completion and `reset(minutes)` starts a fresh queue. No timers or remote calls are involved. See `patterns.js` for both catalog examples.

## Departure dial

Load `dial.js` and `relay.css`. The dial is driven by the current queue. Use `RelayDial(remaining, total, "Next train")` to get its HTML. Redraw after completing or undoing a task. The arc encodes remaining time as a fraction of the original wait. The number and unit convey the same state without color.
