# Truck Dispatch — LOCKED individual page design

Canonical preview route: `/services/truck-dispatch`. In the live repository retain its actual existing URL and bind it explicitly to this service ID.

Split hero: left copy 40%, right truck photo 60%, min-height 75svh. Preserve truck cab on right, no full-bleed overlay. Overview image on left at 4:3 with copy on right. Three capability columns form a horizontal rail. Story copy above wide road image (2:1), use full-width visual rhythm.

## Exact image binding

| Slot | Root-relative public URL | Native pixels | Focal point |
|---|---|---:|---|
| hero | `/vordec-services/truck-dispatch/hero.webp` | 1672 × 941 | 64% 50% |
| overview | `/vordec-services/truck-dispatch/overview.webp` | 826 × 458 | 62% 50% |
| story | `/vordec-services/truck-dispatch/story.webp` | 826 × 458 | 63% 50% |

## Order and content

Hero: Keep your business moving.
Overview: A clearer road ahead.
Capabilities: Define your lanes / Coordinate loads / Stay in touch
Story: Built around the way you operate.
CTA: Let’s talk dispatch.
Discovery links: other three services only. Existing header/footer retained.

## Responsive lock

At 390px: hero copy before photograph for split/framed heroes; overlay heroes retain copy above the bottom gradient; use 20px gutters. Overview and story stack copy first, photo second. Use 4:3 editorial crops on mobile. No hidden or overlapping images, no absolute positions outside image frames. Native touch scrolling for rail.

## Acceptance

Click the Truck Dispatch card on `/services`. URL, H1, service marker and every image must correspond to `truck-dispatch`. Open the same URL directly; reload; navigate from each other service and back. Check images loaded (naturalWidth > 0) and no other service directory appears in current main. No fallback to Flight Booking. Use MASTER-DESIGN.md for animation and Rules requirements.
