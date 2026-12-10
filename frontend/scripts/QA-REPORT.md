# Interactive CTA QA

Base: http://localhost:3000
Overall: FAIL

- PASS **desktop-layout**: tiles=6 cols=526.312px 697.688px overflow=false physicsReady=1
- PASS **click-select**: pressed=true status=Selected: Finance & Accounting href=/contact?service=finance
- PASS **drag-move**: before=translate3d(15.0059px, 227.447px, 0px) rotate(-0.4908rad) after=translate3d(59.8961px, 207.992px, 0px) rotate(-0.261233rad) pressed=true
- PASS **collision**: techBefore=translate3d(354.117px, 209.597px, 0px) rotate(0.003899rad) techAfter=translate3d(439.855px, 206.176px, 0px) rotate(0.648606rad)
- FAIL **bounds**: inBounds=false
- PASS **mobile-390**: {"overflowX":false,"tiles":6,"stacked":true}
- PASS **reduced-motion**: physicsReady=0 tiles=6 href=/contact?service=hosting

## Tokens
- Lime panel: --about-accent / --signal #9cc41c
- Ink: --about-navy #0f1322
- Paper: --about-paper / --paper #f0eee7

## Notes
- Safari / iOS touch: not executed in this headless Chromium run.
- FPS profiling: not instrumented; visual settle observed in automation delays.
