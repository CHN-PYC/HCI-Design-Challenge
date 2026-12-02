# HCI 设计原则与 NutriPal 的实现映射

**语言：[中文](hci-design-principles.md) | [English](hci-design-principles.en.md)**

## 1. 范围与证据状态

本文基于 [HCI groupwork 原始 Google Docs](https://docs.google.com/document/d/1saT3KarlYWZEsDZ_4e_jiKFE5pDmFoJ5wQ47QorzcoU/edit?tab=t.0) 中的 HCI 原则分析（原整理稿读取于 2026-11-28），结合 NutriPal v1.2（`package.json` 中的版本为 1.2.0）源代码（本次核对的仓库快照：`2c36136f2c5542905bb09851411aaf47c4ecdfcf`）、[Figma 原型规范](figma-spec.md)、[设计决策](design-decisions.md) 与测试定义进行修订。本文不重复项目定义，也不将原始设计建议当作已实现功能。

- **Implemented（已实现）**：在当前 React 原型中有对应界面或交互逻辑；不等于真实后端能力或已证明可用性。
- **Partial（部分实现）**：有对应界面、模拟行为或部分功能，但仍存在明确限制。
- **Proposed（拟议）**：设计或评估建议，未确认实现。
- **Not tested（未验证）**：本文没有对应的真实用户评估结果。下文引用自动化测试定义仅说明断言覆盖范围；本次文档审查未重新执行测试，不声称测试通过。

页面编号沿用 [Figma 原型规范](figma-spec.md)：F01 Dietary & Cultural Preferences；F02 Personalised Meal Recommendations；F03 Practical Meal Planning；F03b Shopping List；F04 Context-Aware Proactive Assistance；F05 Notification Control & Explanation；F06 AI Food Recognition & Calorie Estimation；F07a–l Recipe Detail & Ingredient Swaps；Me Profile & Settings。

## 2. 设计过程原则

### 2.1 Design Thinking（设计思维）与 QOC（Questions, Options, Criteria）

**状态：已实现（Implemented）（设计过程已有记录）；用户需求验证：未验证（Not tested）。**

设计从问题探索而非预设功能开始。小组比较 Healthy Lifestyle 与 Reduce Procrastination，使用 QOC 明确问题、备选方案和评价标准，随后聚焦健康饮食方向。这里的选择记录支持设计取舍的可追溯性，不证明最终产品一定满足用户需求。

证据：[选题与 QOC](../01-project-definition/topic-selection-and-qoc.md)、[背景与依据](../01-project-definition/background-and-rationale.md)、[设计决策](design-decisions.md)。后续应将实际用户研究发现与功能优先级关联，而不是仅展示最终界面。

### 2.2 Early Focus on Users and Tasks — Gould & Lewis（尽早关注用户与任务）

**状态：部分实现（Partial）；用户需求验证：未验证（Not tested）。**

在确定功能之前，应理解用户的饮食选择、预算、时间限制及主动建议接受度。项目已定义大众为预期用户、大学生为首轮研究对象，形成竞品分析材料与 V3 问卷，并于 2026-11-10～20 线下回收 100 份问卷回答（[匿名聚合归档](../02-research/questionnaire/README.md)）。问卷结果可支持需求判断，但不能替代任务级可用性与易学性验证；此前的模拟数据集已移除，不得再作为研究证据引用。

证据：[目标用户](../01-project-definition/target-users.md)、[竞品分析](../02-research/competitor-analysis/README.md)、[V3 问卷](../02-research/questionnaire/questionnaire-v3-participant.md)。后续需用真实研究结果说明哪些需求得到支持、哪些假设需要调整。

### 2.3 Iterative Design — Gould & Lewis（迭代设计：问卷与原型）

**状态：已实现（Implemented）（版本迭代已有记录）；迭代效果：未验证（Not tested）。**

问卷 V3 修订报告记录了对 Russell 问卷错误清单的逐项检查。例如原 Q5 将蔬菜和水果合并，原 Q10 合并认知和使用，原 Q19 捆绑多项能力；V3 删除蔬果频率题、分开认知和使用、删除捆绑式意愿题。原型方面，v1.0 建立偏好、推荐、餐单、采购、主动建议、提醒控制与模拟扫描等核心任务流；v1.1 的变更报告记录了统一视觉规范、F02 搜索、F01 自定义忌口及 Me 全局大字号。v1.2 当前基线进一步呈现 91 道双语 Mock 菜谱、F07 完整替换状态流与响应式布局。这里以版本报告和当前代码为依据，不将当前功能一律归因于某一次发布。版本差异能说明设计被修订，但不能代替真实用户复测，也不意味着每次修改都由用户反馈驱动。

证据：[问卷 V3 修订报告](../02-research/questionnaire/questionnaire-v3-design-report.md)、[v1.1 变更报告](../08-delivery/v1.1-change-report.md)、[当前 Figma 规范](figma-spec.md)。

### 2.4 Design Alternatives（备选方案）与 Decomposition（问题分解）

**状态：部分实现（Partial）；主动建议触发方案的比较与验证：未验证（Not tested）。**

初始选题具有明确的备选方案比较。产品层面，固定时间提醒、用餐计划相关提醒和打开 App 时提示仍属于可比较的候选设计，不应写成已完成的触发实验。当前原型将复杂任务分解为偏好设置（F01）、推荐与搜索（F02）、餐单和采购（F03/F03b）、主动建议与控制（F04/F05）、扫描估算（F06）、菜谱详情和替换（F07）以及个人设置（Me）。这种分解便于独立检查各任务流，但跨模块数据同步仍需单独验证。

证据：[设计决策](design-decisions.md) D-06、D-07、[模块设计](../04-engineering/module-design.md)、[路由实现](../../src/app/AppRouter.tsx)。

### 2.5 Prototyping（原型设计）

**状态：已实现（Implemented）（Figma 与 React 原型）；F06 AI 识图：已接入（Integrated）；其他底层服务：Mock/预留（Mock/reserved）；用户测试：未验证（Not tested）。**

Figma 用于探索页面布局、交互状态和视觉规范；React/Vite/TypeScript 原型用于展示可点击流程、状态变化及数据。两者的用途不同，不能以静态设计稿代替实际交互证据。F06 已通过 Supabase Edge Function 接入真实视觉接口；GPS、天气、推送和完整后端仍为预留或 Mock。

证据：[Figma 规范](figma-spec.md)、[实现一致性审计](figma-implementation-audit.md)、[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)。

## 3. 界面设计原则与实现证据

以下各项的实现状态针对 v1.2 原型。每项的真实用户可用性效果均为 **Not tested**（本文未取得对应实证结果）。

### 3.1 Aesthetic and Minimalist Design — Nielsen（美观且简洁）

**状态：已实现（Implemented）（信息分层）；认知负担改善尚未验证。**

F02 将每日营养摘要、搜索与推荐置于首页，F07 再展示每份营养、食材及烹饪步骤；F03 承担餐单规划，而不是声称首页已显示完整餐单。信息分层旨在避免首页承担所有任务细节。

证据：[HomePage.tsx](../../src/pages/HomePage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)；[验收测试定义](../../src/acceptance/app.acceptance.test.tsx) `opens full recipe details from curated recommendations` 检查从推荐进入详情。后续观察用户能否快速找到搜索和食材信息。

### 3.2 Visibility — Norman（可见性）与 Visibility of System Status — Nielsen（系统状态可见）

**状态：部分实现（Partial）。**

F02 显示每日热量、进度、蛋白质、碳水及脂肪，但当前摘要为预设展示数据，并非实时追踪结果。F05 的开关和选中状态显示当前提醒设置；F07 显示替换方向、应用结果与 Undo；F06 显示份量及估算热量。不同页面的状态有明确显示，但不能据此声称跨页面状态已全面同步。

证据：[HomePage.tsx](../../src/pages/HomePage.tsx)、[NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)、[ScanPage.tsx](../../src/pages/ScanPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)检查 F05 类别开关、F06 份量和 F07 应用反馈。

### 3.3 Consistency — Norman / Shneiderman（一致性）

**状态：已实现（Implemented）（共享视觉和导航规则）。**

原型采用共享样式 token、UI 组件和底部导航，Home、Plan、Me 等主页面遵循统一交互语言；F04 和 F06 采用全屏任务态，按设计不显示主导航。这是有目的的任务差异，不应把所有页面强行做成相同布局。

证据：[tokens.css](../../src/styles/tokens.css)、[components.css](../../src/styles/components.css)、[BottomNav.tsx](../../src/components/BottomNav.tsx)、[Figma 规范](figma-spec.md)。后续走查同类控件的名称、选中态和返回行为。

### 3.4 Affordance — Norman（示能性）

**状态：部分实现（Partial）。**

F02 使用可输入的搜索框与可点击快捷词，F05 使用带选中状态的设置控件，F06 使用加减按钮调整份量。控件外观与可执行动作相对应，有助于用户判断如何操作。不过 F06 的 `Not right? Edit dish` 与闪光灯按钮尚无对应处理逻辑，属于界面占位，不应作为完整交互的证据。

证据：[HomePage.tsx](../../src/pages/HomePage.tsx)、[NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx)、[ScanPage.tsx](../../src/pages/ScanPage.tsx)。后续需检查首次使用者是否能辨认控件，以及是否误以为占位按钮可用。

### 3.5 Feedback — Norman（反馈）

**状态：已实现（Implemented）（指定原型交互）；其他反馈：部分实现（Partial）。**

F07 应用低热量替换后显示 `Swap applied`、更新后的菜名、热量、食材和步骤，并提供 Undo。验收断言检查 Mapo Tofu & Brown Rice 替换为 Mapo Tofu & Cauliflower Rice 后显示 400 kcal。F07 也支持高热量方向，将糙米饭替换为蛋炒饭（610 kcal），原菜谱为 520 kcal。F03 换餐与重生成显示状态文字，但使用预设替代餐食，不是实际预算优化。F03b 勾选采购项并显示分享状态（设备支持 Web Share 时调用分享；否则仅显示准备复制的提示）。F06 份量增加时热量和营养数值随之变化；Log to Dinner 当前只导航到 Home，不写入真实营养记录。F01 保存后导航到 Home 或 Me，但不能将导航写成独立的保存成功提示；F05 Snooze 的界面状态也不代表真实推送已重新调度；提醒评价按钮显示感谢文字，但未证明反馈被用于真实推荐学习。

证据：[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)、[PlanPage.tsx](../../src/pages/PlanPage.tsx)、[ScanPage.tsx](../../src/pages/ScanPage.tsx)、[PreferencesPage.tsx](../../src/pages/PreferencesPage.tsx)、[ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx)、[NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)中的 `previews and applies the lower-calorie Mapo swap with undo`、`supports higher swaps and dismissed suggestions` 与 `renders F06, updates the portion and logs the meal` 分别断言替换反馈、菜谱变化与份量变化；最后一项的日志操作只断言返回首页。原菜谱及两个热量方向另见[菜谱详情测试](../../src/test/recipe-details.test.ts)。

### 3.6 Match Between System and the Real World — Nielsen（符合现实世界）与 Mapping — Norman（映射）

**状态：已实现（Implemented）（指定任务）；跨模块映射：部分实现（Partial）。**

F03 采用日期和餐次组织餐单，换餐状态以日期与餐次索引记录；F03b 使用采购食材和勾选状态，并展示预设采购预算；F03 可切换日期、勾选现有食材、换餐及重生成，但这些界面状态不证明购物清单会实时同步。F06 使用份量、克和 kcal 等常见单位，份量控件与估算数值直接对应。F07 替换后更新同一道菜的食材及烹饪步骤，使操作和结果保持一致。F07 当前替换状态只在详情页内维护，不代表 F03 餐单、购物清单或 F02 营养摘要已同步更新。

证据：[PlanPage.tsx](../../src/pages/PlanPage.tsx)、[ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx)、[ScanPage.tsx](../../src/pages/ScanPage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)检查 F03/F03b 页面、采购项勾选和 F07 食材/步骤变化。

### 3.7 Error Prevention — Nielsen（错误预防）与 Constraints — Norman（约束）

**状态：部分实现（Partial）。**

F06 份量通过加减控件限制在 1–5，避免负数和超出该演示范围的输入。F07 在未选择有效替换项时禁用 Apply swap；无热量目标时不默认选择方向，并禁用 View swaps 直至用户选择方向；对于设置 Egg 忌口的用户，过滤含蛋替换项，并在无适合高热量替换时显示空状态。该规则仅证明当前 Mock 菜谱和已编码约束的行为，不保证所有菜谱、过敏原或交叉污染安全。负数预算验证仍为拟议检查，不作为已实现功能。

证据：[ScanPage.tsx](../../src/pages/ScanPage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)、[recipe-details.test.ts](../../src/test/recipe-details.test.ts)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)中的 `filters egg-based swaps by dietary preference` 检查过滤、无适合选项与禁用应用按钮；`shows the no-calorie-goal recipe state` 检查未选择方向及禁用 View swaps。

### 3.8 Recognition Rather Than Recall — Nielsen（识别优于回忆）

**状态：已实现（Implemented）（搜索和可见选项）；自动补全：拟议（Proposed）。**

F02 提供 Try 快捷词、可见推荐、搜索结果、近似匹配和无精确匹配时的建议菜谱。91 道 Mock 菜谱支持中英文、多词和部分拼写容错；用户无需准确记住完整菜名。当前实现是查询后展示匹配结果，不是输入框自动补全。F07 通过可见的替换选项和预览降低记忆食材替换信息的要求。

证据：[HomePage.tsx](../../src/pages/HomePage.tsx)、[recipe-search.test.ts](../../src/test/recipe-search.test.ts)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx) `searches the mock Supabase recipe database with multiple queries` 包含 tofu、pasta、tou、无匹配和 Sushi 快捷词。

### 3.9 User Control and Freedom — Nielsen（用户控制与自由）

**状态：部分实现（Partial）。**

F01 支持选择菜系、饮食方式及自定义忌口，并保存到本地用户偏好；Me 可重新进入偏好编辑。F03 支持日期选择、食材选择、换餐和重生成等原型控制。F04 的 Cook this 导航到 Plan，Other ideas 切换建议，Not now 返回 Home；F05 提供主动建议总开关、Snooze、频率及类别设置，并展示上一条建议的解释。F07 可以隐藏建议、选择替换方向、关闭替换面板或撤销应用结果。F02 的 Why this? 展示推荐理由，F04 提供情境标签与解释入口，F05 展示上一条建议的原因。这些解释帮助用户理解并决定是否接受建议，但属于预设演示内容，并不证明真实情境推断或推荐算法的可解释性。F04/F05 展示的是模拟情境及界面控制，F05 设置使用组件内状态，不代表系统已实现持久化提醒策略、真实情境检测或后台推送调度。

证据：[PreferencesPage.tsx](../../src/pages/PreferencesPage.tsx)、[ProfileProvider.tsx](../../src/app/ProfileProvider.tsx)、[PlanPage.tsx](../../src/pages/PlanPage.tsx)、[HomePage.tsx](../../src/pages/HomePage.tsx)、[NudgePreviewPage.tsx](../../src/pages/NudgePreviewPage.tsx)、[NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)中的 `renders F01 without simulated device chrome and adds a custom avoidance` 和 `persists preferences and restores the F02 home design` 检查自定义忌口与偏好持久化；F04/F05 测试检查控件存在及类别切换，F07 测试检查建议隐藏和撤销。

### 3.10 Error Recovery — Nielsen（错误恢复）

**状态：部分实现（Partial）；F06 外部 AI 错误重试：已实现（Implemented）；菜品识别纠错：拟议（Proposed）。**

F02 搜索无精确匹配时展示建议，查询异常时显示错误提示，用户可通过 Show all recipes 清空查询回到菜谱列表。F07 详情加载异常时提供返回 Home 的操作。F06 已处理权限、无食物、超时、限流和无效 AI 响应，并可重试或重拍；编辑菜品仍只有界面提示，没有纠错处理逻辑。

证据：[HomePage.tsx](../../src/pages/HomePage.tsx)、[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)、[ScanPage.tsx](../../src/pages/ScanPage.tsx)。现有[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)覆盖搜索建议、F06 拒绝/失败/无食物状态和显式演示回退；真实 Supabase/模型故障与跨设备恢复仍需联调。

### 3.11 Permit Easy Reversal of Actions — Shneiderman（允许轻松撤销操作）

**状态：已实现（Implemented）（F07 指定流程）；全局撤销：拟议（Proposed）。**

F07 的 Mapo Tofu 替换流程提供 Undo，清除当前已应用替换并恢复原菜谱。F03b 采购项可再次点击取消勾选。当前并没有证据表明误删餐单可通过全局 Undo 恢复，不能将该建议写成现有功能。

证据：[RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx)、[ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx) `previews and applies the lower-calorie Mapo swap with undo` 明确检查原菜名恢复。

### 3.12 Universal Usability and Accessibility — Shneiderman / WCAG（通用可用性与无障碍）

**状态：部分实现（Partial）；WCAG 符合性：未验证（Not tested）。**

Me 提供中英文切换及全局 Large text 设置；大字号通过显示偏好和样式 token 实现并持久化，页面采用响应式布局。部分控件具有可访问名称、选中状态及语义角色。这些是具体无障碍设计措施，而非完整 WCAG 合规证明。当前 Figma 规范明确限制移动端双指缩放，因此仍需评估缩放限制、键盘焦点、屏幕阅读器、颜色对比及更大字号下的布局。

证据：[MePage.tsx](../../src/pages/MePage.tsx)、[DisplayPreferencesProvider.tsx](../../src/app/DisplayPreferencesProvider.tsx)、[responsive.css](../../src/styles/responsive.css)、[large-text-css.test.ts](../../src/test/large-text-css.test.ts)。[验收测试定义](../../src/acceptance/app.acceptance.test.tsx)包含大字号偏好持久化与语言切换。

## 4. Usability Goals 与 Empirical Measurement（可用性目标与实证测量）

**状态：拟议（Proposed）；真实用户评估：未验证（Not tested）。**

自动化验收测试验证特定交互断言，不能代替 Gould & Lewis 所强调的实证测量。以下为建议的任务和指标，不是已完成的实验结果。具体招募、伦理与记录方式应与[评估目录](../07-evaluation/README.md)协调。

| 评价维度 | 建议任务 | 建议记录 |
| --- | --- | --- |
| Effectiveness（有效性） | F02 搜索菜谱并打开 F07；在 Egg 忌口情境下选择可用替换 | 任务完成率、错误选择、是否需要帮助 |
| Efficiency（效率） | F02 查找菜谱、F03 找到购物清单 | 完成时间、操作次数、回退次数 |
| Safety（安全性） | F06 阅读 AI 识别与估算结果；F07 理解过滤范围 | 是否误认为数值精确或过滤能保证过敏安全 |
| Learnability（易学性） | 首次使用 F04/F05，解释并关闭或推迟建议 | 首次成功率、犹豫点、求助次数 |
| Satisfaction（满意度，补充评价维度） | 完成上述任务后评价控制感与易用性 | 简短量表与开放反馈 |

## 5. 从原则到设计证据的追踪示例

| 设计问题或风险 | HCI 原则 | 当前原型设计 | 已有证据与待验证事项 |
| --- | --- | --- | --- |
| 用户不记得完整菜名 | Recognition rather than recall | F02 快捷词、近似匹配和建议结果 | 搜索测试定义；待观察真实搜索成功率 |
| 用户可能误选食材替换 | Constraints / Error prevention | F07 未选择时禁用 Apply；Egg 过滤与无适合选项状态 | F07 过滤测试定义；待验证用户是否理解限制 |
| 用户担心替换后无法恢复 | Feedback / Easy reversal | F07 应用反馈与 Undo | 应用/撤销测试定义；待观察用户能否独立撤销 |
| 主动建议可能造成干扰 | User control and freedom | F04 Not now；F05 频率和 Snooze 控件 | 控件与类别切换测试定义；真实触发时机和接受度待验证 |
| 营养估算可能被误认为精确 | Visibility / Safety | F06 AI 来源、置信度、份量控制与核对提示 | 份量测试定义；模型置信度不是经校准的识别准确率，待验证理解 |

这里的设计问题是原则分析中的风险或假设，并非已经观察到的用户问题。后续应以真实研究和测试记录补全“问题 → 原则 → 决策 → 原型变化 → 评估 → 再迭代”的证据链。

## 6. 证据入口与限制

- [自动化验收测试定义](../../src/acceptance/app.acceptance.test.tsx)：F01 偏好、F02 搜索、F03/F03b、F04/F05、F06、F07、语言及大字号等。
- [菜谱搜索测试](../../src/test/recipe-search.test.ts)、[菜谱详情测试](../../src/test/recipe-details.test.ts)、[烹饪步骤测试](../../src/test/recipe-steps.test.ts)、[大字号 CSS 测试](../../src/test/large-text-css.test.ts)。
- [Figma 设计归档](../../design/exports/2026-11-25-nutripal-v2/README.md)、[设计决策记录](design-decisions.md)、[评估与迭代](../07-evaluation/README.md)。

本文仅进行文档、源代码和测试定义的静态核对；没有执行用户测试。F06 的真实 AI 识别已接入代码，但模型准确性、真实设备权限差异和网络故障表现仍需测试；真实通知、菜品纠错、完整过敏安全验证、跨模块食材替换同步和 WCAG 合规性不属于本文已验证成果。主汇报应分别陈述实际原型行为、设计理由、测试覆盖与尚待验证的限制。
