# NutriPal questionnaire V3 — Revision report and design mapping

[中文](questionnaire-v3-design-report.md) · English

This internal report explains the questionnaire revisions. The [participant questionnaire](questionnaire-v3-participant.en.md) is available separately. The [Chinese V3 Word document](source/nutripal-questionnaire-v3-cn.docx) contains both parts. The original four-page questionnaire (V0) has 20 questions, matching the count cited in the V2 and V3 revision reports.

**Questionnaire reviewed:** the original *Survey of healthy eating habits and user needs for a smart eating app* (20 questions, four pages).

**Review framework:** Russell’s list of 12 common mistakes in questionnaires, as presented in the course materials *Questionnaires – part 2*.

## 1. Revision aims and main changes

V3 builds on V2 and focuses more closely on what people need from an app. It removes the occupation and fruit and vegetable frequency questions, adds an optional cultural background question and a question on food traditions, expands the list of healthy eating apps commonly used in China, and removes limits on the number of selections. V3 contains 21 numbered questions, including the eligibility question. Routing determines who answers the questions about previous app use.

The adult eligibility check reflects the decision to recruit adults. Including minors would require a review of consent and recruitment arrangements in line with the course’s ethics requirements. The revision called for the retention period, researcher contact details and withdrawal procedure to follow the participant information approved by the university. Cultural background may be sensitive. The team should confirm why it needs the field, what ethics arrangements apply and how it will protect privacy. Reporting should avoid identifying people from small ethnic groups.

## 2. Review against Russell’s 12 criteria

In this table, “original” refers to V0. Revised question numbers refer to V3.

| Russell criterion | Issue in the original | Treatment in V3 |
| --- | --- | --- |
| 1. Leading questions | Q19 presented several product capabilities in favourable terms, inviting agreement. | Removed that willingness-to-use item. Q8 asks about actual behaviour. Q18 allows respondents to indicate that none of the features would help. |
| 2. Assumptive or loaded questions | Q12 assumed respondents had experienced a problem. Q15 assumed they wanted AI features. | Q12 asks about problems encountered and includes a no-problems option. Q18 allows respondents to select none. |
| 3. Multi-part or double-barrelled questions | Q5 combined fruit and vegetables, Q10 combined awareness and use, and Q19 bundled three capabilities. | Removed the intake-frequency question and the bundled willingness item. Q9 and Q10 distinguish familiarity with apps from apps actually used. |
| 4. Double negatives | The review identified no clear double negatives. | Retained direct affirmative wording or a single negative where needed. |
| 5. Jargon | AI identification and estimation in Q11, Q15 and Q16 could be unfamiliar. | Q11 and Q19 describe actions or results. Familiar terms such as “app” and “AI” are retained. |
| 6. Mismatched scales | Q5 and Q8 mixed specific and vague frequency descriptions, making the response scale unclear. | Removed the fruit and vegetable and nutrition-label frequency questions. Q14 uses explicit day ranges. |
| 7. Multiple or missing answers | Q2 had overlapping roles. Some Q7 difficulties were similar. Q15 lacked a “none” option, and Q16 lacked manual entry. | Removed the role item and consolidated difficulties in Q7. Q18 and Q19 include alternatives such as “none” or “other” where applicable. |
| 8. Random ordering | The original sequence was generally coherent. | Retained the progression from background and behaviour to experience and needs. |
| 9. Irrelevant questions | Q5 and Q8 concerned diet but offered limited guidance for the feature decisions in scope. | Removed occupation, intake frequency and nutrition-label frequency. Added questions directly relevant to cultural fit. |
| 10. Inconsistency | Q9–Q13 lacked clear routing. Q15 asked what respondents wanted most while allowing unlimited selections. | Q9 specifies routing. Q18 and Q20 allow unlimited selections and omit “most”. Exclusive options are handled consistently. |
| 11. Unclear wording or multiple interpretations | “Interest in health” in Q3 could mean different things. Frequencies in Q5 and Q8 were vague. | Removed the broad attitude item and vague frequency questions. Ask about behaviour and difficulties within a stated period. |
| 12. Questions unlikely to elicit an honest answer | Q3 and Q5 could encourage socially desirable answers. Stated willingness in Q14 and Q19 might differ from behaviour. | Explain that there are no right or wrong answers and allow skipping. Respondents can withhold cultural background. Behavioural questions replace broad statements of willingness. |

## 3. Mapping original questions to revised questions

| Original item | V3 item | Change |
| --- | --- | --- |
| Q1 Age | Q1–2 | Added adult eligibility screening and retained adult age bands. |
| Q2 Role | Removed | Occupational role had limited relevance to the core feature decisions. |
| Q3 Interest in health | Removed | Actual behaviour and goals replace a broad attitude measure. |
| Q4 Meal arrangements | Q3 | Specifies main meals, the past seven days and the most common arrangement. |
| Q5 Fruit and vegetable frequency | Removed | Reduced questions with limited relevance to app design. |
| Q6 Dietary goals | Q6 | Uses neutral wording and retains multiple selections and “no clear goals”. |
| Q7 Dietary difficulties | Q7 | Specifies 30 days and adds difficulties related to culture and dietary restrictions. |
| Q8 Nutrition labels | Removed | Reduced items with limited relevance to the six proposed features. |
| Q9 App use | Q9 | Specifies use in the past 30 days and adds routing. |
| Q10 Use or awareness | Q9–10 | Separates awareness from use. Adds Bohe Health, Shiwu Pai, Keep food tracking and Qingniu Health. |
| Q11 Features used | Q11 | Asks about the most recent use and allows “cannot recall”. |
| Q12 App shortcomings | Q12 | Asks about problems actually encountered and adds notification issues. |
| Q13 Reason for stopping | Q13 | Asks about the most recent discontinuation and includes “never stopped”. |
| Q14 Willingness to use AI | Removed | Hypothetical willingness provides insufficient evidence of actual demand. |
| Q15 Desired features | Q18 | Unlimited selections cover six feature areas and include a “none” option. |
| Q16 AI uncertainty | Q19 | Describes a specific situation and adds manual entry and no-result options. |
| Q17 Most important feature | Q18, Q20 | Candidate features and concerns explore preferences without forcing a single priority. |
| Q18 Concerns about automated planning | Q20 | Allows unlimited selections and includes interruption and uncertainty options. |
| Q19 Willingness to try the app | Q8 and later testing | Asks about previous behaviour. Willingness to use the product can be explored after a trial. |
| Q20 Open feedback | Q21 | Invites a specific experience and allows respondents to skip. |
| New items | Q4–5, Q14–17 | Cover optional cultural background, food traditions, delayed meal decisions and notifications. |

## 4. Mapping questions to prototype features

| Feature | Main V3 questions | Design decisions informed |
| --- | --- | --- |
| F01 Food culture and preferences | Q4–7, Q18 | Which preferences to capture and where culturally appropriate options matter. |
| F02 Personalised recommendations | Q7, Q8, Q14, Q18 | Where people look for meal ideas, what makes decisions difficult and which features might help. |
| F03 Practical meal planning | Q3, Q7, Q18, Q20 | How budget, time and available ingredients constrain meal choices. |
| F04 Contextual suggestions | Q14–16, Q18 | When to offer suggestions and whether people want them. |
| F05 Notification controls and explanations | Q12, Q15–18, Q20 | How people want to postpone or disable reminders, adjust frequency and see why a suggestion appeared. |
| F06 Food identification and estimation | Q11, Q12, Q18–20 | How to support corrections, communicate uncertainty and address privacy concerns. |

## 5. Implementation and analysis recommendations at the time of revision

1. **Before distribution.** The revision proposed a cognitive pretest with 3–5 eligible people. Ask them to explain each question in their own words. Record comprehension problems, missed or repeated selections and actual completion time, then revise wording or length as needed. The suggested number applied to the small pretest only.
2. **Online routing.** Screen for eligibility at Q1. At Q9, direct people who have never used a healthy eating app to Q14. Q18 and Q20 allow multiple selections without a cap. Make options such as “none”, “not sure” and “prefer not to say” exclusive. Allow respondents to skip non-screening questions.
3. **Analysis.** For single-choice items, report the number of valid answers and percentages. For multiple-choice items, give each option’s count and percentage of valid respondents to that question. Percentages can sum to more than 100%. Compare respondents with and without prior app experience. Distinguish skipped and missing responses from negative answers. Selecting a potentially helpful feature measures stated interest. Adoption and relative priorities require follow-up evidence.
4. **Design evaluation.** Use prototype tasks to examine how participants handle reminders while logging food, correct an identification error or find a meal within budget using ingredients on hand. Record completion, time and subjective feedback. A simulated identification task can assess the interaction only. Recognition accuracy requires a separate test.

## 6. Conclusions and limitations

V3 removed background questions with limited relevance to app design, added cultural background and food preferences, expanded the list of Chinese apps, and lifted selection caps. It retained neutral wording, explicit time frames, routing and exclusive answer options.

The revision used the original questionnaire and the 12 criterion names supplied in the course materials. The materials did not define each criterion in detail. In particular, the interpretations of *Random*, *Mismatched scales* and *Irrelevant* are the project team’s working interpretations. At the time the revision report was written, pretesting, formal data collection and reliability or validity testing had yet to take place. The review therefore could not establish that bias had been eliminated. Neither the 20-question original PDF nor V2 contained a standalone ethnicity question. The cultural background item was newly drafted at the project’s request.

## Source materials

- Original *Survey of healthy eating habits and user needs for a smart eating app*, a four-page PDF supplied to the project (Q1–Q20).
- Course slide extract from *Questionnaires – part 2* listing Russell’s 12 common questionnaire mistakes.
- The six NutriPal features discussed by the group (F01–F06), used for the design mapping.
