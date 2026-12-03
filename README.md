<p align="center">
  <img src="assets/NutriPal-Icon-Cream.svg" width="128" alt="NutriPal icon" />
</p>

# HCI Design Challenge — Healthy Lifestyle

本仓库基于小组截至 **2026-11-24** 的 [Google Doc 源文档](https://docs.google.com/document/d/1saT3KarlYWZEsDZ_4e_jiKFE5pDmFoJ5wQ47QorzcoU/edit?tab=t.0) 初始化，用于集中管理问题探索、用户研究、原型设计与后续开发资料。

> 当前源文档记录到 **Stage 0 – Problem Exploration**，并已补入第三次会议纪要。2026-11-25 Figma v3 设计基线（最后更新于 2026-11-26）及其 2026-11-28 归档、系统/模块设计基线、V0–V3 问卷和 NutriPal React 原型均已归档；食谱搜索与 F06 AI 识图已接入 Supabase，应用图标已按归档 SVG 更新，最终功能范围、其余真实后端与完整品牌系统仍未确定。

## 项目快照

| 项目 | 当前信息 |
| --- | --- |
| 选题 | Healthy Lifestyle |
| 产品方向 | 基于智能手机的主动式健康管理系统（proactive health management system） |
| 预期用户 | General public |
| 初始研究参与者 | University students |
| 现阶段 | Stage 0；文档、ATDD 与 NutriPal 原型已完成；8 个核心页面、F07a–l 菜谱详情流与 F06 AI 识图已实现，待部署联调、团队走查与用户测试 |
| 产品名称 | NutriPal |
| 最终功能范围 | 未确定，须由问卷、访谈及竞品分析决定；工程文档将其视为设计基线 |
| 技术栈 | 前端 React 19 + Vite 8 + TypeScript 5.9；Supabase 提供只读食谱与 `food-scans` Edge Function；AI 密钥仅存服务端 |
| 源文档快照 | [`docs/00-source/google-doc-snapshot-2026-11-24-v2.md`](docs/00-source/google-doc-snapshot-2026-11-24-v2.md) |
| Figma 设计稿 | [`design/figma/README.md`](design/figma/README.md) |
| 设计归档 | [2026-11-28 v3 归档](design/exports/2026-11-28-nutripal-v3/README.md)（2026-11-25 画板基线，最后更新于 2026-11-26） |
| 用户研究问卷 | [`docs/02-research/questionnaire/questionnaire-v3-participant.md`](docs/02-research/questionnaire/questionnaire-v3-participant.md)（V3 为当前第三版；预测试待完成） |
| 问卷结果 | [V3 问卷结果归档](data/processed/questionnaire-v3/README.md)（2026-11-10～20 线下回收 100 份，匿名聚合；个体记录不入库） |
| 菜谱数据 | Supabase `recipes` 表（91 行，只读 RLS，TheMealDB 元数据）；本地 [Mock 菜谱目录](data/processed/recipe-catalog/README.md) 作为断网兜底 |
| v1.1 变更报告 | [对比 v1.0](docs/08-delivery/v1.1-change-report.md)（已并入 `main`） |
| 系统设计 | [`docs/04-engineering/system-design.md`](docs/04-engineering/system-design.md) |
| 模块设计 | [`docs/04-engineering/module-design.md`](docs/04-engineering/module-design.md) |
| English design docs | [`System Design`](docs/04-engineering/system-design.en.md) · [`Module Design`](docs/04-engineering/module-design.en.md) |
| ATDD 原型脚手架 | [`docs/04-engineering/atdd.md`](docs/04-engineering/atdd.md) · [`src/README.md`](src/README.md) |
| 原型版本 | 1.2.0（`package.json`）；v1.1 变更报告已并入 `main` |
| 路线图 | [`ROADMAP.md`](ROADMAP.md)（R0–R5 阶段、M0–M6 里程碑与阻塞项） |
| 归档规范 | [`AGENTS.md`](AGENTS.md)（归档位置、命名、校验与检查清单） |

## 已经形成的方向性结论

- 在 Healthy Lifestyle 与 Reduce Procrastination 两个候选题中，小组选择 Healthy Lifestyle。
- 产品面向大众，但首轮用户研究聚焦大学生，以便招募和迭代。
- 目标不是单纯提供健康信息，而是研究及时、相关、可控制且尊重隐私的主动式支持。
- 原型以智能手机界面为起点；GPS、天气、通知、用户偏好和食谱 API 属于可行性候选能力，不是已确定需求。
- 首轮原型保留可点击的 Figma 页面流；F06 已额外接入真实拍照与 AI 识图，其他底层数据和外部服务仍按原型边界处理。

## 目录结构

```text
.
├── README.md                          # 项目总览与导航
├── AGENTS.md                          # 归档位置与命名规范（必读）
├── ROADMAP.md                         # 阶段、里程碑与阻塞项
├── docs/
│   ├── 00-source/                     # Google Doc 快照、来源说明与原始截图
│   ├── 01-project-definition/         # 问题背景、选题、目标用户、技术可行性
│   ├── 02-research/                   # 问卷、伦理声明、竞品分析
│   ├── 03-design/                     # 设计方向、Figma 规范与决策记录
│   ├── 04-engineering/                # 技术栈、API 清单与技术决策
│   ├── 05-team/                       # 分工、协作方式与任务看板
│   ├── 06-meetings/                   # 三次会议记录与未决事项
│   ├── 07-evaluation/                 # 用户测试与迭代评估
│   └── 08-delivery/                   # 报告、展示与最终交付索引
├── data/
│   ├── raw/                           # 原始研究数据（默认不提交可识别个人信息）
│   └── processed/                     # 去标识化、整理后的研究数据
├── design/
│   ├── figma/                         # Figma 文件/链接说明与版本记录
│   └── exports/                       # 原型截图、导出稿与评审素材
├── src/                               # React/Vite/TypeScript 原型与 ATDD 验收测试
├── supabase/                          # F06 识图 Edge Function、配额迁移与部署说明
└── assets/                            # 演示、展示与交付通用素材
```

完整目录说明见 [`docs/README.md`](docs/README.md)。

## 运行原型

```bash
npm install
npm run dev
```

验证命令：

```bash
npm test
npm run lint
npm run check:edge
npm run build
```

## 在线原型

- GitHub Pages: <https://surpasshr.github.io/HCI-Design-Challenge/>
- 推送到 `main` 后，`.github/workflows/pages.yml` 会自动构建并部署。
- Pages 构建使用 `VITE_BASE=/HCI-Design-Challenge/`，并生成 SPA 路由回退页 `404.html`。
- Pages 构建会读取仓库 Secrets `VITE_SUPABASE_URL` 与 `VITE_SUPABASE_PUBLISHABLE_KEY`；未配置时食谱搜索自动回退本地 Mock，F06 显示失败态并保留显式演示回退。
- F06 真实识图还要求部署 [`food-scans`](supabase/README.md) Edge Function，并在 Supabase secrets 中配置 OpenAI-compatible 服务。

## 当前存在的问题

以下按原编号保留；`☑` 表示已完成或已固化为历史例外，`☐` 表示仍需处理。

| 完成 | 编号 | 问题 | 证据 | 影响 |
| --- | --- | --- | --- | --- |
| ☑ | Q-01 | 问卷名称已统一 | [版本与改名映射](docs/02-research/questionnaire/source/README.md) | 问卷与原型均使用 NutriPal |
| ☐ | Q-02 | 任务级用户证据仍不足 | V3 线下问卷已回收 100 份并归档匿名聚合（`data/processed/questionnaire-v3/`）；认知预测试（R-10）未开始，尚无任务级可用性测试 | 首轮功能已有问卷依据，但缺任务成功率、用时等可用性证据（R-09） |
| ☐ | Q-03 | 竞品分析未人工核实 | `docs/02-research/competitor-analysis/competitor-matrix.csv` 仍是空模板；[PR #13](https://github.com/SurpassHR/HCI-Design-Challenge/pull/13) 已提供五款 App 的双语评论证据，但尚未解决 README 冲突、未合入 | 不能作为功能取舍的证据；R-06/R-07 仍为「要求已记录」 |
| ☑ | Q-04 | 归档命名三套风格并存（历史例外） | `AGENTS.md` 第 7 节已把 v3 原生文件名列为历史例外；[`design/exports/README.md`](design/exports/README.md) 已废弃 `页面名_状态_YYYY-MM-DD.png` 旧建议 | 已固化，不再作为待修问题或重命名对象 |
| ☐ | Q-05 | 公开研究数据工作簿回到仓库，且部分归档未进索引 | `data/public-research-workbooks/` 再次跟踪 3 个 xlsx；其中 `report research100.xlsx` 与 `data/raw/questionnaire-v3/report research100.xlsx` 的 SHA-256 相同（`ce60c90cc490de6486c591a81c896a65f8c672d9c8a9e0802f748f212257ac91`），含 100 行个体级问卷（提交时间、角色、文化自述、开放题原文）。另有两份 `artifacts/*.docx` 未登记索引 | 违反伦理声明“原始记录不得提交到公开仓库”和 `AGENTS.md` 第 5 节；个体级记录已进入公开仓库，需要从当前树移除并评估历史清理；相关归档不可发现 |
| ☑ | Q-06 | 归档校验已补齐 | [评论数据](data/processed/competitor-reviews/README.md)与[菜谱目录](data/processed/recipe-catalog/README.md)可按清单验证；`shasum -a 256 -c` 通过 | 可核对来源和完整性；不覆盖 `data/public-research-workbooks/` |
| ☐ | Q-07 | 双语覆盖不完整 | 仓库现有 14 个 `.en.md`：`docs/02-research/` 2 份问卷、`docs/03-design/` 5 份、`docs/04-engineering/` 6 份、`docs/08-delivery/` 1 份；`01/05/06/07` 无英文版 | `docs/README.md` 只承诺“设计相关文档”中英；其他目录仍单语，不能按“全部双语”对外描述 |
| ☐ | Q-08 | 评估闭环未建立 | `docs/07-evaluation/README.md` 已披露 90 条模拟反馈并列出 `test-plan` / `sessions` / `findings` 等后续产物，但这些产物尚未创建；D-13 HCI 原则映射仍为「待开始」，团队走查与目标用户测试未完成 | 无真实用户测试证据；Roadmap M4 仍阻塞 |
| ☐ | Q-09 | 无完整后端实现 | 食谱搜索与 F06 AI 代理已接 Supabase；其余数据层仍为 `src/data/*-repository.ts` 本机 Mock，`/api/v1` 仅存在于设计文档 | 食谱和单次识图可跨网络；仍不支持真实账户、跨设备与完整数据合规 |
| ☑ | Q-10 | 文档状态与 git 实际不一致（已修正） | 原写 v1.1 报告「dev 分支待 PR」，实际已并入 `main` | 误导后续判断，其余状态描述需按同一标准复核 |

## 当前待办与决策门槛

1. 完成 V3 的 3–5 人认知预测试，并确定样本与招募安排。
2. 完成经人工核实的竞品分析，并据此确定首轮基础功能。
3. 落实第三次会议决定：梳理交互模糊点、完成 HCI 设计原则映射，并确定具体开发方式。
4. 评审现有可点击流，补充缺失的演示态，并安排用户原型测试。
5. 评审系统设计和模块设计，确认设计缺口与首版 Mock 范围后再进入代码实现。

可执行任务、负责人和原文依据统一记录在 [`docs/05-team/task-board.md`](docs/05-team/task-board.md)；阶段划分、里程碑与阻塞项见 [`ROADMAP.md`](ROADMAP.md)。

## 文档约定

- **来源优先**：`docs/00-source/` 保存只读快照；其他文档是整理稿，不应覆盖原始记录。
- **区分事实与假设**：未在源文档出现的日期、负责人、决策和完成状态不补写；内容用 `待确认`、`待开始` 明确标记。
- **状态含义**：`已决策` 表示小组已明确选择；`已成稿` 表示正文已记录；`要求已记录` 表示只记录了要求或任务；`待确认` 表示无法从源文档确认完成情况。
- **归档规范**：新增、移动或归档任何文件前先读 [`AGENTS.md`](AGENTS.md)；设计归档、问卷版本与数据归档的命名和位置以该文件为准，不再另立规则。
- **隐私**：参与者可识别信息不得进入 Git；原始数据放在 `data/raw/`，该目录默认被忽略。
- **PR 规范**：所有改动走分支 + PR；PR 必填内容、描述写法与评审回复规则见 [`AGENTS.md`](AGENTS.md) 第 10 节，模板为 [`.github/pull_request_template.md`](.github/pull_request_template.md)。
