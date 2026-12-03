# NutriPal Deck 页面命名 v1

> 目的：演示时使用产品名称；F01–F07 只作为 Figma/工程/源标注，不进入幻灯片标题和口播。
> 范围：主 deck 的页面标题、正文、讲稿与截图说明；不改 Figma 画板名、路由、代码常量或工程文档中的内部编号。

## 1. 主页面命名

| 内部编号 | Deck 名称（英文） | 中文名 | 一句话功能 | 首次出现建议 |
| --- | --- | --- | --- | --- |
| F01 | **Food Profile** | 饮食档案 | 饮食方式、菜系、忌口与自定义项 | `Food Profile（F01）` |
| F02 | **Today** | 今日 | 营养摘要、推荐卡与搜索入口 | `Today（F02；导航 Home）` |
| F03 | **Week Plan** | 一周计划 | 周视图、约束、换餐与重生成 | `Week Plan（F03）` |
| F03b | **Shopping List** | 购物清单 | 采购项、预算、勾选与分享 | `Shopping List（F03b）` |
| F04 | **Nudge** | 主动提醒 | 情境、建议、原因与拒绝/推迟 | `Nudge（F04）` |
| F05 | **Nudge Settings** | 提醒设置 | 总开关、暂缓、频率、类别与解释 | `Nudge Settings（F05）` |
| F06 | **Meal Scan** | 餐食扫描 | 拍照识别、份量调整、营养估算与记录 | `Meal Scan（F06）` |
| F07 | **Recipe & Swaps** | 菜谱与替换 | 食材、步骤、热量与可撤回替换 | `Recipe & Swaps（F07）` |
| Me | **Profile & Settings** | 个人与设置 | 语言、目标、偏好、隐私与大字号 | `Profile & Settings（Me）` |

## 2. Recipe & Swaps 的状态命名

演讲时优先用“路径”而不是逐个状态编号；需要说明状态时用下表。

| 内部编号 | Deck 名称（英文） | 中文名 | 画面要点 |
| --- | --- | --- | --- |
| F07a | Lower-calorie entry | 低热量入口 | 520 kcal 基准，出现降低热量入口 |
| F07b | Lower-calorie options | 低热量选项 | 浏览 Cauliflower rice 等替换 |
| F07c | Lower-calorie preview | 低热量预览 | 预览 520 → 400 kcal |
| F07d | Lower-calorie applied | 低热量已应用 | 400 kcal，保留 Undo |
| F07e | Higher-calorie entry | 高热量入口 | 同一道菜，520 kcal 基准 |
| F07f | Higher-calorie options | 高热量选项 | 浏览 Egg fried rice 等替换 |
| F07g | Higher-calorie preview | 高热量预览 | 预览 520 → 610 kcal |
| F07h | Higher-calorie applied | 高热量已应用 | 610 kcal，保留 Undo |
| F07i | Nudge dismissed | 提示已关闭 | 保留原餐 520 kcal |
| F07j | No calorie goal | 未设热量目标 | 不硬推方向，让用户先选 |
| F07k | Allergy-filtered swaps | 过敏过滤 | Egg 过敏时隐藏鸡蛋替换 |
| F07l | No suitable swaps | 无合适替换 | 明确说没有，不硬凑 |

对应 deck 页：

- 第 76 页：**Recipe & Swaps：菜谱详情**
- 第 77 页：**Recipe & Swaps · Lower-calorie path**
- 第 78 页：**Recipe & Swaps · Higher-calorie path**
- 第 79 页：**Recipe & Swaps · Edge states**

## 3. 使用规则

1. **幻灯片标题只用名称**：不要写 `F01：饮食与文化偏好`，写 `Food Profile：先收集饮食方式、菜系与忌口`。
2. **F 编号只放在小字源标注**：例如页面右下角 `Source: Figma F01`，或讲稿备注；不要念出来。
3. **首次出现可带一次编号**：`Food Profile（F01）`；第二次以后只写 `Food Profile`。
4. **口播用名称**：说“在 Food Profile 里”，不说“在 F01 里”。
5. **截图说明用名称**：`Today · Search results`，不写 `F02 search`。
6. **工程文档不改**：Figma 画板、路由、测试名和代码常量保留 F 编号，避免破坏归档与校验。
7. **UI 导航与 Deck 名称的差异要说明**：F02 的导航标签仍是 Home，deck 称 Today；首次出现写 `Today（导航 Home）`，避免评审对不上。

## 4. 可直接使用的标题句式

| 页面 | 示例标题 |
| --- | --- |
| Food Profile | `Food Profile：第一次推荐前的五个选择` |
| Today | `Today：营养、推荐与搜索在同一个决策面` |
| Today · Search | `Today · Search：中英文、近似查询与空结果恢复` |
| Week Plan | `Week Plan：一眼能扫完的一周，而不是要逐格读的日历` |
| Shopping List | `Shopping List：把计划接到采购` |
| Nudge | `Nudge：一条能解释、能推迟、能关闭的建议` |
| Nudge Settings | `Nudge Settings：频率、类别与暂缓放在同一页` |
| Meal Scan | `Meal Scan：份量变化留在结果里` |
| Recipe & Swaps | `Recipe & Swaps：先理解这一餐，再决定要不要换` |
| Profile & Settings | `Profile & Settings：语言、目标、隐私与大字号` |

## 5. 一句话对照

> F01 Food Profile · F02 Today · F03 Week Plan · F03b Shopping List · F04 Nudge · F05 Nudge Settings · F06 Meal Scan · F07 Recipe & Swaps · Me Profile & Settings
