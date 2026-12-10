/** V3-style Finance & Accounting art (replaces kit web-hosting on this site). */
export const financeAccountingV3Svg = `<svg xmlns="http://www.w3.org/2000/svg" class="vd-art v3-finance" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><style>.v3-finance .panel{fill:color-mix(in srgb,currentColor 7.5%,var(--v3-paper,#F8F6F0))} .v3-finance .shade{fill:color-mix(in srgb,currentColor 13%,var(--v3-paper,#F8F6F0))} .v3-finance .detail{stroke-width:1.8} .v3-finance .fine{stroke-width:1.1} .v3-finance .muted{opacity:.38} .v3-finance .solid{fill:currentColor;stroke:none}
.v3-finance .motion{transform-box:fill-box;transform-origin:center;transition:transform 680ms cubic-bezier(.22,1,.36,1),opacity 420ms ease,stroke-dashoffset 680ms cubic-bezier(.22,1,.36,1)}
.v3-finance .signal{animation:v3-finance-signal 1800ms linear infinite paused;opacity:0;transition:opacity 280ms ease;transform-box:fill-box;transform-origin:center}
@keyframes v3-finance-signal{0%{stroke-dashoffset:0;opacity:.2}50%{opacity:1}100%{stroke-dashoffset:-26;opacity:.2}}
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .ledger,.service-card:hover .v3-finance .ledger{transform:translate(-5px,-8px) rotate(-2deg)}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .ledger{transform:translate(-5px,-8px) rotate(-2deg)}}
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .sheet,.service-card:hover .v3-finance .sheet{transform:translate(6px,5px)}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .sheet{transform:translate(6px,5px)}}
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .bars,.service-card:hover .v3-finance .bars{transform:translateY(-7px)}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .bars{transform:translateY(-7px)}}
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .coin,.service-card:hover .v3-finance .coin{transform:translate(4px,-10px)}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .coin{transform:translate(4px,-10px)}}
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .trend,.service-card:hover .v3-finance .trend{stroke-dashoffset:-22}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .trend{stroke-dashoffset:-22}}
@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){.v3-finance:hover .signal,.service-card:hover .v3-finance .signal{animation-play-state:running;opacity:1}}
@media(prefers-reduced-motion:no-preference){.service-card:focus-visible .v3-finance .signal{animation-play-state:running;opacity:1}}
@media(prefers-reduced-motion:reduce){.v3-finance .motion{animation:none!important;transition:none!important} .v3-finance .signal{animation:none!important;opacity:0!important}}</style>
<g class="muted fine"><path d="M22 48h18m-9-9v18M216 198h18m-9-9v18"/><path stroke-dasharray="2 7" d="M18 34H238V228H18Z"/></g>
<g class="motion ledger"><path class="panel" d="M36 58 118 34 118 178 36 202Z"/><path class="shade" d="M118 34 198 58V202L118 178Z"/><path class="detail" d="M52 78h48m-48 14h40m-40 14h52m-52 14h36"/><path class="fine" d="M52 148h48m-48 12h34"/><path class="detail" d="M132 70h46m-46 14h38m-38 14h50m-50 14h30"/></g>
<g class="motion sheet"><path class="panel" d="M148 96H226V204H148Z" rx="0"/><rect class="panel" x="148" y="96" width="78" height="108" rx="8"/><circle class="solid" cx="162" cy="112" r="3"/><path class="detail" d="M172 112h42M160 132h54M160 146h46M160 160h50"/><path class="fine muted" d="M160 176h40M160 186h28"/></g>
<g class="motion bars"><path d="M54 210V168" stroke-width="8"/><path d="M78 210V142" stroke-width="8"/><path d="M102 210V156" stroke-width="8"/><path class="motion trend detail" stroke-dasharray="4 6" d="M48 176 72 152 96 164 122 130"/></g>
<g class="motion coin"><ellipse class="panel" cx="204" cy="64" rx="22" ry="22"/><ellipse class="detail" cx="204" cy="64" rx="14" ry="14"/><path class="fine" d="M204 54v20m-7-14h14m-14 8h14"/></g>
<g class="signal detail"><path stroke-dasharray="5 7" d="M48 176 72 152 96 164 122 130"/></g>
</svg>`;
