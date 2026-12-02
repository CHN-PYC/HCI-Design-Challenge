# API 与数据能力候选清单

**语言：[中文](api-inventory.md) | [English](api-inventory.en.md)**

> 状态列区分预留、Mock、待验证与已接入；用户研究未确认的能力仍不应视为 MVP 必备功能。

接口形态、错误码和 DTO 的权威定义见 [系统设计](system-design.md#6-api-契约)。本文件记录外部能力及适配器边界，不重复定义响应字段。

| ID | 能力 | 数据/依赖 | 用途 | 主要限制 | 原型中的处理 | 契约/适配器 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| API-01 | 位置 | 设备 GPS/定位服务 | 推断大致位置、附近地点、国家或地区 | 后台定位受限；需要权限；隐私敏感 | 使用固定粗粒度位置 | 上下文输入 → `GET /nudges/next` | 预留 |
| API-02 | 天气 | Open-Meteo 或同类服务 | 天气/预报支持户外活动或食品建议 | 服务可用性、地区覆盖、频率限制 | 固定 JSON fixture | `WeatherProvider` | 待验证 |
| API-03 | 本地通知 | iOS/Android/Web 通知系统 | 无需打开 App 的主动建议 | 通知权限、后台执行、打扰风险 | F04 预览；不申请真实权限 | `NotificationScheduler` | 模拟 |
| API-04 | 用户偏好 | 本地设置/数据库 | 健康目标、饮食偏好、提醒设置 | 数据最小化、跨设备一致性、清除机制 | 本地 Mock 持久化 | `PUT /profile/preferences`、`GET/PATCH /nudge-settings` | 基线 |
| API-05 | 食谱数据 | Supabase `recipes` 表（91 行，TheMealDB 元数据） | 结合菜系、预算和用餐时间推荐食谱 | API 条款、费用、速率限制、营养/过敏信息不足 | 运行时 REST 查询；失败时回退本地 Mock | `RecipeProvider`、`GET /recommendations` | 已接入（只读） |
| API-06 | 拍照识别 | 设备相机 + Supabase Edge Function + OpenAI-compatible 视觉接口 | 拍摄餐食、识别菜品并估算份量与营养 | 准确性、成本、隐私和伦理风险高；需要服务端密钥与限流 | 用户拍照后发送一张压缩 JPEG；Edge Function 返回严格 JSON；失败时允许显式演示回退 | `FoodRecognitionProvider`、Supabase `food-scans`、`POST /food-scans` | 已接入（AI + 演示降级） |

F06 的实时视频流仍只在本地显示；按下快门后才把一张压缩 JPEG 发送给 `food-scans`。密钥仅存在 Supabase secrets，图片不写入 Supabase Storage 或数据库；每 IP 默认 24 小时 20 次、请求间隔 10 秒。

## 每个 API 的核实字段

- 官方文档链接与访问日期
- 认证方式、费用与速率限制
- 数据字段与覆盖地区
- 是否包含健康相关错误或不准确性
- 隐私条款与数据保留方式
- 失败/离线时的降级体验
