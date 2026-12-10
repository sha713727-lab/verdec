# QA status — v2

Verified in this environment: all four static detail documents contain exactly their own manifest images; all 11 assets are distinct by SHA-256 and decode as WebP, with matching native dimensions; listing links map to corresponding pages and correct hero assets; discovery links point to the other three services; JavaScript parses with Node; Python scripts compile. `tools/check-static.py` passed.

Not verified: actual browser navigation, rendering, screenshots, scroll and hover, responsive overflow and selection. Chromium returned `ERR_BLOCKED_BY_ADMINISTRATOR` for local HTTP navigation; local HTTP curl also failed. The local browser test is included but has not passed here. No actual Vordec repo or Rules folder was supplied, so actual slugs, fonts, theme, integration and original bug are not confirmed. Reference motion values are proposed, not measured. Technology images remain smaller original crops; no false 2K claims. All images illustrative.

The preview uses separate static documents with root-relative explicit assets; the preview server has no unknown-service redirect. The production app must implement its own explicit router mapping and not-found behavior according to the master contract.
