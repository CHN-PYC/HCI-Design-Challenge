# API and Data Capability Inventory

**Language: [中文](api-inventory.md) | English**

> Statuses distinguish reserved, Mock, pending validation, and integrated capabilities. Capabilities not confirmed by user research remain non-MVP candidates.

The authoritative API shapes, error codes, and DTOs are in the [System Design](system-design.en.md#6-api-contract). This file records external capabilities and adapter boundaries without duplicating response fields.

| ID | Capability | Data/dependency | Purpose | Main constraint | Prototype handling | Contract/adapter | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| API-01 | Location | Device GPS/location services | Infer coarse location, nearby places, country, or region | Background location is restricted; permission required; privacy-sensitive | Use a fixed coarse location | Context input → `GET /nudges/next` | Reserved |
| API-02 | Weather | Open-Meteo or equivalent | Support outdoor-activity or food suggestions with weather/forecast data | Service availability, regional coverage, rate limits | Fixed JSON fixture | `WeatherProvider` | To be validated |
| API-03 | Local notifications | iOS, Android, or Web notification systems | Deliver proactive suggestions without opening the app | Notification permission, background execution, interruption risk | F04 preview; no real permission request | `NotificationScheduler` | Mock |
| API-04 | User preferences | Local settings/database | Health goals, dietary preferences, and reminder settings | Data minimisation, cross-device consistency, deletion controls | Local Mock persistence | `PUT /profile/preferences`, `GET/PATCH /nudge-settings` | Baseline |
| API-05 | Recipe data | TheMealDB or equivalent | Recommend recipes using cuisine, budget, and meal-time constraints | API terms, cost, rate limits, incomplete nutrition/allergen data | Fixed recipe fixture | `RecipeProvider`, `GET /recommendations` | Mock |
| API-06 | Photo recognition | Device camera + Supabase Edge Function + OpenAI-compatible vision API | Capture a meal, recognise the dish and estimate portion and nutrition | Accuracy, cost, privacy and ethical risks are high; server-side credentials and rate limiting are required | One compressed JPEG after the shutter; the Edge Function returns strict JSON; failure permits an explicit demo fallback | `FoodRecognitionProvider`, Supabase `food-scans`, `POST /food-scans` | Integrated (AI + demo fallback) |

F06 live video remains local; only after the shutter is one compressed JPEG sent to `food-scans`. Credentials live only in Supabase secrets and the image is not written to Supabase Storage or Postgres. The default quota is 20 requests per IP per 24 hours with a 10-second cooldown.

## Verification fields for every API

- Official documentation link and access date
- Authentication method, cost, and rate limits
- Data fields and regional coverage
- Whether health-related errors or inaccuracies may occur
- Privacy terms and data-retention policy
- Degraded experience when the service fails or is offline
