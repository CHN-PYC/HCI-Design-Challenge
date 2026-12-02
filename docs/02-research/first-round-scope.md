# 首轮基础功能 / First-round feature scope

NutriPal v1.2 的首轮核心任务是从选餐走到可执行的一餐：保存饮食偏好，查找菜谱，按需要替换食材或调整餐单，再核对购物清单。主动建议和份量估算保留为有明确边界的演示任务。中英文与大字号贯穿上述任务。

The core journey in v1.2 runs from choosing a meal to preparing for it: save preferences, find a recipe, adapt an ingredient or the meal plan, then check the shopping list. Suggestions and portion estimates are bounded demonstration tasks. Both languages and large text apply across the journey.

## 证据口径 / Evidence and counting

来源为当前主分支的[V3 匿名统计](../../data/processed/questionnaire-v3/summary.md)与[结构校验](../../data/processed/questionnaire-v3/validation.json)。Q18 有效回答 100 份，可多选。样本含 42 名学生；公开汇总只给出 Q18 全体计数。以下结果描述本次便利样本。

The published aggregate contains 100 valid Q18 responses, including students in the overall sample. Multiple choices were allowed. The public summary reports overall Q18 counts only. These preferences inform scope; usability requires separate testing.

| 功能 / Option | 选择人数 / Respondents (n=100) |
| --- | ---: |
| 按预算、时间和已有食材规划 / Plan meals around budget, time, and available ingredients | 54 |
| 按目标推荐 / Recommend meals based on goals | 45 |
| 拍照估算 / Estimate food and nutrients from photos | 42 |
| 解释推荐理由 / Explain why a meal is recommended | 42 |
| 按文化、口味或限制筛选 / Filter meals by dietary culture, taste, or restrictions | 37 |
| 适时主动建议 / Offer proactive suggestions at appropriate times | 27 |
| 手动纠正识别 / Manually correct recognition results | 26 |
| 控制提醒 / Control reminder timing and frequency | 26 |
| 不确定 / Not sure | 2 |
| 均不需要 / None of the features listed | 2 |

## 已实现交互与评价任务 / Implemented interactions and evaluation tasks

| 页面与定位 / Scope | 问卷依据 / Survey evidence | 实现范围与首轮验证 / Implementation and evaluation |
| --- | --- | --- |
| F01、F02、Me · 偏好与找餐 / Preferences and discovery | Q7 难决定下一餐 46/100。Q18 偏好筛选 37/100。 / Indecision affected 46 respondents. | 选择饮食文化、饮食类型、过敏原及自定义避开项，保存后可从 Me 重开；首页展示营养摘要和精选推荐，可中英文搜索本地 91 道菜谱、处理空结果并查看步骤。考察能否找回已保存的偏好并定位指定菜谱。全目录按全部限制自动筛选仍待实现验证。 / Save and reopen preferences, search the 91-recipe catalogue in either language and read recipe steps. Test preference retrieval and recipe discovery. Comprehensive catalogue-wide filtering remains unverified. |
| F07 · 目标与食材替换 / Goal-based ingredient swaps | Q6 管理体重 36/100；Q18 按目标推荐 45/100；Q20 担心忽略过敏或限制 37/100。 / Weight management, goal-based recommendations and dietary restrictions motivate a reversible choice. | 麻婆豆腐示例支持低热量、高热量和无目标状态，可预览差值、应用、撤销，并按相关饮食限制过滤候选。测试能否说明菜品与热量的变化并恢复原方案。普通目录菜谱以只读详情为主。 / The Mapo Tofu example supports lower, higher and no calorie goal, preview, apply, undo and restrictions on relevant swaps. Ask users to explain the change and restore the original. General catalogue recipes have read-only details. |
| F03、F03b · 计划与采购 / Planning and shopping | Q7 食材超预算 46/100、做饭时间不足 42/100。Q18 实用规划是全体选择最多的一项。 / Budget and time difficulties support the most frequently selected Q18 option. | 选日期及餐次、编辑已有食材、在预设餐食之间换餐或重新生成计划；清单可勾选与分享。让用户换掉指定日期的一餐，再勾去已有食材，记录误换与漏项。自动预算优化、实时价格和配送不在首轮承诺内。 / Change a specified meal, then tick ingredients already at home. Check wrong-meal changes and omissions. Options are preset and delivery is a demo. |
| F04、F05 · 建议及控制 / Suggestions and control | Q16 下一餐未定时愿意接收 48/100；Q17 希望调节时间或频率 52/100，希望查看原因 38/100。 / Timing, frequency and explanations matter. | 预览预设情境，接受、换建议或忽略；设置中可暂缓、改变频率、按类别关闭及查看触发理由。要求用户仅暂缓本次并解释开关状态。设置页使用页面状态，情境检测、后台推送及个性化触发未在此验证。 / Test deferral and understanding in the preset preview and settings. The controls use page state; background delivery and context sensing are outside this demonstration. |
| F06 · 拍照与份量估算 / Photo and portion estimate | Q18 拍照估算 42/100；Q19 不确定时首选手动输入 32/100。 / Photo estimation attracted interest; 32 respondents preferred manual entry when uncertain. | 原型已接入拍照、Supabase AI 识图、严格 JSON、份量调整与热量/宏量营养素显示；失败时需显式选择演示结果。测试用户能否理解 AI 来源与误差、调整份量并读出估算；识别准确度、自由修正和持久化日记仍待验证。 / Capture, Supabase AI recognition, strict JSON, portion adjustment and nutrition estimates are implemented; failures require an explicit demo fallback. Test comprehension of AI uncertainty, portion adjustment and reading estimates. Accuracy, free-form correction and a lasting diary remain gaps. |
| Me 与全局显示 / Display and language | V3 没有直接衡量大字号或双语切换需求。 / V3 did not directly measure either preference. | 保留可记忆的全局大字号和中英文切换。换语言或字号后复做搜索和替换，记录遮挡、单位误读和无法操作的控件。 / Retest search and swaps in both languages and with large text. Record clipped labels, unit errors and unreachable controls. |

## 产品依据 / Implementation evidence

范围核对基于原仓库 main 的 7addb66（v1.2.0），按页面入口、事件处理、数据仓储和已有验收用例判定。问卷支持上述任务的优先级；原型中的推荐、预算和营养估算采用本地数据。本次未重新运行自动化测试或开展参与者实测。

Scope was checked against routes, event handlers, repositories and existing acceptance cases at 7addb66. Recommendations, budgets and nutrition estimates use local prototype data. This review did not rerun the test suite or conduct participant testing.

[页面路由 / Routes](../../src/app/AppRouter.tsx) · [各页实现 / Screens](../../src/pages/) · [菜谱数据与替换 / Recipe details](../../src/data/recipe-details.ts) · [本地偏好 / Local profile](../../src/data/profile-repository.ts) · [验收用例 / Acceptance cases](../../src/acceptance/app.acceptance.test.tsx)
