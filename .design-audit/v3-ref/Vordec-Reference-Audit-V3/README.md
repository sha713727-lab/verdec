# Reference capture and correction kit
This is an audit-first replacement for V2's design guidance, not a new guessed site demo. Contains no new generated photos or verified reference screenshots. Keep previous assets only as candidates.

From this extracted directory in Windows PowerShell (existing project running at localhost:3000):

```powershell
py -m pip install playwright
py -m playwright install chromium
py capture.py --quick --headed
```

Then capture every supported viewport: `py capture.py --headed`. Default output `audit-capture/`; use `--reference-only` or `--local-only` if needed. `--local http://localhost:3000/services` changes listing URL. `--quick` captures desktop only and skips second settled scroll sample; it still samples hover. Capture may take several minutes depending on page length. Scroll captures are capped at 80 viewports. The script detects nested service anchor links; if cards are JS-only, or use non-nested paths, adapt the listing locator and record all four manually. It does not bypass consent or access restrictions. Read failures.json, browser-errors.json and screenshots; an empty failures file is not a visual pass. Carousel motion and touch need manual review. Run the capture on your own PC because reference and local network access are unavailable here. No project files are changed by capture.

Give Cursor `CURSOR-PROMPT.md`, `DESIGN.md`, `slots.csv`, `frame-lock.csv`, the capture folder and access to your actual Rules folder. Frame-lock is deliberately blank until real measurements are captured. Do not use V2 layout CSS as visual authority.
