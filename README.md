# strat

Draws stratigraphic columns in plain HTML/CSS from JSON-style layer data,
using the USGS/FGDC lithologic patterns as SVG backgrounds. No build step and
no dependencies. The color scheme still needs work.

## Demo pages

* <https://cngodles.github.io/strat/>: general demo
* <https://cngodles.github.io/strat/40n-36-30--79W-33-38-strat.html>: a measured section from one locality

To run locally, open either HTML file in a browser.

## Usage

```html
<link rel="stylesheet" href="css/strat.css">
<section id="column" class="strat-column"></section>

<script src="js/strat.js"></script>
<script>
  Strat.renderStratColumn(document.getElementById("column"), {
    seq: [
      { name: "Sandstone", height: 240, type: "607", color: "yellow" },
      { name: "Shale",     height: 24,  type: "620", color: "gray" },
      { name: "Coal",      height: 8,   type: "658", color: "black" }
    ]
  });
</script>
```

Layers render top to bottom in array order. Fields:

| Field    | Meaning | If invalid |
|----------|---------|------------|
| `type`   | Pattern code, i.e. a file `svg/<type>.svg` (letters, digits and `-` only) | layer is skipped with a console warning |
| `height` | Thickness in pixels (number or numeric string) | 20px |
| `color`  | CSS color name or `#hex`, shown behind the pattern | `lightgray` |
| `name`   | Optional label, shown as a tooltip | — |

## Patterns

Source: [FGDC Digital Cartographic Standard for Geologic Map Symbolization, section 37](https://ngmdb.usgs.gov/fgdc_gds/geolsymstd/fgdc-geolsym-sec37.pdf).

`svg/manifest.json` lists every pattern code and its suffix variants. It
holds two families:

* **`100`–`500` series** ship as CMYK print separations (`-C`, `-M`, `-K`,
  plus `-DO`/`-B`/`-R` overlays). Don't reference these from `seq[].type`.
* **`600`–`700` series** have no suffix and are the plain, web-ready
  patterns. `type` should point at one of these (e.g. `607`, `619`, `620`,
  `627`, `658`).

After adding or removing SVGs, regenerate the manifest (Node 18+):

```sh
node scripts/build-manifest.mjs          # rewrite svg/manifest.json
node scripts/build-manifest.mjs --check  # fail if it's out of date
```

## Layout

```
index.html                         general demo
40n-36-30--79W-33-38-strat.html    locality demo
js/strat.js                        renderer (exposes window.Strat)
css/strat.css                      shared styles
svg/                               pattern SVGs + manifest.json
scripts/build-manifest.mjs         manifest generator
```
