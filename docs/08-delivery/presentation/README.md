# 演示稿归档

## 2026-12-03 NutriPal 主 Deck 节选（22 页）

| 项目 | 内容 |
| --- | --- |
| 文件 | [`2026-12-03-nutripal-deck-section-v1.pptx`](2026-12-03-nutripal-deck-section-v1.pptx) |
| 归档日期 | 2026-12-03 |
| 内容日期 | 2026-12-03 |
| 页数 | 22 页，16:9 |
| 对应完整 deck 页码 | P1–P3、P62–P64、P76–P87、P89、P91、P92、P94 |
| 来源 | 项目成员在 `nutripal-deck-content-draft-2026-12-03-v5-styled.pptx` 基础上调整字体字号，并在 `v6-images` 中加入界面与会议配图；本文件为该版本的归档副本 |
| 主题 | 暖米色背景 `#F4F3ED`、深墨绿 `#17332F`、浅绿卡片 `#E0EDE4`；标题 Georgia，正文 Arial |

### 内容范围

- 开场、项目概览、设计过程与 v1.0 → v1.1 版本演化。
- Today 搜索与无结果恢复。
- Recipe & Swaps：菜谱基础态、降低/提高热量两条路径、四个边界状态。
- 可访问性与响应式（大字号、390–926px）。
- 技术范围、系统结构、外部数据（Supabase 食谱与 F06 相机/AI）。
- Figma 与实现对照、64 条自动化测试、已知限制。
- 项目管理、版本时间线、课程要求对照与结论。

### 配图来源

- 界面截图：`design/exports/2026-11-28-nutripal-v3/screens/` 与 `design/exports/2026-11-25-nutripal-v2/implementation/`。
- F06 相机截图：`assets/2026-12-01-nutripal-f06-camera-preview-live.png`。
- 会议截图：`docs/00-source/images/meeting-01-teams-01.png`、`meeting-01-teams-02.png`。
- 配图为项目自有或团队归档材料，不含参与者个人研究数据；会议截图含团队成员姓名/缩写，公开分发前需团队确认。

### 验证

- 文件可被 `python-pptx` 读取，共 22 页。
- 已用 LibreOffice 转 PDF 检查版式；PDF 为临时检查产物，不随仓库归档。
- SHA-256 见 [`checksums.sha256`](checksums.sha256)，校验命令：

```bash
shasum -a 256 -c checksums.sha256
```

## Weiyue Zhang 负责页节选

来源：提交 `12d0159`（2026-12-02，`Add final presentation slides 4-12, 37-39 and 95`）。原文件按 `AGENTS.md` 第 2 节统一为 ASCII kebab-case；日期为归档日期。

| 原文件 | 归档文件 | 对应完整 deck 页码 | 页数 | SHA-256 |
| --- | --- | --- | ---: | --- |
| `NutriPal_Topic_Selection_04-12_Revised.pptx` | [`2026-12-03-nutripal-topic-selection-pages-04-12-v1.pptx`](2026-12-03-nutripal-topic-selection-pages-04-12-v1.pptx) | P4–P12 | 9 | `3763a2c5a0863819c61b114045be967ccfb9f8a04e9cb6dc73cda017d1440c48` |
| `NutriPal_Define_37-39_Revised.pptx` | [`2026-12-03-nutripal-define-pages-37-39-v1.pptx`](2026-12-03-nutripal-define-pages-37-39-v1.pptx) | P37–P39 | 3 | `2b11d1f9d8a330a7c17fcc7ad46afebb1d668b44232dd89dbd55a6b4e1b44dd8` |
| `NutriPal_References_95_Revised.pptx` | [`2026-12-03-nutripal-references-page-95-v1.pptx`](2026-12-03-nutripal-references-page-95-v1.pptx) | P95 | 1 | `9017732bfe41cdddedd92fa9e34911e879f4259a52ed5c0573e23873423bb810` |

- 三个文件合计 13 页；对应 `presentation-allocation-v2.md` 中 Weiyue Zhang 的 P4–P12、P37–P39、P95。
- 内容分别为：选题/QOC 与公共背景；Define 的阶段结论；参考资料与答辩入口。
- 验证：`python-pptx` 读取页数分别为 9 / 3 / 1；PPTX 均可被 LibreOffice 渲染。

## Yicheng Jiang 负责页节选

来源：项目成员 Yicheng Jiang 提供的 `53–61、65–75.pptx`。归档日期为 2026-12-03；原文件名映射与归档说明见[双语归档页](2026-12-03-yicheng-jiang-v1/README.md)。

### 已归档

| 归档日期 | 内容 | 路径 |
| --- | --- | --- |
| 2026-12-03 | Yicheng Jiang 负责的 P53–P61、P65–P75（20 页） | [2026-12-03-yicheng-jiang-v1/](2026-12-03-yicheng-jiang-v1/README.md) |

| 对应完整 deck 页码 | 页数 | 归档文件 |
| --- | ---: | --- |
| P53–P61、P65–P75 | 20 | [2026-12-03-nutripal-yicheng-jiang-pages-53-61-and-65-75-v1.pptx](2026-12-03-yicheng-jiang-v1/2026-12-03-nutripal-yicheng-jiang-pages-53-61-and-65-75-v1.pptx) |

- 验证：PPTX 结构可读取，共 20 页。

> 本目录收录的均为完整 95 页 deck 的节选，不是完整 deck；其余页面由组内其他成员维护。
