# Verification status
- JavaScript parsed successfully with `node --check src/service.js`.
- Python reference-capture and test scripts compile.
- WebP files decoded and manifest paths verified; native sizes recorded.
- Browser navigation attempted via loopback HTTP and file URI; Chromium returned ERR_BLOCKED_BY_ADMINISTRATOR. Interactive scroll/hover/selection, responsiveness, and live reference motion therefore remain unverified. `tools/test-demo.py` is included for local execution with Playwright and Chromium. Run it from the package directory (`pip install playwright`; `playwright install chromium`; `python tools/test-demo.py`).
- Actual Vordec source and Rules fonts not supplied; integration and production QA remain pending. Demo typography and colors intentionally provisional.
- No promise of exact reference parity or zero production errors is made until integration and visual comparison are performed.
