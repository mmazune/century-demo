# Badge Visibility Report

Date: 2026-06-17

## Badge Assets Found

- `assets/2d.png`
- `assets/imax.png`
- `assets/413933-Dolby Atmos Vertical-fcc018-original-1641853711.png`
- `assets/413939-Dolby Vision Vertical-163bd8-original-1641854882.png`
- `assets final/Curved-2d--Streamline-Atlas.svg`
- `assets final/Curved-3d--Streamline-Atlas.svg`
- `assets final/Dolby Atmos Logos/Dolby Atmos Horizontal 015e44.png`
- `assets final/Dolby Atmos Logos/Dolby Atmos Vertical Fcc018.png`
- `assets final/Dolby Vision Logos/Dolby Vision 2 (Black) 9ba028.png`
- `assets final/Dolby Vision Logos/Dolby Vision 2 (White) 97bd35.png`
- `assets final/Dolby Vision Logos/Dolby Vision 2 F29d61.png`
- `assets final/Dolby Vision Logos/Dolby Vision Horizontal 8ebe69.png`
- `assets final/Dolby Vision Logos/Dolby Vision Vertical 163bd8.png`
- Existing public copies:
  - `public/assets/badges/official/dolby-atmos.png`
  - `public/assets/badges/official/dolby-vision.png`
  - `public/assets/badges/official/format-2d.png`
  - `public/assets/badges/official/format-3d.svg`
  - `public/assets/badges/official/imax.png`

## Final Copied Paths

- `public/assets/badges/official/format-2d.png`
- `public/assets/badges/official/format-3d.svg`
- `public/assets/badges/official/imax.png`
- `public/assets/badges/official/dolby-atmos-horizontal.png`
- `public/assets/badges/official/dolby-atmos-vertical.png`
- `public/assets/badges/official/dolby-vision-horizontal.png`
- `public/assets/badges/official/dolby-vision-vertical.png`
- `public/assets/badges/official/dolby-vision-black.png`
- `public/assets/badges/official/dolby-vision-white.png`

## Surface Mapping

| Format | Light backgrounds | Dark backgrounds | Hero overlays | Movie cards |
| --- | --- | --- | --- | --- |
| 2D | `format-2d.png` in a soft light pill | Text fallback `2D` in a charcoal pill | Text fallback unless forced image | Text fallback |
| 3D | `format-3d.svg` in a soft light pill | Text fallback `3D` in a charcoal pill | Text fallback unless forced image | Text fallback |
| IMAX | `imax.png` in a soft light pill | Text fallback `IMAX` in a charcoal pill | Text fallback unless forced image | Text fallback |
| Dolby Atmos | `dolby-atmos-horizontal.png` in a soft light pill | Text fallback `Dolby Atmos` in a charcoal pill | Text fallback `Dolby Atmos` in a translucent black pill | Text fallback |
| Dolby Vision | `dolby-vision-black.png` in a soft light pill | `dolby-vision-white.png` in a charcoal pill | `dolby-vision-white.png` in a translucent black pill | `dolby-vision-white.png` in a charcoal pill |
| VIP | Text fallback `VIP` | Text fallback `VIP` | Text fallback `VIP` | Text fallback |
| Premiere | Text fallback `Premiere` | Text fallback `Premiere` | Text fallback `Premiere` | Text fallback |
| Kids | Text fallback `Kids` | Text fallback `Kids` | Text fallback `Kids` | Text fallback |
| Subtitled | Text fallback `Subtitled` | Text fallback `Subtitled` | Text fallback `Subtitled` | Text fallback |
| Dubbed | Text fallback `Dubbed` | Text fallback `Dubbed` | Text fallback `Dubbed` | Text fallback |

## Fallbacks And Replacement Notes

- Dolby Atmos only has black/dark official PNGs. These are not rendered directly on dark surfaces because they become unreadable; dark/card/hero surfaces use text fallback.
- 2D, 3D, and IMAX are black/dark assets. They are used on light/off-white surfaces and fall back to text on dark/card surfaces.
- Dolby Vision has both black and white official versions, so it uses black on light surfaces and white on dark/card/hero surfaces.
- `Dolby Vision 2 F29d61.png` appears to be another dark version and is retained in the source asset folder, but not mapped because `dolby-vision-black.png` and `dolby-vision-white.png` provide the needed contrast pair.
- The `Curved-2d--Streamline-Atlas.svg` source was found and preserved, but `format-2d.png` is currently the clearer supplied 2D asset.
- No official assets were edited destructively. SVG originals remain unchanged.
- All rendered badges include accessible text via `aria-label`, `title`, and/or screen-reader text.
