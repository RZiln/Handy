# Handy demo prototype

Clickable prototype of the customer flow in `Handy-Prototype-Plan.md`: choose work → describe → measurements and review → compare demo offers → book → receipt.

- **Run:** double-click `index.html`. No install or build; works offline (falls back to the system font without internet).
- **Stack:** plain HTML, CSS and JavaScript. `data.js` holds all fixtures (categories, contractors, prices, demo-week slots); `app.js` is the UI.
- **Check prices:** `node test.js`
- **Sample photos:** `images/sample-*.svg` are illustrations. Swap in real photos by replacing the paths in `SAMPLES` at the top of `app.js`.
- **Reset a stuck demo:** press "Start another request" on the receipt (the receipt is kept in the browser's localStorage).
