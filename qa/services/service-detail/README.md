# Vordec service detail — implementation package

1. Open `DESIGN.md` first: strict implementation and evidence boundaries.
2. Run `python -m http.server 8080` from this directory, then open http://localhost:8080/ to preview the four service templates. No npm dependencies, no CDN, no font downloads. The preview uses provisional system fonts and palette, not the unseen Rules folder.
3. Run the reference capture locally with internet: `pip install playwright`, `playwright install chromium`, then `python tools/capture-reference.py .`. Compare actual screenshots and computed properties before claiming parity. Do not deploy screenshots from the reference.
4. Paste `CURSOR_PROMPT.md` into Cursor from the actual Vordec repository. Place this package in a temporary reference folder rather than replacing existing files. Use Rules and existing routes/components as authoritative. The demo is a runnable illustration, not a patch against the unseen repository.

Assets: 12 WebP files (10 distinct source images; 2 hero aliases are same crops), manifest with native resolution and image provenance. No font binaries included. The illustrative photos are generated; the two lower-resolution hero assets must be replaced for large desktop production. Do not use the unrelated generated spa layout.
