# gemini_ui
Gemini UI Chrome Extension

## Local Assets (Not Included in Repo)

PNG assets (`*.png`) are ignored via `.gitignore` to avoid copyright and licensing issues. You need to supply your own local images before loading the extension.

### 1. Add Your Own PNGs
Create an `assets/` folder next to `manifest.json` and add your images:

- `assets/bg.png` — Background scene image (landscape works best).
- `assets/base_body.png` — Character sprite with transparent background (PNG with alpha channel recommended).

If you use different filenames or add extra expression/blink sprites later, update the paths in `content.js` (`BG_ASSET_PATH`, `CHARA_ASSET_PATH`, or your expression map) and make sure `manifest.json` exposes them under `web_accessible_resources`.

### 2. Load the Extension in Chrome
1. Open `chrome://extensions`.
2. Toggle **Developer mode** on (top-right).
3. Click **Load unpacked** and select the `gemini_ui` folder (the folder containing `manifest.json`).
4. Open or refresh `https://gemini.google.com/`.
5. If you edit `manifest.json`, `content.js`, `galgame-skin.css`, or swap PNGs in `assets/`, click the **Reload** icon on the extension card in `chrome://extensions`, then refresh Gemini.

## Preview

You can find resources from .apk files in steam games. You may need some tools to extract them. Reach me via LinkedIn if you have problems.

![Gemini UI Demo](docs/demo8.png)
