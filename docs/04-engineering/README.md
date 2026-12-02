# 工程技术

**语言：[中文](README.md) | [English](README.en.md)**

## 当前状态

已完成**系统设计 → 模块设计**的技术设计基线，并发布 NutriPal React/Vite/TypeScript 原型。当前包含 8 个核心页面、F07a–l 菜谱详情与替换流、F06 AI 识图、本地 Mock Repository、显示偏好、91 道菜谱的 Supabase 只读搜索（本地 Mock 兜底）和 64 条测试；除食谱与识图外的完整后端、数据库和第三方服务仍待决定。

## 设计顺序

1. [系统设计](system-design.md)：边界、架构、领域模型、API 契约、安全与非功能约束。
2. [模块设计](module-design.md)：路由、模块职责、状态、仓储接口、错误处理与验收场景。
3. [ATDD 原型脚手架](atdd.md)：验收条件、RED→GREEN 记录、已实现范围与人工停止点。

系统设计先于模块设计；模块文档不得新增系统设计中未定义的数据所有者或外部依赖。

## 已明确的边界

- 首版是移动端优先的 Web/PWA 参考设计，390px 为设计基准；具体平台仍待确认。
- 当前脚手架已包含 Web App Manifest、应用图标与生产环境离线 shell。
- 前端技术方向已确认：TypeScript + 前端组件，后端接口预留。
- 前端只通过 Repository/API Client 获取领域数据；UI 不直接访问第三方 API 或浏览器存储。
- 核心 API 前缀仍为 `/api/v1`；Supabase 已承载只读食谱与 F06 识图 Edge Function，其余服务端能力仍在设计阶段。
- Mock 与未来真实 API 共用同一请求、响应、错误和超时契约。
- F04/F05 的真实通知和 GPS 仍使用 Provider 接口预留；F06 已通过 Supabase Edge Function 接入 OpenAI-compatible 视觉接口，并保留显式演示回退。
- 健康、位置、饮食与偏好数据需要最小化处理；原始图片和精确轨迹不得持久化。
- 首版无登录、云同步、支付或真实配送。

## 文件

- [系统设计](system-design.md)
- [模块设计](module-design.md)
- [ATDD 原型脚手架](atdd.md)
- [API 候选清单](api-inventory.md)
- [技术栈决策记录](tech-stack.md)
- [F06 Supabase Edge Function](../../supabase/README.md)

## 仍未决定

- App 平台与目标设备
- 完整后端、数据库与 F06 之外的真实第三方服务
- 原型上线环境与真实权限
- 第三方 API 的替代与降级方案
- 版本控制、分支、评审和任务协作方式

React 19 + Vite 8 + TypeScript 5.9 已用于脚手架实现；Supabase 承担已接入功能，完整后端与数据库方案仍未选择。
