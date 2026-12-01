# NutriPal 答辩 PPT 大纲与小组分工

- 目标页数：**103 页**，符合课程 50–120 页要求。
- 展示语言：英文幻灯片，中文说明如下。
- 当前阶段：**仅大纲与分工，尚未制作 PPT**。
- 叙事主线：问题证据 → 用户研究 → 综合与构思 → Lo-fi 迭代 → 技术与实现 → Hi-fi 系统 → 评估 → 反思。

## 组内分工

仓库记录了 Shi Yang、Yichen Pan、Hu Gaotuan 的部分具体工作；其余章节负责人属于本次展示制作建议，不冒充历史事实。

| 成员 | 负责章节 | 制作任务 | 页数 |
|---|---|---|---:|
| Weiyue Zhang | 开场、Week 4、Week 5 研究背景 | 问题定义、公共健康证据、竞品评论分析 | 18 + 共享 8 |
| Shi Yang | Week 5 问卷、Week 10 评估 | 问卷结构、伦理、模拟数据边界、评估计划 | 15 |
| Jiang Yicheng | Week 6、Week 7 | 人物卡、场景、旅程、QOC、Lo-fi 发现、设计原则 | 18 |
| Hu Gaotuan | Week 8、Week 9 技术与 F07 | 信息架构、数据模型、系统架构、搜索、F07、测试 | 22 |
| Yichen Pan | Week 9 视觉、Week 10–11 | 视觉系统、页面实现、可访问性、Poster/Viva 结构 | 22 |

共享页包括封面、项目总览、团队、课程时间线、结论和 Q&A。

## 课程周映射

| 课程周 | 课程活动 | PPT 对应章节 | 页码 |
|---|---|---|---|
| Week 4 | Group formation | 领域选择与 QOC | 9–15 |
| Week 5 | 问卷、Pilot、竞品研究 | 公共证据、评论分析、V3 问卷与模拟数据 | 16–36 |
| Week 6 | 用户研究综合 | 人物卡、场景、旅程、设计原则 | 37–49 |
| Week 7 | Lo-fi 草图与反馈 | 首版页面、走查发现、结构调整 | 50–59 |
| Week 8 | Alternatives 与实现细节 | 替代方案、范围、信息架构、领域模型 | 60–70 |
| Week 9 | Hi-fi 原型与技术实现 | 视觉系统、F01–F07、响应式、架构与测试 | 71–91 |
| Week 10 | 最终系统与用户评估 | 评估计划、修复、限制、下一步 | 92–100 |
| Week 11 | Poster session 与 Viva | Poster/Viva 结构 | 101 |
| 收束 | 结论与答辩 | 核心贡献与 Discussion | 102–103 |

## 逐页大纲

### Opening：开场与总览（1–8）

1. **NutriPal**｜HCI DESIGN CHALLENGE｜A proactive healthy eating prototype, from research to a tested interaction system｜All
2. **The project in four numbers**｜关键数字：8 + 12 core screens and F07 states；91 recipes in the search catalogue；3 released product versions；25 automated tests in v1.2｜All
3. **The health problem is broad, but the moment of choice is personal**｜数据点：1.8B adults do not meet recommended activity levels；29% UK adults eat five fruit and vegetable portions daily；25% of 16–24 year olds meet the five-a-day target｜Weiyue Zhang
4. **Presentation route**｜按 Week 4 至 Week 11 展示研究、设计、实现和评估｜All
5. **Five members, one shared product story**｜五位成员的章节分工与已记录贡献｜All
6. **Evidence base and what each source can support**｜表格：Evidence / What it contributes / Limit；4 行｜Weiyue Zhang
7. **The repository maps to the challenge schedule**｜Week 4–11 课程安排、活动与归档产出映射｜All
8. **What the final system contains**｜展示：v1.2 implementation overview, eight core screens plus the F07 recipe detail flow｜Hu Gaotuan

### Week 4：领域选择（9–15）

9. **Choosing a problem worth designing for**｜Group formation, domain selection and the first research frame｜Weiyue Zhang
10. **Five members formed a product team around daily health**｜Self-selected group of five, working across research, design, engineering and delivery.；A shared repository holds bilingual research, design and engineering records.；Decisions were reviewed as a group before implementation.；The working pattern combined parallel work with whole-team critique.｜All
11. **Two project directions entered the initial comparison**｜表格：Direction / User value / Risk；2 行｜Weiyue Zhang
12. **Healthy lifestyle offered a clearer route to useful proactive support**｜The team selected healthy lifestyle because everyday food decisions combine personal context, external data and a meaningful role for user control.｜Weiyue Zhang
13. **Target users were defined at three levels**｜表格：Level / User group / Role in the project；3 行｜Weiyue Zhang
14. **The first problem statement stayed deliberately open**｜How can a proactive mobile system help people make healthier everyday food decisions without creating more friction?｜Weiyue Zhang
15. **Four research questions framed the next stage**｜Which everyday food decisions create the most friction?；What context makes a proactive message welcome rather than intrusive?；How much control do users need over goals, prompts and data?；Which information is trustworthy enough to support a decision?｜Shi Yang

### Week 5：研究基础（16–36）

16. **Building a research base before features**｜Public evidence, app reviews and questionnaire design｜Shi Yang
17. **The research plan combined three evidence streams**｜表格：Stream / Method / Status；3 行｜Shi Yang
18. **Population evidence established relevance, not a product requirement**｜数据点：31% of adults worldwide do not meet activity guidance；29% of UK adults report five-a-day consumption；25% of UK 16–24 year olds report five-a-day consumption｜Weiyue Zhang
19. **Time pressure is a stronger barrier than missing information**｜A systematic review of 39 studies and 17,771 participants found that time, especially academic demand, shapes whether university students can act on health intentions.｜Weiyue Zhang
20. **The review corpus offered a concrete account of existing app failures**｜39,192 public reviews across five nutrition apps；The sample covers Cronometer, FatSecret and three comparable products. A stratified 30-review sample preserves positive and negative experiences.｜Weiyue Zhang
21. **Goal and search language appears most often in review text**｜展示：Keyword-level counts across the full review corpus. Counts describe mentions, not satisfaction.｜Weiyue Zhang
22. **The stratified review sample shows six recurring experience themes**｜展示：Thirty reviews balanced across ratings. Counts describe this sample only.｜Weiyue Zhang
23. **Goals must remain the user’s goals**｜I was trying to eat better, but the app created goals I had little control over. It became counterproductive and I stopped using it.（Review R01, Cronometer）｜Weiyue Zhang
24. **Search breaks at the moment of need**｜Users expect to look up a food or dish without account friction.；Search can fail when language, local dish names or word order differ.；A correct result also needs a clear portion and unit.；These findings supported decision-first search and recipe detail.｜Weiyue Zhang
25. **Unclear portions erase trust in otherwise useful tracking**｜I could not change the measurement to match what I actually used, so I could not use the app.（Review R10, FatSecret）｜Weiyue Zhang
26. **Reminders need more control than a binary on and off**｜Low-star mentions of reminders make up 34.2% of reminder-related reviews.；Users ask to postpone, change timing or close one category.；An explanation helps only when the next state remains predictable.；The prototype therefore treats snooze and explanation as first-class actions.｜Weiyue Zhang
27. **Trust is shaped by friction before intelligence**｜表格：Observed friction / Design implication；4 行｜Weiyue Zhang
28. **Review evidence has clear limits**｜Reviews describe other products, not NutriPal usability.；Keyword counts include praise and criticism.；The 30-review sample supports theme discovery, not prevalence.；Student personas are design constructs informed by public comments.｜Weiyue Zhang
29. **The questionnaire focused on decisions rather than feature polling**｜Establish context without collecting unnecessary identity data.；Describe recent food behaviour and actual difficulties.；Test notification timing, uncertainty and control preferences.；Use open text only as optional context.｜Shi Yang
30. **NutriPal V3 contains 21 questions across six modules**｜表格：Module / Question range / Purpose；6 行｜Shi Yang
31. **Ethics shaped what the research would collect**｜Adults only, with a clear opt-out.；No direct identifiers in repository data.；Culture is optional and never combined with small-group reporting.；Raw materials remain outside Git; only anonymised summaries are archived.｜Shi Yang
32. **The questionnaire was revised against 12 common errors**｜表格：Issue / Change；4 行｜Shi Yang
33. **The 100 archived responses are synthetic data**｜The workbook identifies all 100 records as AI-generated simulated responses. They test question flow, multi-select counting and export format. They do not describe real people.｜Shi Yang
34. **Simulated file: decision difficulty leads reported food problems**｜图表：Decide what to eat / Culture or restriction / Budget / Time / Fit goals / Stick to plan；Synthetic data. Counts only describe the 100 AI-generated rows, not a population.｜Shi Yang
35. **Simulated file: filtering and planning attract the strongest interest**｜图表：Filter meals / Plan around context / Explain reasons / Prompt at right time / Manual correction / Goal-based picks；Synthetic data. Do not treat these counts as validation or priority evidence.｜Shi Yang
36. **Evidence produced five design opportunities**｜表格：Problem / Opportunity / Prototype response；5 行｜Shi Yang

### Week 6：综合与构思（37–49）

37. **Turning friction into personas and scenarios**｜Synthesis, design principles and the first ideation pass｜Jiang Yicheng
38. **Three behaviour moments shaped the concept**｜Decide what to eat when time and attention are limited.；Understand the meal when portions or nutrition are uncertain.；Control whether a proactive suggestion should interrupt.｜Jiang Yicheng
39. **Alex needs a quick answer before cooking**｜Alex · quick lookup；I want to know what this meal contains before I commit to cooking it.｜Jiang Yicheng
40. **Sam needs a record that survives real portions**｜Sam · consistent logger；A default serving is rarely the amount I actually ate.｜Jiang Yicheng
41. **Riley needs control over when help appears**｜Riley · independent；Helpful here does not mean helpful every day.｜Jiang Yicheng
42. **The personas differ by trigger, not by demographics**｜表格：Persona / Moment / Design consequence；3 行｜Jiang Yicheng
43. **Scenario Alex: a dinner lookup with a clear endpoint**｜Trigger：Alex finishes class and wants a quick tofu dinner.；Friction：Search results differ by portion and preparation.；Use：Alex opens a recipe and checks ingredients, time and calories.；Success：The result is specific enough to choose or reject.｜Jiang Yicheng
44. **Scenario Sam: a shared meal with a non-default portion**｜Trigger：Dinner ends and Sam wants to log before washing up.；Friction：The app assumes one serving, but Sam ate half a shared dish.；Use：Sam changes the portion and reads the recalculated estimate.；Success：The number explains the portion and can be logged.｜Jiang Yicheng
45. **Scenario Riley: one prompt has to respect future prompts**｜Trigger：A lunch suggestion arrives during a lab session.；Friction：Riley wants less disruption but does not want to disable all nudges.；Use：Riley postpones this prompt and checks the next state.；Success：The system remembers the choice and shows when help returns.｜Jiang Yicheng
46. **The journey map connected decision, execution and control**｜表格：Stage / User question / Design response；4 行｜Jiang Yicheng
47. **Four design principles guided the prototype**｜Decision before data；Control at every interruption；Context over volume；Estimate with honesty｜Jiang Yicheng
48. **QOC framed the central interaction question**｜Question: how should proactive food support enter a person’s day?；Option A: a feed of health content opened on demand.；Option B: frequent prompts driven by sensor events.；Option C: decision support with context and reversible prompts.｜Jiang Yicheng
49. **Decision support offered the best balance of value and control**｜表格：Criterion / Feed first / Prompt first / Decision support；5 行｜Jiang Yicheng

### Week 7：Lo-fi 结构（50–59）

50. **Making the first decisions visible**｜Low-fidelity structure, screen critique and formative changes｜Jiang Yicheng
51. **Lo-fi work tested information order before visual finish**｜Can a new user identify the next action without reading every label?；Does a recommendation explain why it appears?；Can a user find the way back from a deeper task?；Does a second action compete with the primary PATH?｜Jiang Yicheng
52. **The first design hypotheses were explicit**｜表格：Hypothesis / Evidence / Test；3 行｜Jiang Yicheng
53. **Early preference screen: selections were visible but the page was long**｜展示：v1.0 archived screen. Used here as the earliest surviving visual baseline, not a paper sketch.｜Yichen Pan
54. **Early home screen: recommendation first, but no search or detail flow**｜展示：v1.0 archived screen.｜Yichen Pan
55. **Early plan screen: dense controls competed with the meal list**｜展示：v1.0 archived screen.｜Yichen Pan
56. **Early nudge screen: the intervention felt separate from its controls**｜展示：v1.0 archived screen.｜Yichen Pan
57. **Early scan screen: portion control was present but estimate context was weak**｜展示：v1.0 archived screen.｜Yichen Pan
58. **The internal walkthrough identified four recurring risks**｜Different screens used different visual grammars.；Primary and secondary actions often shared the same weight.；A user could enter tasks without a clear path back.；Long forms and dense controls made key choices hard to scan.｜Jiang Yicheng
59. **The next prototype pass resolved the biggest structural issues**｜表格：Issue / Change；4 行｜Jiang Yicheng

### Week 8：替代方案与实现计划（60–70）

60. **Choosing what the prototype should and should not do**｜Alternatives, system boundaries and implementation planning｜Hu Gaotuan
61. **Three design choices defined the prototype**｜表格：Choice / Selected direction / Reason；3 行｜Hu Gaotuan
62. **Tracking-first and guidance-first serve different jobs**｜表格：Model / Strength / Gap；3 行｜Hu Gaotuan
63. **Always-on prompting was rejected for the first system**｜表格：Prompt model / User benefit / Risk；3 行｜Hu Gaotuan
64. **The shopping screen became the missing link between plan and action**｜展示：v1.0 archived shopping screen.｜Yichen Pan
65. **Prototype scope stopped at six core capabilities and a settings hub**｜表格：Module / Included；6 行｜Hu Gaotuan
66. **The first information architecture used one route per core task**｜表格：Route / Task；7 行｜Hu Gaotuan
67. **The domain model kept profile, plan and display preferences separate**｜表格：Object / Responsibility；5 行｜Hu Gaotuan
68. **Repository boundaries kept the UI independent of data sources**｜表格：Layer / Contract；4 行｜Hu Gaotuan
69. **Search needed ranking, language and recovery behaviour**｜Title matches rank above keyword and ingredient matches.；Chinese, English and multi-word queries must share one path.；No result becomes a useful suggestion state.；The data contract stays compatible with a future Supabase table.｜Hu Gaotuan
70. **The main risks had explicit mitigations**｜表格：Risk / Mitigation；5 行｜Hu Gaotuan

### Week 9：高保真系统与技术（71–91）

71. **Building the high-fidelity system**｜Visual language, screen implementation and the F07 recipe flow｜Yichen Pan
72. **The visual system moved to warm surfaces, purple emphasis and food imagery**｜展示：Figma component and token overview for the v1.1 visual system｜Yichen Pan
73. **The token system separated meaning from individual pages**｜表格：Token group / Examples / Decision；4 行｜Yichen Pan
74. **Shared components made eight screens behave like one product**｜Chip, CuisineTile, Toggle and SegmentedControl shared states.；SettingsRow kept Me consistent with preference screens.；Sheet provided one modal pattern for secondary tasks.；Figma-exported SVG assets replaced hand-drawn substitutes.｜Yichen Pan
75. **Figma and implementation were reviewed side by side**｜展示：Figma screen on the left, implementation on the right for each archived screen｜Yichen Pan
76. **F01 used image-like cuisine tiles and compact preference chips**｜展示：v1.1 F01 implementation.｜Yichen Pan
77. **F02 combined nutrition context, recommendations and search**｜展示：v1.1 F02 implementation.｜Yichen Pan
78. **F03 turned the week into a compact planning surface**｜展示：v1.1 F03 implementation.｜Yichen Pan
79. **F03b made the shopping list operational rather than decorative**｜展示：v1.1 F03b implementation.｜Yichen Pan
80. **F04 made the proactive trigger explicit and reversible**｜展示：v1.1 F04 implementation.｜Yichen Pan
81. **F05 placed frequency, categories and explanation in one settings page**｜展示：v1.1 F05 implementation.｜Yichen Pan
82. **F06 kept portion changes visible in the result**｜展示：v1.1 F06 implementation.｜Yichen Pan
83. **Me became the control centre for language, preferences and accessibility**｜展示：v1.1 Me implementation.｜Yichen Pan
84. **Large text changed every visible text element**｜展示：Me at large text in v1.1.｜Yichen Pan
85. **F07 turned recipe information into a reversible choice**｜展示：F07 recipe detail implementation at a wider viewport.｜Hu Gaotuan
86. **F07 covered twelve states across recipe and swap variants**｜展示：F07a–F07l: base, browse, preview, applied, dismissed, no-goal and allergy states｜Hu Gaotuan
87. **The same interface expanded to desktop without losing the mobile hierarchy**｜展示：Responsive checks at 926px with a 390px mobile reference｜Hu Gaotuan
88. **The implementation separated pages, repositories and adapters**｜表格：Layer / Implementation；5 行｜Hu Gaotuan
89. **Search implementation supports language variants and recovery**｜展示：F02 search states.｜Hu Gaotuan
90. **Three releases show a sequence of design and engineering decisions**｜v1.0、v1.1、v1.2 三个发布节点｜Hu Gaotuan
91. **Automated checks protect search, recipe flow and accessibility**｜表格：Check / Coverage / Current result；5 行｜Hu Gaotuan

### Week 10：评估与迭代（92–100）

92. **Checking whether the design holds up**｜Evaluation status, fixes, limitations and the next study｜Shi Yang
93. **The project has technical verification but not completed user evaluation**｜The repository contains passing behavioural tests and documented walkthroughs. It does not contain a completed study with real participants. The deck separates those claims.｜Shi Yang
94. **The next evaluation uses concrete tasks rather than opinions**｜表格：Task / What to observe；5 行｜Shi Yang
95. **Search evaluation should measure recognition, not typing speed**｜展示：Chinese search result state in v1.2.｜Hu Gaotuan
96. **The recipe flow makes the decision state visible before Apply**｜展示：F07 swap sheet at 530px.｜Hu Gaotuan
97. **Accessibility checks covered large text, zoom and text selection**｜展示：F04 at large text.｜Yichen Pan
98. **v1.2 closed the most visible gaps from v1.1**｜表格：Issue / Fix；5 行｜Hu Gaotuan
99. **Several limits remain visible in the prototype**｜F07 complete swap data exists only for Mapo Tofu.；Swap state resets when the user leaves the recipe.；The recipe catalogue is local mock data.；No real camera, notification service or health account is connected.；No real participant study has been completed.｜Hu Gaotuan
100. **The next study should test behaviour and trust together**｜表格：Research question / Evidence to collect；4 行｜Shi Yang

### Week 11：Poster 与 Viva（101–101）

101. **Poster and viva follow the same evidence structure**｜表格：Deliverable / Content；4 行｜Yichen Pan

### 结论与讨论（102–103）

102. **The contribution is a tested decision flow, not an AI feature list**｜NutriPal connects food search, recipe understanding and reversible swaps inside one interaction system. The remaining work is to validate that flow with real students and connect real data without losing control.｜All
103. **Discussion**｜Questions about research validity, the F07 data model, future provider integration or evaluation design.｜All

## 制作流程

| 阶段 | 负责人 | 交付物 | 完成条件 |
|---|---|---|---|
| 大纲确认 | All | 103 页结构与分工 | 每位 owner 确认页码和证据范围 |
| 章节草稿 | 各章节 owner | 逐页标题、文字、图片和来源 | 每页只有一个主张，含 speaker notes |
| 视觉合并 | Yichen Pan | 统一母版、字体、颜色和图片裁切 | 所有页符合 16:9 与统一层级 |
| 技术校对 | Hu Gaotuan | 架构、F07、测试数字 | 与 v1.2 代码和标签一致 |
| 研究校对 | Shi Yang | 问卷、模拟数据和评估限制 | 不把 synthetic data 写成真实样本 |
| 全员演练 | All | 最终 deck 与讲稿 | 覆盖 Week 4–11，控制在 120 页以内 |
