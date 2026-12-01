# NutriPal 竞品评论分析 / Competitor review analysis

本分析使用 Kaggle 数据集中五款饮食 App 的 39,192 条公开评论。我们先比较各话题在每款 App 的评论中出现多少，再用分层样本中的具体经历提出设计问题。

We analysed 39,192 public reviews of five nutrition apps from Kaggle. We counted topic mentions within each app, then used individual accounts from a stratified sample to identify design questions for NutriPal.

[原始数据来源 / Kaggle source](https://www.kaggle.com/datasets/mannacharya/180k-health-and-fitness-app-reviews-23-apps) · [五款 App 数据 / Archived CSV](../../../data/processed/competitor-reviews/nutrition_app_reviews_kaggle.csv) · [许可 / CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

## 五款 App 的话题提及量 / Topic mentions by app

| App | 评论总数 / Reviews | 目标 / Goals | 搜索 / Search | 份量 / Portions | 提醒 / Reminders |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cronometer | 7,719 | 398 (5.2%) | 183 (2.4%) | 170 (2.2%) | 43 (0.6%) |
| FatSecret | 8,121 | 385 (4.7%) | 341 (4.2%) | 223 (2.7%) | 77 (0.9%) |
| Lose It! | 8,556 | 599 (7.0%) | 291 (3.4%) | 281 (3.3%) | 116 (1.4%) |
| MyFitnessPal | 7,550 | 390 (5.2%) | 347 (4.6%) | 215 (2.8%) | 91 (1.2%) |
| Yazio | 7,246 | 199 (2.7%) | 125 (1.7%) | 133 (1.8%) | 112 (1.5%) |
| **合计 / Total** | **39,192** | 1,971 (5.0%) | 1,287 (3.3%) | 1,022 (2.6%) | 439 (1.1%) |

括号内为占该行评论总数的比例。在正文中匹配完整英文词或连续短语，忽略大小写；每条评论在每个话题下最多计一次，可以跨话题计数。评论有褒有贬，其他语言和未列出的表达可能漏计。

Percentages use the review count in each row as the denominator. We matched whole English words or phrases in the review text, ignoring case. A review counts once per topic and can appear under several topics. Mentions can be positive or negative. The search can miss other languages and alternative wording.

| 话题 / Topic | 检索词 / Search terms |
| --- | --- |
| 目标 / Goals | goal, goals, target, targets |
| 搜索 / Search | search, searches, searched, searching, look up, looking up, lookup |
| 份量 / Portions | portion, portions, serving, servings, gram, grams, ounce, ounces |
| 提醒 / Reminders | reminder, reminders, notification, notifications, notify |

## 评论中的使用经历 / Experiences reported by reviewers

30 条编码样本按 App 和星级分层，每款 App 从 1–2 星、3 星、4–5 星各取 2 条。已将 30 条样本的应用名、正文、星级和日期逐条匹配回归档 CSV。下文按编号列举个案。评论者的学生身份及评论所对应的产品版本未知。

The coded sample contains six reviews per app, two from each rating band (1–2, 3 and 4–5 stars). We matched all 30 records to the archived CSV by app, text, rating and date. The IDs below identify individual accounts. The data do not establish student status or app version.

[评论编号与原文 / Review IDs and original text](../potential-users/nutripal_review_sample_30.csv) · [中英对照矩阵与逐款核对任务 / Bilingual evidence matrix and walkthrough tasks](competitor-matrix.csv)

### Cronometer

R05 认可按个人热量预算决定吃什么及吃多少。

R05 valued being able to choose what and how much to eat within a personal calorie budget.

R01 描述系统目标偏离个人需要，最后停用。

R01 stopped using the app after its goals conflicted with their reasons for tracking.

**NutriPal 设计问题 / Design question**

能否在记录饮食时自行决定是否采用系统目标？

Can people log food while choosing which suggested goals to adopt?

### FatSecret

R11 认可数据库包含自己常吃的南非菜。

R11 valued finding familiar South African dishes.

R08 查单项食材热量时被前置问题阻断；R10、R12 提到预设单位或特殊份量难以输入。

R08 abandoned a single-food lookup when asked a series of questions. R10 and R12 described difficulty entering their actual portions.

**NutriPal 设计问题 / Design question**

初次查询需要多少步？用户能否表达自己实际吃的份量？

How many steps does a first lookup take? Can people express the amount they actually ate?

### Lose It!

R15 认可可添加自己的食物和菜谱；R17 提到多年使用。

R15 valued adding foods and recipes. R17 reported years of use.

R14 原本只想记录热量，认为首次提问过多。

R14 wanted to track calories and found the initial questions excessive.

**NutriPal 设计问题 / Design question**

哪些资料必须在第一次记录前填写，哪些可以稍后补充？

Which details are essential for the first entry and which can wait?

### MyFitnessPal

R23 认为付费后有帮助，未指明具体功能。

R23 found the paid app helpful without naming a specific feature.

R19 描述日记同步失败；R22 希望能一眼查看全天记录。

R19 reported a diary sync failure. R22 wanted an at-a-glance daily overview.

**NutriPal 设计问题 / Design question**

记录后，用户能否找到当天汇总并确认记录状态？

After logging, can people find their daily overview and tell whether an entry was saved?

### Yazio

R30 认可可定制性，仍希望保留单纯的记录体验。

R30 appreciated the customisation and wanted to keep using food logging.

R28 描述集中补记多餐时被广告打断；R30 希望能关闭记录后的饮食建议。

R28 described ads interrupting batch logging. R30 wanted to turn off tips after logging food.

**NutriPal 设计问题 / Design question**

用户能否拒绝一次建议或关闭此类建议，并继续记录？

Can people dismiss a suggestion or disable this type of advice and continue logging?

## 设计与复核 / Design and verification

优先测试三个任务：首次查找食物、记录实际份量、暂缓一次建议后继续记录。竞品评论为这些任务提供依据。学生是否有同样需要以及竞品当前版本如何处理这些任务，仍待组员通过访谈与实机走查核实。

Prioritise three tasks: looking up a food for the first time, logging the portion actually eaten, and postponing advice while continuing to log. The reviews motivate these tasks. Student interviews and walkthroughs of current app versions are still pending.

[人物卡与故事版（中英对照） / Bilingual personas and storyboards](../potential-users/NutriPal-research-and-evaluation.html)

## 质量检查 / Quality checks

- [ ] 每个结论可追溯到公开来源。 / Every claim traces to a public source.
- [ ] 区分官方宣传、第三方评测和用户评论。 / Separate official marketing, third-party reviews and user reviews.
- [ ] 不将某个 App 的功能缺失直接视为用户需求。 / Do not treat a missing feature as a user need without evidence.
- [ ] 记录平台、地区、版本和访问日期，因为功能可能变化。 / Record platform, region, version and access date; features change.
- [ ] 对健康建议的可靠性、隐私和伦理风险进行单独判断。 / Assess the reliability, privacy and ethical risks of health advice separately.
