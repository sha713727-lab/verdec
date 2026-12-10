# Interactive CTA QA

Base: http://localhost:3000
Overall: PASS

- PASS **desktop-layout**: tiles=6 cols=526.312px 697.688px overflow=false physicsReady=1
- PASS **click-select**: pressed=true status=Selected: Finance & Accounting href=/contact?service=finance
- PASS **drag-move**: before=translate3d(20.8461px, 225.032px, 0px) rotate(-0.413014rad) after=translate3d(73.4809px, 204.096px, 0px) rotate(-0.194372rad) pressed=true
- PASS **collision**: techBefore=translate3d(352.931px, 209.286px, 0px) rotate(0.0146045rad) techAfter=translate3d(412.5px, 216.207px, 0px) rotate(-0.541471rad)
- PASS **bounds**: {"ok":true,"outliers":[]}
- PASS **mobile-390**: {"overflowX":false,"tiles":6,"stacked":true}
- PASS **reduced-motion**: physicsReady=0 tiles=6 href=/contact?service=hosting

## Tokens
- Lime panel: --about-accent / --signal #9cc41c
- Ink: --about-navy #0f1322
- Paper: --about-paper / --paper #f0eee7

## Notes
- Safari / iOS touch: not executed in this headless Chromium run.
- FPS profiling: not instrumented; visual settle observed in automation delays.
