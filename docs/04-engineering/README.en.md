# Engineering

**Language: [中文](README.md) | English**

## Current status

The **system design → module design** engineering baseline is complete, and the NutriPal React/Vite/TypeScript prototype is released. It includes eight core screens, the F07a–l recipe-detail and swap flow, F06 AI recognition, local Mock Repositories, display preferences, a 91-recipe read-only Supabase search with local fallback, and 64 tests; the complete backend, database and third-party services beyond recipes and scanning remain undecided.

## Design order

1. [System design](system-design.en.md): boundaries, architecture, domain model, API contract, security, and non-functional constraints.
2. [Module design](module-design.en.md): routes, module responsibilities, state, repository interfaces, error handling, and acceptance scenarios.
3. [ATDD prototype scaffold](atdd.en.md): acceptance conditions, RED→GREEN log, implemented scope, and human hand-off boundaries.

System design precedes module design. The module document must not introduce a data owner or external dependency that the system design has not defined.

## Established boundaries

- The first version is a mobile-first Web/PWA reference design, using 390px as the design baseline; the final platform is still unconfirmed.
- The scaffold includes a Web App Manifest, app icons and a production offline shell.
- The front-end direction is confirmed: TypeScript + front-end components, with reserved backend interfaces.
- The front end obtains domain data only through Repositories/API Clients; UI code must not directly call third-party APIs or browser storage.
- The application API baseline still uses `/api/v1`; Supabase implements the read-only recipe query and F06 scan function, while other server capabilities remain unimplemented.
- Mock and future real APIs share the same request, response, error, and timeout contracts.
- Real notifications and GPS for F04/F05 remain Provider interfaces; F06 uses a Supabase Edge Function for OpenAI-compatible vision with an explicit demo fallback.
- Health, location, dietary, and preference data must be minimised; raw images and precise tracking data must not be persisted.
- V1 has no login, cloud sync, payment, or real delivery.

## Files

- [System design](system-design.en.md)
- [Module design](module-design.en.md)
- [ATDD prototype scaffold](atdd.en.md)
- [API candidate inventory](api-inventory.en.md)
- [Technology-stack decision log](tech-stack.en.md)
- [F06 Supabase Edge Function](../../supabase/README.md)

## Undecided

- App platform and target devices
- Complete backend, database, and real third-party services outside F06
- Prototype deployment and real permission flows
- Third-party API substitutions and fallback strategies
- Version control, branching, review, and task-collaboration conventions

React 19 + Vite 8 + TypeScript 5.9 are now used by the scaffold; Supabase hosts the integrated capabilities, while the complete backend and database strategy remain undecided.
