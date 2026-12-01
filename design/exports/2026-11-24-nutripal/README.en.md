# NutriPal Figma Design Archive (2026-11-24)

**Language: [中文](README.md) | English**

![Seven NutriPal core screens](screens-gallery.png)

## Dates

| Date | Meaning |
| --- | --- |
| 2026-11-24 | Design canvas date (last modified date of the Figma file) |
| 2026-11-24 | Archive date |
| 2026-11-30 | Added the frame index and integrity checks |

## Source

- Figma: <https://www.figma.com/design/FzzqscVPbxGe2X56MfWBEW/NutriPal-%E2%80%93-Healthy-Eating-App?timeline=keyframe&node-id=0-1&p=f&t=6hx1mpAIOP6H6Jma-0>
- File: `NutriPal – Healthy Eating App`
- File key: `FzzqscVPbxGe2X56MfWBEW`
- Page: `App Screens` (`0:1`)
- Artboards: 390 × 844; seven screens
- User-provided static front-end export: `index.html`
- `index.html` SHA-256: `ee7ee7dc3d7ca5975c978ed53343afecf86a62badd190067468efba18831446e`

## Files

| File | Description |
| --- | --- |
| [`index.html`](index.html) | Self-contained front-end export provided by the user. It contains seven screens and some click interactions. Original filename mapping: `index.html` → `./index.html`. |
| [`screens-gallery.png`](screens-gallery.png) | Overview rendered from the HTML, 2000 × 2400 |
| [`figma-thumbnail.png`](figma-thumbnail.png) | Public Figma file thumbnail, 800 × 358 |
| `screens/F01-preferences.png` | Dietary and cultural preferences |
| `screens/F02-recommendations.png` | Personalised recipe recommendations |
| `screens/F03-meal-plan.png` | Practical meal planning |
| `screens/F03b-shopping-list.png` | Shopping list |
| `screens/F04-proactive-assistance.png` | Context-aware proactive assistance |
| `screens/F05-nudge-settings.png` | Notification control and explanation |
| `screens/F06-food-recognition.png` | AI food recognition and calorie estimation |
| [`frames.json`](frames.json) | Frame codes, dimensions, variants and screenshot paths. The original archive did not record numeric Figma node IDs. |
| [`checksums.sha256`](checksums.sha256) | SHA-256 integrity hashes for the archive files |
| [`.gitattributes`](.gitattributes) | Enforces LF line endings for Markdown, the frame index, the checksum manifest and `index.html` |

Open `index.html` to view the scrollable static archive. The screen captures remove the “placeholder copy” guide outlines for easier review and report use.

## Screen index

| Frame code | Screen | Frame size | Capture size | Capture |
| --- | --- | --- | --- | --- |
| F01 | Dietary and cultural preferences | 390 × 844 | 460 × 910 | `screens/F01-preferences.png` |
| F02 | Personalised recipe recommendations | 390 × 844 | 460 × 910 | `screens/F02-recommendations.png` |
| F03 | Practical meal planning | 390 × 844 | 460 × 910 | `screens/F03-meal-plan.png` |
| F03b | Shopping list | 390 × 844 | 460 × 910 | `screens/F03b-shopping-list.png` |
| F04 | Context-aware proactive assistance | 390 × 844 | 460 × 910 | `screens/F04-proactive-assistance.png` |
| F05 | Notification control and explanation | 390 × 844 | 460 × 910 | `screens/F05-nudge-settings.png` |
| F06 | AI food recognition and calorie estimation | 390 × 844 | 460 × 910 | `screens/F06-food-recognition.png` |

The captures include space outside each frame, so their dimensions differ from the frame dimensions. The original archive records only the page node `0:1`, not individual numeric Figma node IDs. `frames.json` therefore uses the preserved F01–F06/F03b screen codes and does not guess missing node IDs.

## Acceptance results

| Check | Result |
| --- | --- |
| Source HTML SHA-256 matches the archive record | Passed |
| All seven screens present (F01–F06 + F03b) | Passed |
| Overview and seven individual screen images rendered | Passed |
| Frame index and screenshot paths | Passed; numeric Figma node IDs were not recorded in the original archive |
| Archive SHA-256 integrity | All 14 entries verified. Recheck with `shasum -a 256 -c checksums.sha256` from this directory. |
| Opens locally without a backend | Passed |
| Figma top-level comments transcribed | All eight archived. See the [historical Figma comment index](../../figma/README.en.md#historical-figma-comment-index-2026-11-24-file). |
| Figma comment replies | Two replies not archived (#2 and #7 only record the presence of `1 reply`) |
| Pixel-identical to the Figma file | Partial: accent and surface colours in the static export are approximations |
| Interaction-prototype flow acceptance | Not performed: requires users to complete prototype tasks |

## Important notes

- The source HTML explicitly states that `#1E1A3C`, `#6E6A8A`, and `#FFFFFF` come from Figma, while accent and surface colours are approximations. The HTML and screenshots are suitable for review and archiving but are not a pixel-identical copy of the native Figma visual specification.
- Figma remains the design source of truth. If the live file changes, create a new dated archive rather than overwriting this one.
- This archive covers the visual and prototype layers only. It does not include real APIs, login, a database, a photo-recognition model, or a backend implementation.
