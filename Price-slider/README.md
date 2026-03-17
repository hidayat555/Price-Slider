# Price Slider

A small responsive price-range slider with a modern, attractive UI.

Files added:

- `Index.html` — main page to open in a browser
- `style.css` — styles: glassy card, gradients, responsive layout
- `script.js` — slider logic for dual-range inputs and colored fill
- `flowchart.svg` — visual flowchart of the interaction

How it works

1. Page loads with default min/max values.
2. The user moves either slider thumb.
3. Values update live and the colored portion of the track shows the selected range.
4. The user can `Apply` to act on the selection (currently shows an alert) or `Reset` to defaults.

Country-specific ranges & currency

- Use the country selector at the top to change the currency symbol and increase the max range for that region.
- Each option configures a recommended maximum (for example, India and Japan have larger maximums to accommodate local pricing scales).
- When switching countries the slider bounds update and current values are clamped to the new max.

Flow (text):

- User opens page -> Adjust min/max -> UI updates -> Apply / Reset -> (Optional) Filter Results

Edge cases and notes

- The code prevents the min handle from crossing the max handle.
- Keyboard support uses native input range behavior (arrow keys for fine changes).
- Accessibility: consider adding ARIA labels, focus-visible styles, and larger touch targets for mobile.

How to run

- Open `Index.html` in a browser (double-click or use "Open with" in your editor).

Next steps (suggested)

- Hook the `Apply` button to filter a product list or make an API request.
- Replace the alert with a real result display.
- Add unit tests for utility functions and integration tests for UI behavior.

Notes on currency and ranges

- The country options are defined in `Index.html` with `data-currency` and `data-max` attributes — you can add or tweak entries to support more countries/variants.
- Formatting uses thousand separators. For production, consider using Intl.NumberFormat for locale-aware formatting.

