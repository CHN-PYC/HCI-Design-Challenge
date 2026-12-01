# 五款饮食 App 的公开用户评论 / Public reviews of five nutrition apps

本归档取自 Kaggle 发布者 mann acharya 的 [180K Health & Fitness App Reviews (23 Apps)](https://www.kaggle.com/datasets/mannacharya/180k-health-and-fitness-app-reviews-23-apps)，选取五款饮食 App，沿用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。仓库首次归档日期为 2026-11-26。归档 CSV 及导入记录均未保存下载时间；最早可核实的是上述仓库归档日期。

[评论 CSV](nutrition_app_reviews_kaggle.csv) 含 39,192 条记录。每行是一条公开评价。tag 为类别，content 为评论正文，score 为 1–5 星评分，thumbsUpCount 为有用票数，at 为评论时间，appName 为应用名称。评论数据没有学生身份字段。

This archive contains five nutrition apps selected from Mann Acharya’s Kaggle dataset under CC BY-SA 4.0. The first repository archive is dated 26 November 2026. Neither the archived CSV nor the import record contains the download date. The archive date is the earliest verifiable date. Each of the 39,192 rows contains one public review. Student status is unknown.

| CSV 字段 / Field | 中文含义 | English meaning |
| --- | --- | --- |
| tag | 类别 | Category |
| content | 评论原文 | Original review text |
| score | 1–5 星评分 | Star rating (1–5) |
| thumbsUpCount | 有用票数 | Number of helpful votes |
| at | 评论时间 | Review timestamp |
| appName | 应用名称 | App name |

| App | 评论条数 / Reviews |
| --- | ---: |
| Cronometer | 7,719 |
| FatSecret | 8,121 |
| Lose It! | 8,556 |
| MyFitnessPal | 7,550 |
| Yazio | 7,246 |

CSV 的 SHA-256 为 `036e78c2f831da708414236232d3d6b85ed6fb59b33ee08cec67987050d8060a`。在本目录执行 `shasum -a 256 -c checksums.sha256` 可核对归档。参见[结构与计数核验](validation.json)、[完整性清单](checksums.sha256)及[用于定性分析的 30 条编码样本](../../../docs/02-research/potential-users/nutripal_review_sample_30.csv)。

Run `shasum -a 256 -c checksums.sha256` here to verify the archive. See the [validation results](validation.json), [checksum manifest](checksums.sha256) and [30 coded reviews](../../../docs/02-research/potential-users/nutripal_review_sample_30.csv).
