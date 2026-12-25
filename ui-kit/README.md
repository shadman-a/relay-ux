# Relay UI kit

Open `index.html` to browse the kit. Open `starter.html` for a small, working offer approval example. Both files work locally. Links to the full project and guide use the hosted site in the ZIP edition.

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
- `fonts/` contains Open Sans Light, Regular and Semibold in WOFF2. Keep `fonts/LICENSE.txt` with the fonts.
- `reference.css` and `reference.js` are for the catalog. The starter only needs `relay.css`, its imports, the fonts and `starter.js`.
