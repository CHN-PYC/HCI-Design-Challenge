# Design Exports

**Language: [中文](README.md) | English**

Store stable exports for reviews and reports. Each archive is its own dated directory; never overwrite an older archive:

```text
design/exports/<YYYY-MM-DD>-<product>-v<N>/
```

Required files (`README.md`, `README.en.md`, `screens/`, gallery images, `frames.json`, `checksums.sha256`, `.gitattributes`) and screen naming (`F<NN>[<letter>]-<kebab-description>[-large-text].png`) are defined in [`AGENTS.md`](../../AGENTS.md), section 3. The old `v01/`, `v02/`, `final/` and `screen-name_state_YYYY-MM-DD.png` suggestions are retired.

## Archived

- [2026-11-28 NutriPal v3](2026-11-28-nutripal-v3/README.en.md): latest design archive; canvas date 2026-11-25, last updated 2026-11-26, with 16 main-screen captures and F07 state records.
- [2026-11-25 NutriPal v2](2026-11-25-nutripal-v2/README.en.md): Sixteen default and large-text captures, frame index, design tokens and implementation comparison. The checksum manifest covers the full archive.
- [2026-11-24 NutriPal](2026-11-24-nutripal/README.en.md): Figma snapshot, seven screen captures, overview image, and interactive HTML copy.
