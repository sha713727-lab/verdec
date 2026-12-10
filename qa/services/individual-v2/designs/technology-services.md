# Technology Services — LOCKED individual page design

Canonical preview route: `/services/technology-services`. In the live repository retain its actual existing URL and bind it explicitly to this service ID.

Editorial framed hero with title on cream/background ABOVE the image, not an overlay. Hero photo right-aligned, max-width 760px, 16:9 to avoid over-enlarging the native crop. Overview text left and typographic statement right (no duplicate image). Capabilities rail, then story copy left and team photo right at 4:3.

## Exact image binding

| Slot | Root-relative public URL | Native pixels | Focal point |
|---|---|---:|---|
| hero | `/vordec-services/technology-services/hero.webp` | 826 × 459 | 65% 50% |
| story | `/vordec-services/technology-services/story.webp` | 826 × 459 | 60% 50% |

## Order and content

Hero: Build what comes next.
Overview: Digital experiences with purpose.
Capabilities: Discovery / Design and development / Launch and refinement
Story: From a useful idea to a working solution.
CTA: Start your next project.
Discovery links: other three services only. Existing header/footer retained.

## Responsive lock

At 390px: hero copy before photograph for split/framed heroes; overlay heroes retain copy above the bottom gradient; use 20px gutters. Overview and story stack copy first, photo second. Use 4:3 editorial crops on mobile. No hidden or overlapping images, no absolute positions outside image frames. Native touch scrolling for rail.

## Acceptance

Click the Technology Services card on `/services`. URL, H1, service marker and every image must correspond to `technology-services`. Open the same URL directly; reload; navigate from each other service and back. Check images loaded (naturalWidth > 0) and no other service directory appears in current main. No fallback to Flight Booking. Use MASTER-DESIGN.md for animation and Rules requirements.
