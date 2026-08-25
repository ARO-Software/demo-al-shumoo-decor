# الشموع للديكور (Al Shumoo Decor) — demo site

| | |
|---|---|
| **Business** | الشموع للديكور · Al Shumoo Decor |
| **Category** | Furniture — تفصيل / تنجيد / ديكور workshop (custom sofas, Arabic majlis, curtains, accordion doors) |
| **Location** | حي البوادي · طريق الرازي 7555 · جدة 23443 · Saudi Arabia |
| **pitch_type** | `site` |
| **Language** | `ar` / RTL |
| **Build date** | 2026-08-25 |
| **Demo URL** | https://aro-software.github.io/demo-al-shumoo-decor/ |

Speculative demonstration site built by [ARO Solutions](https://www.aro.solutions).
Static, single page, no backend. Mobile-first, `prefers-reduced-motion` respected,
no trackers and no cookie banner.

## Slug
The repo slug is an override. The pipeline CSV generated `furniture-store-gcuhde`
— the fallback for a pure-Arabic business name — which is unusable in an outreach
link.

## Grounding
The business's public Google listing and its own shopfront sign are the only
sources. The four services (تفصيل وتنجيد الكنب · المجالس العربية · الستائر ·
أبواب أكورديون) are read off that sign. Daily hours 9:00–23:00 are the Places
values (pulled 2026-08-15; the 2026-08-25 row came back blank because
`reconcile.py` drops Places fields on requeue). The only metric printed is the
4.6 Google rating — no review count, no years in business, no project counters,
no testimonials, no prices, no warranties, no invented email or social handle.

## Photos
Five frames from the business's own Google Places listing, used locally — never
hotlinked.

| File | Treatment |
|---|---|
| `assets/photo-1-sign.jpg` | The shopfront sign, **cropped** to remove a strip printing three stale phone numbers (`0504329649`, `6313524`, `6302974`) — none of which is the current Google listing number this site calls. The crop keeps the wordmark and the trades line. |
| `assets/photo-2.jpg` … `photo-5.jpg` | Unmodified interiors — majlis, sofas, curtains. No people, no third-party signage, no documents. |

None of the interior frames carries camera provenance (720px re-encodes, EXIF
`Software: Picasa`, no Make/Model/capture date) — the fingerprint of images
forwarded through messaging rather than shot on site. They are therefore
presented as **style references** («أنماط وتشطيبات»), never as "our work": no
«من أعمالنا», no project counts, no client names, no before/after framing.

The logotype is typeset, not a stretched image — the business has no logo file.
