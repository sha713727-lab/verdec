# Web Hosting — LOCKED individual page design

Canonical preview route: `/services/web-hosting`. In the live repository retain its actual existing URL and bind it explicitly to this service ID.

Full-width dark server hero (82svh), text left, server racks right; focal 75%. Overview copy top-aligned left with portrait server aisle on right (4:5). Dark capability band. Story landscape photo left, copy right. Do not add fictitious uptime, pricing or specs.

## Exact image binding

| Slot | Root-relative public URL | Native pixels | Focal point |
|---|---|---:|---|
| hero | `/vordec-services/web-hosting/hero.webp` | 1672 × 941 | 75% 50% |
| overview | `/vordec-services/web-hosting/overview.webp` | 826 × 459 | 50% 50% |
| story | `/vordec-services/web-hosting/story.webp` | 826 × 459 | 50% 50% |

## Order and content

Hero: A stronger digital foundation.
Overview: Infrastructure that fits your needs.
Capabilities: Website hosting / Virtual servers / Deployment support
Story: Make the right infrastructure decision.
CTA: Find your hosting solution.
Discovery links: other three services only. Existing header/footer retained.

## Responsive lock

At 390px: hero copy before photograph for split/framed heroes; overlay heroes retain copy above the bottom gradient; use 20px gutters. Overview and story stack copy first, photo second. Use 4:3 editorial crops on mobile. No hidden or overlapping images, no absolute positions outside image frames. Native touch scrolling for rail.

## Acceptance

Click the Web Hosting card on `/services`. URL, H1, service marker and every image must correspond to `web-hosting`. Open the same URL directly; reload; navigate from each other service and back. Check images loaded (naturalWidth > 0) and no other service directory appears in current main. No fallback to Flight Booking. Use MASTER-DESIGN.md for animation and Rules requirements.
