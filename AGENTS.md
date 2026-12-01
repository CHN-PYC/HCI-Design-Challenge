# AGENTS.md — 归档与命名约定

> 本文件约束仓库内**所有新增、移动、重命名和归档**的文件与目录，适用于团队成员和自动化代理。
> 与任何现有 README 冲突时以本文件为准，并同时修正那份 README，避免两套规则并存。
> 规范只约束**新归档**；已固化的历史文件（见第 7 节）不得顺手重命名。

## 1. 目录职责：每类文件只有一个归档位置

| 内容类型 | 唯一归档位置 | 不得放这里 |
| --- | --- | --- |
| 源文档只读快照（Google Doc、Teams 截图） | `docs/00-source/` | 其他任何目录 |
| 项目定义、研究、设计、工程、团队、会议、评估、交付正文 | `docs/0N-*/` 对应子目录 | 仓库根目录、`artifacts/` |
| 问卷原始件（docx / pdf / 原始转录） | `docs/02-research/questionnaire/source/`（含 `history/`） | `data/raw/` |
| 设计归档（Figma 截图、总览图、导出稿） | `design/exports/<YYYY-MM-DD>-<product>-v<N>/` | `assets/`、`docs/03-design/` |
| Figma 文件链接、权限与版本说明 | `design/figma/` | `design/exports/` |
| 原始研究数据（含可识别信息） | `data/raw/`（已被 `.gitignore` 排除） | `data/processed/` |
| 处理后 / 去标识化 / 模拟数据 | `data/processed/<topic>-v<N>/` | 仓库根目录 |
| 公开数据集工作簿（Kaggle 等第三方来源） | `data/public-research-workbooks/` | `data/processed/` |
| 报告、演示、交付通用素材 | `assets/` | `design/exports/` |
| 一次性分析产物、外部生成文档（docx 等） | `artifacts/` + 必须登记在索引中 | 仓库根目录 |
| 应用代码、运行时静态资源 | `src/`、`public/` | `docs/` |

补充规则：

- `dist/`、`node_modules/`、`.DS_Store`、`coverage/` 永不提交。
- 同一份文件只存一处；需要引用时用相对链接，不复制副本。
- 任何新归档目录都必须在其**父级 README 的“已归档”表格中登记**，否则视为未归档。

## 2. 通用命名规则

1. **字符集**：新文件一律使用 ASCII 小写 kebab-case。禁止空格、中文、`·`、括号、大写字母、`&`。
2. **日期**：归档目录与快照文件以 `YYYY-MM-DD` 开头，日期是**归档日期**，不是设计更新日期；两者都写进 README 的日期表。
3. **版本**：使用 `v<N>`（从 v1 起），目录中 `v<N>` 放在末尾；禁止 `final`、`latest`、`new`、`old`、`copy`、`最终版`。
4. **禁止覆盖**：新版本 = 新日期目录或新版本号目录，不覆盖旧归档、不就地修改历史文件。
5. **唯一例外**：来源原始文件名必须保留时（问卷 PDF/DOCX、用户提供的 `index.html`、外部 docx），保留原名，但需加版本前缀并在对应 README 中记录“原文件名 → 归档路径”映射。
6. **大小写敏感**：文件名全小写，扩展名小写（`.png`、`.md`、`.csv`）。

## 3. 设计归档（`design/exports/`）

目录格式：

```text
design/exports/<YYYY-MM-DD>-<product>-v<N>/
```

示例：`design/exports/2026-11-28-nutripal-v3/`

必备内容：

| 文件 | 要求 |
| --- | --- |
| `README.md` | 中文说明：来源（Figma 文件键、节点 ID、链接）、日期表、文件清单、画板索引、验证结果 |
| `README.en.md` | 英文版本，与中文页顶部互链 |
| `screens/` | 原始导出截图，按第 3.1 节命名 |
| `screens-gallery.png` | 默认字号总览；变体用 `screens-gallery-<state>.png` |
| `frames.json` | 画板 ID、尺寸、变体与截图路径 |
| `checksums.sha256` | 全部归档文件的 SHA-256 |
| `.gitattributes` | `*.md`、`frames.json`、`checksums.sha256` 设 `text eol=lf` |

### 3.1 截图命名

```text
F<NN>[<letter>]-<kebab-描述>[-large-text].png
```

- 界面编号沿用设计稿：`F01`–`F06`、`F03b`、`F07a`–`F07l`、`me`。
- 示例：`F01-preferences.png`、`F01-preferences-large-text.png`、`F03b-shopping-list.png`、`F07a-lower-calories-520.png`、`me-profile-settings.png`。
- 同一界面的状态差异写在描述里（`-browse`、`-preview`、`-applied-400`、`-no-goal`），不要把数值或颜色塞进目录名。
- 组件与标签截图：`components.png`、`F01-label.png`、`header.png`。

### 3.2 索引与一致性

- 新增归档后，必须同时更新 `design/exports/README.md` **和** `design/exports/README.en.md` 的“已归档”列表。
- 归档目录内**禁止**出现草稿（`draft-`、`wip-`、`tmp-`）；评审稿放独立日期目录。
- 校验命令（在归档目录内）：

```bash
shasum -a 256 -c checksums.sha256
```

## 4. 问卷归档（`docs/02-research/questionnaire/`）

- 当前有效版本直接放在 `source/` 根目录：`nutripal-questionnaire-v3-cn.docx` + 同名 `.md` 转录。
- 历史版本放 `source/history/`，保留 `V<N>-` 前缀；品牌名统一时在 source/README.md 登记原归档名与新路径，例如 `V2-nutripal-questionnaire-cn.docx`。
- `source/README.md` 必须维护版本表：编号 | 原文件链接 | 题数 | SHA-256 | 用途。
- 每份原始件都需三项元数据：SHA-256、导入日期、可搜索转录（`.md` 或 `.txt`）。
- 含内部修订说明的合并 DOCX 不得直接分发；参与者版另存为 `questionnaire-v<N>-participant.md`，修订说明另存为 `questionnaire-v<N>-design-report.md`。
- 问卷结果（模拟或真实）放 `data/processed/questionnaire-v<N>/`，不得放回 `docs/`。

## 5. 数据归档（`data/`）

目录格式：`data/processed/<topic>-v<N>/`（示例：`data/processed/questionnaire-v3/`）。

必备内容：

| 文件 | 要求 |
| --- | --- |
| `README.md` | 来源、数据性质、生成/收集日期、字段说明、校验结果 |
| `checksums.sha256` | 每个数据文件的 SHA-256 |
| `validation.json` | 结构化校验结果（行数、唯一 ID、跳题、多选计数等） |
| `summary.md` | 人类可读的统计速览 |

数据文件命名：`<topic>-v<N>-<purpose>.<ext>`，示例 `questionnaire-v3-responses.csv`。既有下划线 / PascalCase 文件保留原名，但必须在 README 文件表中登记。

硬性要求：

- **模拟或 AI 生成数据**：README 第一行必须标注“非真实数据”，且不得与真实参与者数据放在同一目录。
- `data/raw/` 默认不提交；需要共享时先去除可识别信息，再移入 `data/processed/`。
- 第三方公开数据集（Kaggle、TheMealDB 等）：放 `data/public-research-workbooks/` 或 `data/processed/<topic>/`，README 必须写明来源链接、获取日期、许可、SHA-256；**不得只有文件名清单**。
- 单个文件超过 20 MB：先询问再提交；若外部托管，README 记录下载链接 + SHA-256 + 获取日期。
- 运行时使用的数据集（如 `src/data/recipe-catalog.json`）在 `data/processed/**/README.md` 中登记两个位置，避免双份副本。

## 6. 文档与索引命名

- 会议记录：`docs/06-meetings/meeting-NN-<slug>.md`（NN 两位，从 01 起）。
- 交付报告：`docs/08-delivery/v<N.N>-change-report.md`（+ `.en.md`）。
- 源快照：`docs/00-source/google-doc-snapshot-YYYY-MM-DD[-v<N>].md`；源文档更新时**新增**快照，不覆盖旧快照。
- 双语规则：中文为默认文件名 `<name>.md`，英文为 `<name>.en.md`；`docs/03-design/`、`docs/04-engineering/`、`design/` 下必须成对存在并互链。其他目录新增英文版时同样使用 `.en.md`。
- 状态标签沿用 `docs/README.md` 词表（`已决策`、`已成稿`、`要求已记录`、`待确认`、`待开始`、`待调研`），不新造标签。
- `artifacts/` 文件：`<Product>_<ArtifactType>_<YYYY-MM-DD>.<ext>`；若必须保留中文原文件名，则必须在 `artifacts/README.md` 或 `docs/08-delivery/` 索引中登记用途、来源和日期。
- 任何新目录都要在 `README.md` 的目录结构（或 `docs/README.md` 的目录表）中出现。

## 7. 历史例外：这些文件不得“顺手”重命名

| 路径 | 原因 |
| --- | --- |
| `design/exports/2026-11-28-nutripal-v3/screens/*.png` | 使用 Figma 原生导出名（含空格与 `·`），已被 v3 README 与 `checksums.sha256` 固化 |
| `design/exports/2026-11-28-nutripal-v3/screens/F07l-no-suitable-swaps.png` | 与同目录命名风格混用，属已发布归档 |
| `design/exports/2026-11-24-nutripal/index.html` | 用户提供的自包含导出，需与哈希一致 |
| `docs/02-research/questionnaire/source/history/V0-*.pdf`、`V1-*.pdf` | 来源原始文件名含中文，版本语义由前缀承担 |
| `artifacts/*.docx` | 中文名文件已对外流转 |
| `data/processed/questionnaire-v3/Nourish_V3_100_Simulated_Responses_EN.*` | 已写入校验和与归档 README |

若确需统一这些文件：一次性提交“改名 + 更新所有链接 + 重新生成 `checksums.sha256` + 更新 `frames.json`”，不得分批改名。

## 8. 归档检查清单

提交任何归档前逐项确认：

- [ ] 位置符合第 1 节，没有第二份副本。
- [ ] 文件名符合第 2 节（或属于第 7 节例外）。
- [ ] `README.md` 与 `README.en.md` 存在、互链、含来源与日期表。
- [ ] `checksums.sha256` 已生成，且 `shasum -a 256 -c checksums.sha256` 通过。
- [ ] 父级 README 的“已归档”列表已新增条目。
- [ ] 根 `README.md` 的项目快照与 `ROADMAP.md` 是否需要同步。
- [ ] 无 PII、无 `dist/`、无 `node_modules/`、无 `.DS_Store`、无未说明的大文件。
- [ ] 模拟数据已标注“非真实数据”。

## 9. 归档流程

1. 建目录，先写 `README.md` / `README.en.md`（来源、日期、范围）。
2. 导出文件，按第 3–6 节命名。
3. 生成并验证 `checksums.sha256`。
4. 更新父级索引（`design/exports/README.md`、`data/processed/README.md`、`docs/06-meetings/README.md` 等）。
5. 若阶段发生变化，更新 `README.md` 项目快照与 `ROADMAP.md`。
6. 提交信息格式：`docs: archive <what> <YYYY-MM-DD>`，或在正文说明归档路径。

## 10. Pull Request 规范

### 10.1 分支与标题

- 禁止直接向 `main` 推送；所有改动走分支 + PR。
- 分支名：`<type>/<kebab-slug>`，`type` 取 `docs`、`design`、`data`、`feat`、`fix`、`chore`、`ci`、`archive`。示例：`docs/pr-conventions`、`archive/2026-11-28-nutripal-v3`、`fix/f07-swap-undo`。
- PR 标题：`<type>: <一句话中文摘要>`，与 squash 后的提交标题一致。
- 一个 PR 只做一件事：功能、重构、归档与格式整理不混在同一 PR；改动超过约 400 行或跨 3 个以上顶层目录时先拆分。

### 10.2 PR 必须包含的内容

统一使用 [`.github/pull_request_template.md`](.github/pull_request_template.md)；不适用的段落整段删除，**不要留空占位或 TODO**。

| 段落 | 必须写什么 |
| --- | --- |
| 关联 | 任务看板 ID（如 R-10、D-13）、问题编号（如 Q-01）、会议记录或研究来源链接；没有对应条目时说明出处 |
| 目的 | 为什么做这个改动、解决哪个问题、依据是什么。只写“按要求修改”视为不合格 |
| 变更清单 | 逐条列出改动的文件/目录及作用，使用仓库相对路径 |
| 验证 | 实际执行的命令与结果：`npm test`、`npm run lint`、`npm run build`、`shasum -a 256 -c checksums.sha256`、相对链接自检；不适用时写“不适用”并说明理由 |
| 影响与回滚 | 影响哪些页面、归档或数据；出问题时如何回滚（revert 提交或恢复哪个文件） |
| 范围外 | 明确不包含的内容与已知限制，防止评审者误判覆盖范围 |
| 截图 | UI、布局或设计归档改动必须附改前/改后截图或录屏 |

### 10.3 如何描述

1. 第一段回答“为什么”，第二段起才写“改了什么”；先给结论，再给细节。
2. 每条结论都能被文件或命令验证；引用规范时写 `AGENTS.md` 第 N 节，不重复抄规则原文。
3. 归档类 PR 必须贴出 `shasum -a 256 -c checksums.sha256` 的通过输出，否则视为未验证。
4. 禁止“优化了一些”“完善了细节”这类无法核对的表述；每条改动都要能对应到文件或截图。
5. 中文为默认语言；改动英文文档时，在描述中给出对应英文标题，便于双语索引同步。

### 10.4 如何回复评审

1. **每条评论都要回复**，二选一：`已修改（commit 短哈希 + 文件路径）` 或 `不修改（理由 + 依据链接）`。
2. 只回复“改好了”不算完成；必须指出改了哪个文件、哪一处、哪个提交。
3. 作者 resolve 自己发起的讨论线；评审者的评论由评审者 resolve，作者不要自行关闭。
4. 评审通过后不再 force-push 该分支；确需整理历史时先在 PR 里说明并重新请求评审。
5. 意见无法达成一致时：把分歧写进 PR 描述的“待决”段落，交任务负责人或下次会议裁决，不在评论区反复拉锯。
6. 评审意见与规范冲突时以 `AGENTS.md` 为准；若规范本身有问题，另开 PR 修改规范，不在功能 PR 里夹带。

### 10.5 合并门槛

- CI 三项（`lint`、`test`、`build`）全绿；纯文档改动至少通过相对链接自检与 `checksums.sha256` 校验。
- 至少一名非作者成员 approve；涉及研究数据或伦理时增加数据负责人审核。
- 归档 PR 已完成第 8 节检查清单，且父级索引已更新。
- 合并方式：squash merge，提交标题沿用 PR 标题；合并后同步任务看板，阶段变化时同步 `ROADMAP.md`。

## 11. 变更记录

| 日期 | 变更 |
| --- | --- |
| 2026-11-30 | 首次建立：明确目录职责、通用命名、设计/问卷/数据归档必备文件、历史例外与检查清单 |
| 2026-11-30 | 新增第 10 节 Pull Request 规范：分支与标题、必填内容、描述写法、评审回复与合并门槛 |
