# 通用素材

用于保存报告、展示与演示共用的非设计源文件，例如图标、截屏、录制片段和导出图。

- 优先保留可追溯的来源链接或授权信息。
- 不在此目录保存含有参与者身份信息的原始研究照片或音频。
- 交付前检查媒体体积，避免把超大录屏直接提交到 Git。

## NutriPal 图标

- 文件：[NutriPal-Icon-Cream.svg](NutriPal-Icon-Cream.svg)
- 来源：项目成员于 2026-11-29 提供。项目成员确认此 SVG 是 AI 生成或重建的，不是从正式 Figma 文件直接导出；内嵌 C2PA 元数据记录了 Claude 可能创建或修改该文件。保留原有元数据。
- 用途：项目成员确认的最终奶油色品牌图标，1024 × 1024 SVG。该文件不是正式 Figma 图标的直接导出，不应用它推断其他界面图标已按 Figma 更新。
- SHA-256：`0abe700b37cb01dce4c7fe5dc2b0edfbd907a944cad74b39358b9ab61c93ebd2`
- 运行时副本：[public/icons/app-icon.svg](../public/icons/app-icon.svg)，与归档 SVG 字节一致；PNG 派生图标由该文件渲染。

## App icon / favicon 改前改后预览

- 文件：[2026-12-02-nutripal-app-icon-preview.png](2026-12-02-nutripal-app-icon-preview.png)
- 来源：2026-12-02 使用 `origin/main` 的旧 `public/icons/app-icon.svg` 与已归档的 `NutriPal-Icon-Cream.svg` 生成；包含 64 / 32 / 16 px favicon 与 README 标题区示意。
- 用途：供应用图标与 favicon 更新 PR 的改前 / 改后视觉验收；README 区域为结构示意，不代表 GitHub 客户端截图。
- SHA-256：`d9ecbf869d0433ba7e58a462f365d5d465c80c94c91608f5a60b812a0be26b0e`

## F06 相机预览评审截图

- 文件：
  - [2026-12-01-nutripal-f06-camera-preview-idle.png](2026-12-01-nutripal-f06-camera-preview-idle.png)
  - [2026-12-01-nutripal-f06-camera-preview-live.png](2026-12-01-nutripal-f06-camera-preview-live.png)
- 来源：2026-12-01 由本地 Vite 原型在 390 × 844 视口截图；实时画面使用 Chrome fake camera，仅验证视频流与布局，不代表真实食物识别结果。
- 用途：记录 F06 默认未申请权限，以及相机预览启用后可主动关闭的改后状态，供 PR 评审使用。
- SHA-256：
  - `1ad44fd668e4058a1e15558b67fa531df67d5aa1c50251217f490a12e884e86e`
  - `bca30f68c9dd88221bfebae1ff3b1862aa3b22a8bbeea0b866ee2bfbd50a6824`

## F06 AI 识图评审截图

- 文件：
  - [2026-12-01-nutripal-f06-ai-camera.png](2026-12-01-nutripal-f06-ai-camera.png)
  - [2026-12-01-nutripal-f06-ai-processing.png](2026-12-01-nutripal-f06-ai-processing.png)
  - [2026-12-01-nutripal-f06-ai-result.png](2026-12-01-nutripal-f06-ai-result.png)
- 来源：2026-12-01 由本地 Vite 原型在 390 × 844 视口截图。相机画面使用 Chrome fake camera；AI 响应为视觉验收拦截的固定 JSON，不代表真实模型准确度。
- 用途：记录 F06 自动取景、AI 处理中，以及识别成功后才出现的结果面板；供 PR 评审使用。
- SHA-256：
  - `aea0eda5c982ee603089d5988fd0039df0bea693452c5f2684a145ccddc19cc1`
  - `f291605902207393985d7dbdb698258d3094f2003fe9f6c567085124e5f484c8`
  - `67e77d8fedacd1dd22d967041fa132bdb08824d9ef5967c4afdf7f8879dbe76b`

