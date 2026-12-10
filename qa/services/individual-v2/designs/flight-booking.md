# Flight Booking — LOCKED individual page design

Canonical preview route: `/services/flight-booking`. In the live repository retain its actual existing URL and bind it explicitly to this service ID.

Full-bleed cinematic hero (min-height 82svh); title bottom-left, plane visible right. Overview text left (5/12 columns), portrait traveller right (5/12, 4:5); right photo focal 35% horizontally. Capabilities horizontal text rail. Story photo 16:9 across 8/12 columns followed by copy below on right.

## Exact image binding

| Slot | Root-relative public URL | Native pixels | Focal point |
|---|---|---:|---|
| hero | `/vordec-services/flight-booking/hero.webp` | 1672 × 941 | 68% 50% |
| overview | `/vordec-services/flight-booking/overview.webp` | 826 × 458 | 35% 50% |
| story | `/vordec-services/flight-booking/story.webp` | 826 × 458 | 55% 50% |

## Order and content

Hero: Every journey begins somewhere.
Overview: Find a clearer way to travel.
Capabilities: Find your route / Review your options / Prepare to travel
Story: From your first search to departure.
CTA: Plan your next journey.
Discovery links: other three services only. Existing header/footer retained.

## Responsive lock

At 390px: hero copy before photograph for split/framed heroes; overlay heroes retain copy above the bottom gradient; use 20px gutters. Overview and story stack copy first, photo second. Use 4:3 editorial crops on mobile. No hidden or overlapping images, no absolute positions outside image frames. Native touch scrolling for rail.

## Acceptance

Click the Flight Booking card on `/services`. URL, H1, service marker and every image must correspond to `flight-booking`. Open the same URL directly; reload; navigate from each other service and back. Check images loaded (naturalWidth > 0) and no other service directory appears in current main. No fallback to Flight Booking. Use MASTER-DESIGN.md for animation and Rules requirements.
