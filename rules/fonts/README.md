# Vordech font archive

Canonical source copies of project typefaces. App-owned latin subsets live under `frontend/src/shared/fonts/` and are regenerated with `pnpm fonts:subset`.

| Family folder | CSS role | Variable | Homepage |
| --- | --- | --- | --- |
| `panton/` | Body / UI (licensed build only) | Do **not** ship Trial — watermarked | Blocked until licensed files replace Trial |
| `utendo/` | Headings H2/H3 | `--font-utendo` / `--font-heading` | Yes |
| `astonpoliz/` | Display / H1 | `--font-astonpoliz` / `--font-display` | Yes |
| `bigNoodleTitling/` | Labels / buttons | `--font-titling` / `--font-mono` | Yes |
| `lemontea/` | Wordmark | `--font-lemontea` / `--font-mark` | Yes |
| `champagneLimousines/` | Accent lines | `--font-champagne` / `--font-accent` | Yes |
| `aliensAndCows/` | Novelty | `--font-aliens` | Available |
| `eightOne/` | Poster | `--font-eightone` | Available |

Keep license files beside each family. Prefer the `.latin.woff2` subsets in the frontend; do not add Google Fonts.
