# 设计导出

**语言：[中文](README.md) | [English](README.en.md)**

用于保存评审和报告的稳定导出件。每个归档是独立日期目录，不覆盖旧归档：

```text
design/exports/<YYYY-MM-DD>-<product>-v<N>/
```

必备文件（`README.md`、`README.en.md`、`screens/`、总览图、`frames.json`、`checksums.sha256`、`.gitattributes`）与截图命名（`F<NN>[<letter>]-<kebab-描述>[-large-text].png`）见 [`AGENTS.md`](../../AGENTS.md) 第 3 节；`v01/`、`v02/`、`final/` 与 `页面名_状态_YYYY-MM-DD.png` 等旧建议已废弃，不再使用。

## 已归档

- [2026-11-28 NutriPal v3](2026-11-28-nutripal-v3/README.md)：最新设计归档；设计画板日期为 2026-11-25，最后更新于 2026-11-26，包含 16 张主界面截图及 F07 状态记录。
- [2026-11-25 NutriPal v2](2026-11-25-nutripal-v2/README.md)：16 张默认与大字号截图、画板索引、设计 token 和实现对照。完整性清单覆盖整个归档。
- [2026-11-24 NutriPal](2026-11-24-nutripal/README.md)：Figma 文件快照、7 个屏幕截图、总览图与自带交互的 HTML 副本。
