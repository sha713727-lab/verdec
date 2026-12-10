# Individual service pages — v2

Four individually authored detail pages, a sample listing, 11 unique service photos, exact asset manifest, per-page design locks and integration fragments. This is a standalone preview and integration handoff, not a patch applied to your repository.

## Preview
Unzip, open a terminal in this folder, run `python tools/serve.py --port 3000`, then open `http://localhost:3000/services/`. If your actual app is already on port 3000, use `--port 3001` instead; do not overwrite the running app. No dependencies required for preview server. Do not double-click HTML files; root-relative image URLs need the server. Invalid paths return 404. Preview contains no real booking/contact form.

## Integrate
Copy `public/vordec-services/` into the repository's existing public folder. Give Cursor `CURSOR-PROMPT.md` and `MASTER-DESIGN.md`. It must read real Rules folder first. Four HTML fragments show exact structure and paths; convert them to real framework components as needed. Preview theme uses illustrative colors and Arial only because your Rules files were not provided; never ship that theme into production. Actual slugs may differ; confirm existing links. Use `designs/` for individual placement. Images are illustrative AI-generated scenes, not photos of actual Vordec facilities. Technology hero and secondary photos are native ~826px wide and not 2K. Technology uses a restrained frame to avoid oversizing. No full-page mockup images are used as assets.

## Checks
`python tools/check-static.py` validates all files and service links. To test browser interactions locally, install Playwright (`pip install playwright`, `python -m playwright install chromium`), run preview server, then `python tools/test-browser.py --base http://localhost:3000`. The live app requires adaptation to its real route mapping and framework. See QA-STATUS.md for what has been verified here.
