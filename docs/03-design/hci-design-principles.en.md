# HCI Design Principles and Their Implementation in NutriPal

**Language: [中文](hci-design-principles.md) | [English](hci-design-principles.en.md)**

## 1. Scope and Evidence Status

This document revises the HCI principles analysis in the original [HCI groupwork Google Docs](https://docs.google.com/document/d/1saT3KarlYWZEsDZ_4e_jiKFE5pDmFoJ5wQ47QorzcoU/edit?tab=t.0) (the earlier compilation was based on the document accessed on 2026-11-28), using the NutriPal v1.2 source code (version 1.2.0 in `package.json`; repository snapshot reviewed: `2c36136f2c5542905bb09851411aaf47c4ecdfcf`), the [Figma prototype specification](figma-spec.md), [design decisions](design-decisions.md) and test definitions. It does not duplicate the project definition or present original design proposals as implemented functionality.

- **Implemented**: The current React prototype contains the corresponding interface or interaction logic. This does not imply real backend capability or demonstrated usability.
- **Partial**: The corresponding interface, simulated behaviour or part of the functionality exists, but explicit limitations remain.
- **Proposed**: A design or evaluation proposal whose implementation has not been confirmed.
- **Not tested**: This document contains no corresponding empirical user evaluation results. References to automated test definitions indicate assertion coverage only. Tests were not rerun during this documentation review, and no claim is made that they passed.

Screen identifiers follow the [Figma prototype specification](figma-spec.md): F01 Dietary & Cultural Preferences; F02 Personalised Meal Recommendations; F03 Practical Meal Planning; F03b Shopping List; F04 Context-Aware Proactive Assistance; F05 Notification Control & Explanation; F06 AI Food Recognition & Calorie Estimation; F07a–l Recipe Detail & Ingredient Swaps; Me Profile & Settings.

## 2. Design Process Principles

### 2.1 Design Thinking and QOC (Questions, Options, Criteria)

**Status: Implemented (documented design process); user needs validation: Not tested.**

The design began with problem exploration rather than predetermined features. The team compared Healthy Lifestyle and Reduce Procrastination, used QOC to identify questions, options and criteria, and subsequently focused on healthy eating. These selection records make design trade-offs traceable, but do not establish that the final product necessarily meets user needs.

Evidence: [Topic selection and QOC](../01-project-definition/topic-selection-and-qoc.md), [Background and rationale](../01-project-definition/background-and-rationale.md), [Design decisions](design-decisions.md). Future work should connect actual user research findings to feature priorities rather than simply presenting the final interface.

### 2.2 Early Focus on Users and Tasks — Gould & Lewis

**Status: Partial; user needs validation: Not tested.**

Before deciding on functionality, designers should understand users' dietary choices, budgets, time constraints and acceptance of proactive suggestions. The project identifies the general public as its intended audience and university students as the initial research population, produced competitor analysis materials and a V3 questionnaire, and collected 100 questionnaire responses offline between 2026-11-10 and 2026-11-20 (archived as an [anonymous aggregate](../02-research/questionnaire/README.md)). Those results support requirement judgements but do not replace task-level usability and learnability testing. The earlier simulated dataset has been removed and must not be cited as research evidence.

Evidence: [Target users](../01-project-definition/target-users.md), [Competitor analysis](../02-research/competitor-analysis/README.md), [V3 questionnaire](../02-research/questionnaire/questionnaire-v3-participant.md). Future work should use real research findings to establish which needs are supported and which assumptions require revision.

### 2.3 Iterative Design — Gould & Lewis (Questionnaire and Prototype)

**Status: Implemented (documented version iterations); effectiveness of iteration: Not tested.**

The V3 questionnaire revision report documents a review against Russell's checklist of questionnaire errors. For example, the original Q5 combined vegetables and fruit, Q10 combined awareness and use, and Q19 bundled several capabilities. V3 removed the fruit and vegetable frequency question, separated awareness from use, and removed the bundled willingness question. For the prototype, v1.0 established core task flows for preferences, recommendations, meal planning, shopping, proactive suggestions, notification control and simulated scanning. The v1.1 change report documents a unified visual specification, F02 search, F01 custom avoidances and global large text in Me. The current v1.2 baseline further presents 91 bilingual mock recipes, the complete F07 swap state flow and responsive layouts. This account is based on version reports and current code; it does not attribute every current feature to a particular release. Version differences demonstrate that the design has been revised, but do not replace empirical retesting or establish that every revision was driven by user feedback.

Evidence: [V3 questionnaire design report](../02-research/questionnaire/questionnaire-v3-design-report.md), [v1.1 change report](../08-delivery/v1.1-change-report.md), [Current Figma specification](figma-spec.md).

### 2.4 Design Alternatives and Decomposition

**Status: Partial; comparison and validation of proactive suggestion triggers: Not tested.**

The initial topic selection contains an explicit comparison of alternatives. At product level, fixed-time reminders, meal-plan-related reminders and prompts when opening the app remain candidate designs for comparison; they should not be presented as completed trigger experiments. The current prototype decomposes complex tasks into preferences (F01), recommendations and search (F02), meal planning and shopping (F03/F03b), proactive suggestions and control (F04/F05), scan-based estimation (F06), recipe details and swaps (F07), and personal settings (Me). This decomposition facilitates independent inspection of each task flow, although cross-module data synchronisation requires separate verification.

Evidence: [Design decisions](design-decisions.md) D-06 and D-07, [Module design](../04-engineering/module-design.md), [Routing implementation](../../src/app/AppRouter.tsx).

### 2.5 Prototyping

**Status: Implemented (Figma and React prototypes); F06 AI recognition: Integrated; other underlying services: Mock/reserved; user testing: Not tested.**

Figma is used to explore screen layouts, interaction states and visual specifications. The React/Vite/TypeScript prototype demonstrates clickable flows, state changes and data. These prototypes serve different purposes: static designs cannot substitute for evidence of working interactions. F06 now calls a real vision service through a Supabase Edge Function; GPS, weather, push notifications and the complete backend remain reserved or mocked.

Evidence: [Figma specification](figma-spec.md), [Figma implementation audit](figma-implementation-audit.md), [Acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx).

## 3. Interface Design Principles and Implementation Evidence

The implementation status of each principle below refers to the v1.2 prototype. The empirical usability effects of all these principles are **Not tested** (no corresponding empirical results were available for this document).

### 3.1 Aesthetic and Minimalist Design — Nielsen

**Status: Implemented (information hierarchy); reduction in cognitive load has not been validated.**

F02 places the daily nutrition summary, search and recommendations on the home screen, while F07 presents per-serving nutrition, ingredients and cooking steps. F03 handles meal planning; the home screen is not claimed to display the complete meal plan. This information hierarchy is intended to avoid overloading the home screen with every task detail.

Evidence: [HomePage.tsx](../../src/pages/HomePage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx); the [acceptance test definition](../../src/acceptance/app.acceptance.test.tsx) `opens full recipe details from curated recommendations` checks navigation from recommendations to details. Future evaluation should observe whether users can quickly locate search and ingredient information.

### 3.2 Visibility — Norman and Visibility of System Status — Nielsen

**Status: Partial.**

F02 displays daily calories, progress, protein, carbohydrates and fat, but its current summary uses preset display data rather than real-time tracking. F05 switches and selection states display the current notification settings; F07 displays the swap direction, application result and Undo; F06 displays portions and estimated calories. Individual screens make states visible, but this does not establish comprehensive cross-screen state synchronisation.

Evidence: [HomePage.tsx](../../src/pages/HomePage.tsx), [NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx), [ScanPage.tsx](../../src/pages/ScanPage.tsx). The [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx) check F05 category toggles, F06 portions and F07 application feedback.

### 3.3 Consistency — Norman / Shneiderman

**Status: Implemented (shared visual and navigation conventions).**

The prototype uses shared style tokens, UI components and bottom navigation. Main screens such as Home, Plan and Me follow a common interaction language. F04 and F06 use full-screen task states and intentionally omit the main navigation. This is a purposeful task-specific difference rather than a requirement to make all screens identical.

Evidence: [tokens.css](../../src/styles/tokens.css), [components.css](../../src/styles/components.css), [BottomNav.tsx](../../src/components/BottomNav.tsx), [Figma specification](figma-spec.md). Future walkthroughs should check naming, selected states and back navigation for equivalent controls.

### 3.4 Affordance — Norman

**Status: Partial.**

F02 uses an editable search field and clickable quick-search terms; F05 uses settings controls with selected states; F06 uses plus and minus buttons to adjust portions. The appearance of these controls corresponds to available actions, helping users understand how to interact. However, F06's `Not right? Edit dish` and flash buttons do not yet have corresponding handlers. They are interface placeholders and should not be used as evidence of complete interactions.

Evidence: [HomePage.tsx](../../src/pages/HomePage.tsx), [NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx), [ScanPage.tsx](../../src/pages/ScanPage.tsx). Future evaluation should check whether first-time users recognise the controls and mistakenly expect placeholder buttons to work.

### 3.5 Feedback — Norman

**Status: Implemented (specified prototype interactions); other feedback: Partial.**

After a lower-calorie swap is applied in F07, the interface displays `Swap applied`, the updated recipe name, calories, ingredients and steps, and provides Undo. An acceptance assertion checks that replacing Mapo Tofu & Brown Rice with Mapo Tofu & Cauliflower Rice displays 400 kcal. F07 also supports a higher-calorie direction, replacing brown rice with egg fried rice (610 kcal); the original recipe is 520 kcal. F03 displays status text when swapping meals or regenerating the plan, but uses preset replacement meals rather than actual budget optimisation. F03b allows shopping items to be checked and displays sharing status (invoking Web Share on supported devices; otherwise only displaying a message indicating readiness to copy). In F06, increasing the portion updates calorie and nutrient values; Log to Dinner currently only navigates to Home without writing an actual nutrition record. Saving in F01 navigates to Home or Me, but this navigation must not be described as a separate save-success notification. The F05 Snooze interface state does not establish that real push notifications have been rescheduled. Notification rating buttons display a thank-you message, but there is no evidence that this feedback is used for actual recommendation learning.

Evidence: [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx), [PlanPage.tsx](../../src/pages/PlanPage.tsx), [ScanPage.tsx](../../src/pages/ScanPage.tsx), [PreferencesPage.tsx](../../src/pages/PreferencesPage.tsx), [ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx), [NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx). In the [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx), `previews and applies the lower-calorie Mapo swap with undo`, `supports higher swaps and dismissed suggestions` and `renders F06, updates the portion and logs the meal` assert swap feedback, recipe changes and portion changes respectively; the logging action in the last test only asserts navigation back to Home. See also the [recipe details tests](../../src/test/recipe-details.test.ts) for the original recipe and both calorie directions.

### 3.6 Match Between System and the Real World — Nielsen and Mapping — Norman

**Status: Implemented (specified tasks); cross-module mapping: Partial.**

F03 organises the meal plan by date and meal occasion, recording meal swap states by date and meal index. F03b uses shopping ingredients and checked states, and displays a preset shopping budget. F03 supports date switching, selecting available ingredients, meal swaps and regeneration, but these interface states do not establish real-time synchronisation with the shopping list. F06 uses familiar units such as portions, grams and kcal, with portion controls directly corresponding to estimated values. F07 updates ingredients and cooking steps for the same dish after a swap, maintaining correspondence between the action and its result. The current F07 swap state is maintained only within the recipe detail screen and does not establish synchronised updates to the F03 meal plan, shopping list or F02 nutrition summary.

Evidence: [PlanPage.tsx](../../src/pages/PlanPage.tsx), [ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx), [ScanPage.tsx](../../src/pages/ScanPage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx). The [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx) check F03/F03b screens, shopping item selection and F07 ingredient/step changes.

### 3.7 Error Prevention — Nielsen and Constraints — Norman

**Status: Partial.**

F06 limits portions to 1–5 through its plus and minus controls, preventing negative values and input outside this demonstration range. F07 disables Apply swap until a valid swap is selected. When no calorie goal is set, it does not preselect a direction and disables View swaps until the user chooses one. For users with an Egg avoidance, egg-based swap options are filtered out, and an empty state is shown when no suitable higher-calorie option exists. These rules demonstrate only the behaviour of the current mock recipes and encoded constraints; they do not guarantee safety across all recipes, allergens or cross-contamination risks. Negative budget validation remains a proposed check rather than an implemented feature.

Evidence: [ScanPage.tsx](../../src/pages/ScanPage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx), [recipe-details.test.ts](../../src/test/recipe-details.test.ts). In the [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx), `filters egg-based swaps by dietary preference` checks filtering, the absence of suitable options and the disabled Apply button; `shows the no-calorie-goal recipe state` checks the absence of a selected direction and the disabled View swaps button.

### 3.8 Recognition Rather Than Recall — Nielsen

**Status: Implemented (search and visible options); autocomplete: Proposed.**

F02 provides Try quick-search terms, visible recommendations, search results, approximate matches and suggested recipes when no exact match is found. The 91 mock recipes support Chinese and English queries, multiple words and some typo tolerance, so users need not remember exact recipe names. The current implementation displays matching results after a query; it is not input-field autocomplete. F07 reduces the need to remember ingredient swap information by presenting visible options and previews.

Evidence: [HomePage.tsx](../../src/pages/HomePage.tsx), [recipe-search.test.ts](../../src/test/recipe-search.test.ts), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx). The [acceptance test definition](../../src/acceptance/app.acceptance.test.tsx) `searches the mock Supabase recipe database with multiple queries` includes tofu, pasta, tou, no-match and Sushi quick-search cases.

### 3.9 User Control and Freedom — Nielsen

**Status: Partial.**

F01 supports cuisine choices, dietary patterns and custom avoidances, saving them to local user preferences; Me allows users to revisit preference editing. F03 provides prototype controls for date selection, ingredient selection, meal swaps and regeneration. In F04, Cook this navigates to Plan, Other ideas switches suggestions, and Not now returns to Home. F05 provides a master switch for proactive suggestions, Snooze, frequency and category settings, and an explanation of the previous suggestion. F07 allows users to dismiss suggestions, select a swap direction, close the swap panel or undo an applied result. F02's Why this? displays a recommendation rationale, F04 provides context labels and an explanation entry point, and F05 explains the previous suggestion. These explanations help users understand suggestions and decide whether to accept them, but are preset demonstration content rather than evidence of explainability for real context inference or recommendation algorithms. F04/F05 demonstrate simulated contexts and interface controls; F05 settings use component-local state and do not establish persistent notification policies, real context detection or background push scheduling.

Evidence: [PreferencesPage.tsx](../../src/pages/PreferencesPage.tsx), [ProfileProvider.tsx](../../src/app/ProfileProvider.tsx), [PlanPage.tsx](../../src/pages/PlanPage.tsx), [HomePage.tsx](../../src/pages/HomePage.tsx), [NudgePreviewPage.tsx](../../src/pages/NudgePreviewPage.tsx), [NudgesSettingsPage.tsx](../../src/pages/NudgesSettingsPage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx). In the [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx), `renders F01 without simulated device chrome and adds a custom avoidance` and `persists preferences and restores the F02 home design` check custom avoidances and preference persistence. F04/F05 tests check control presence and category switching; F07 tests check suggestion dismissal and Undo.

### 3.10 Error Recovery — Nielsen

**Status: Partial; F06 external AI retry: Implemented; dish correction: Proposed.**

F02 displays suggestions when there is no exact match and an error message when a query fails. Users can clear the query and return to the recipe list using Show all recipes. F07 offers navigation back to Home if recipe details fail to load. F06 handles permission, no-food, timeout, rate limiting and invalid AI responses with retry or retake; dish editing remains a prompt without correction logic.

Evidence: [HomePage.tsx](../../src/pages/HomePage.tsx), [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx), [ScanPage.tsx](../../src/pages/ScanPage.tsx). The [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx) cover search suggestions, F06 denial/failure/no-food states, and the explicit demo fallback; real Supabase/model failures and cross-device recovery still require integration testing.

### 3.11 Permit Easy Reversal of Actions — Shneiderman

**Status: Implemented (specified F07 flow); global Undo: Proposed.**

The F07 Mapo Tofu swap flow provides Undo, clearing the applied swap and restoring the original recipe. F03b shopping items can be unchecked by clicking them again. There is currently no evidence that an accidentally deleted meal plan can be restored through a global Undo; this proposal must not be described as an existing feature.

Evidence: [RecipeDetailPage.tsx](../../src/pages/RecipeDetailPage.tsx), [ShoppingListPage.tsx](../../src/pages/ShoppingListPage.tsx). The [acceptance test definition](../../src/acceptance/app.acceptance.test.tsx) `previews and applies the lower-calorie Mapo swap with undo` explicitly checks restoration of the original recipe name.

### 3.12 Universal Usability and Accessibility — Shneiderman / WCAG

**Status: Partial; WCAG conformance: Not tested.**

Me provides Chinese/English language switching and a global Large text setting. Large text is implemented and persisted through display preferences and style tokens, and the screens use responsive layouts. Some controls have accessible names, selected states and semantic roles. These are concrete accessibility measures, not proof of full WCAG conformance. The current Figma specification explicitly restricts pinch-to-zoom on mobile devices, so zoom restrictions, keyboard focus, screen readers, colour contrast and layouts at larger text sizes still require evaluation.

Evidence: [MePage.tsx](../../src/pages/MePage.tsx), [DisplayPreferencesProvider.tsx](../../src/app/DisplayPreferencesProvider.tsx), [responsive.css](../../src/styles/responsive.css), [large-text-css.test.ts](../../src/test/large-text-css.test.ts). The [acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx) include large-text preference persistence and language switching.

## 4. Usability Goals and Empirical Measurement

**Status: Proposed; empirical user evaluation: Not tested.**

Automated acceptance tests check specific interaction assertions, but cannot substitute for the empirical measurement emphasised by Gould & Lewis. The following tasks and measures are proposals, not completed experimental results. Recruitment, ethics and recording procedures should be coordinated with the [evaluation directory](../07-evaluation/README.md).

| Evaluation dimension | Proposed task | Proposed measures |
| --- | --- | --- |
| Effectiveness | Search for a recipe in F02 and open F07; select an available swap in an Egg avoidance scenario | Task completion rate, incorrect selections, need for assistance |
| Efficiency | Find a recipe in F02; locate the shopping list from F03 | Completion time, number of actions, number of backtracks |
| Safety | Read AI recognition and estimation results in F06; understand the scope of F07 filtering | Whether users mistake estimates for precise values or believe filtering guarantees allergy safety |
| Learnability | Use F04/F05 for the first time, explain and disable or postpone a suggestion | First-attempt success rate, points of hesitation, requests for help |
| Satisfaction (additional evaluation dimension) | Rate perceived control and ease of use after the tasks above | Short rating scale and open-ended feedback |

## 5. Examples of Traceability from Principles to Design Evidence

| Design problem or risk | HCI principle | Current prototype design | Existing evidence and outstanding validation |
| --- | --- | --- | --- |
| Users may not remember complete recipe names | Recognition rather than recall | F02 quick-search terms, approximate matches and suggested results | Search test definitions; real search success rates remain to be observed |
| Users may select an unsuitable ingredient swap | Constraints / Error prevention | F07 disables Apply until a selection is made; Egg filtering and no-suitable-option state | F07 filtering test definitions; users' understanding of limitations remains to be validated |
| Users may worry that a swap cannot be reversed | Feedback / Easy reversal | F07 application feedback and Undo | Apply/Undo test definitions; independent reversal by users remains to be observed |
| Proactive suggestions may cause interruptions | User control and freedom | F04 Not now; F05 frequency and Snooze controls | Control and category-switching test definitions; real trigger timing and acceptance remain to be validated |
| Nutrition estimates may be mistaken for precise values | Visibility / Safety | F06 AI source, confidence, portion controls and verification notice | Portion test definitions; model confidence is not calibrated recognition accuracy, and user understanding remains to be validated |

These design problems are risks or assumptions identified through principles analysis, not observed user problems. Future work should complete the evidence chain of problem → principle → decision → prototype change → evaluation → further iteration using actual research and test records.

## 6. Evidence Index and Limitations

- [Automated acceptance test definitions](../../src/acceptance/app.acceptance.test.tsx): F01 preferences, F02 search, F03/F03b, F04/F05, F06, F07, language and large text.
- [Recipe search tests](../../src/test/recipe-search.test.ts), [Recipe details tests](../../src/test/recipe-details.test.ts), [Cooking steps tests](../../src/test/recipe-steps.test.ts), [Large-text CSS tests](../../src/test/large-text-css.test.ts).
- [Figma design archive](../../design/exports/2026-11-25-nutripal-v2/README.md), [Design decision records](design-decisions.md), [Evaluation and iteration](../07-evaluation/README.md).

This document is based solely on static inspection of documentation, source code and test definitions; user testing was not conducted as part of this review. F06 real AI recognition is integrated in code, but model accuracy, real-device permission differences and network-failure behaviour still require testing. Real notifications, dish correction, comprehensive allergy safety validation, cross-module ingredient swap synchronisation and WCAG conformance are outside the verified outcomes of this document. The main presentation should distinguish actual prototype behaviour, design rationale, test coverage and limitations requiring further validation.
