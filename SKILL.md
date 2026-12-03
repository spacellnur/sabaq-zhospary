---
name: sabaq-zhospary
description: Build a lesson plan (сабақ жоспары / ҚМЖ) for a Kazakhstan college or school teacher, any subject, as a compact Word file - stages I-VII, values integration (Құндылықтар), a project the students build and defend, AI helpers per step, and student handouts. Use when a teacher asks for сабақ жоспары, ҚМЖ, поурочный план or a lesson plan from their ЖОБ/curriculum topic.
---

# Сабақ жоспары (lesson plan) builder

Produces a ready-to-print lesson plan in Kazakh (or Russian if the teacher writes in Russian) that passes a college methodical check (зерделеу тобы) and is genuinely engaging for 16-18 year-olds. Works for any subject: IT, history, language, economics, technical trades.

Default deliverable: one `.docx`, **about 8 pages** - plan body ≤4 pages (teacher copy) + handouts ≤4 pages (student/team copies). Never let it grow past ~10 pages: teachers print it every lesson.

## 1. Gather inputs (ask once, only what is missing)

Read the teacher's ЖОБ (оқу жұмыс бағдарламасы) if attached: `pandoc file.docx -t plain --columns=300`. Take from it:
- topic number and title, its sub-criteria, hours, lesson type (теориялық / зертханалық-тәжірибелік), сабақ түрі (аралас, жаңа білім...);
- module code and name (КМ / ОН / пән), specialty, qualification, course, group.

**Check the ЖОБ against itself.** The title page and the hours table often disagree (old КМ code, old group, placeholder text like "ФЫВ"). Use the values the teacher confirms; mention the mismatch in one line.

Ask in one AskUserQuestion call only for what is missing and matters: group/course if unclear, date (or leave «___»), group size (default 20-25 → 5 teams), anything the teacher wants included. Do not ask about format - it is a Word file.

## 2. Design the lesson (before writing anything)

Read `references/methods.md` and `references/ai-tools.md`.

1. **Core idea.** Name the abstract heart of the topic and find a concrete everyday analogy (e.g. Activity/Intent = clinic room/referral slip). Find a hook question from students' real life (Kaspi, 2GIS, TikTok, local city).
2. **A broader, strong project theme.** A short or abstract curriculum topic gets wrapped in a wider real-world project: students play a professional team (IT-студия, редакция, конструкторлық бюро, туристік агенттік, сарапшылар кеңесі) solving a real problem of their city/college. The output is a product + short write-up (паспорт) + presentation, defended in a pitch.
3. **Paper-first, device-light.** The main task must work with paper, markers and one phone per team. Computers/code/advanced tools are an *extra task* for those who finish early. This silently covers classrooms with few computers and students who cannot code yet.
4. **Roles** inside each team matched to strengths (manager, designer, developer/analyst, tester/critic, marketer) - this is the differentiation (саралап оқыту).
5. **AI helper on every student step** with the rule «Алдымен өзің ойла → ЖИ-ден сұра → тексер». Use several AI types, not only chatbots (search, multimodal, design, code, presentation, image/voice, Kazakh LLMs). One step should make students *critically check* AI output (find the AI's mistake).
6. **Values (Құндылықтар).** After every stage add a one-sentence «Құндылықтарды кіріктіру» box tied to what actually happens in that stage. Use: Отаншылдық, Бірлік және ынтымақ, Әділдік және жауапкершілік, Заң және тәртіп, Еңбекқорлық және кәсіби біліктілік, Жасампаздық және жаңашылдық (+ Адалдық for AI use).

## 3. Wording rules (official document)

- **Never state deficits openly** in the plan: not "students can't code", "computers are lacking", "weak students", "the ЖОБ is poor". Frame them pedagogically: саралап оқыту, жобалық оқыту, дизайн-ойлау, «формат таңдау», «қосымша тапсырма», «командаға бір құрылғы жеткілікті». The orange box label is «Саралап оқыту:», never «Әлсіз студентке».
- Cite a real methodological basis in one sentence (e.g. Code.org CS Discoveries, design thinking, Bloom) - verify names with a quick web search if unsure.
- No personal data of students. Teacher name/college only as the teacher gives them.
- Kazakh terminology: Activity → белсенділік, AI → жасанды интеллект (ЖИ), prompt → промпт.

## 4. Structure (keep this order, keep it short)

**Plan body (≤4 pages):**
1. Header: college, «Тексерілді», САБАҚ ЖОСПАРЫ, topic, module, teacher + date, course/group/specialty/qualification in 2 lines, type/kind/time in 1 line.
2. `1. Педагогикалық тұжырымдама` - one paragraph.
3. `2. Мақсаты мен міндеттері` - goal, three tasks in one paragraph, expected result, ЖОБ assessment criteria, equipment, methods + interdisciplinary links (each one short paragraph).
4. `3. Сабақтың барысы` - timing table (Кезең | Уақыт | Мазмұны | Ұпай), then stages:
   - I Ұйымдастыру (3) · II Үй тапсырмасы (5, a game-style blitz on the previous topic) · III Жаңа тақырып (15: hook → analogy → explanation/schema → AI-tutor idea box → саралап оқыту box) · IV Практикалық/жобалық жұмыс (~40: step table with columns Қадам | Мин | Не істейді | ЖИ-көмекші | Ұпай) · V Қорғау (~17, pitch, peer assessment) · VI Рефлексия (5, a themed exit ticket) · VII Үй тапсырмасы (3 levels) + бағалау (100 points → «5/4/3»).
   - Each stage: 1-3 short paragraphs + value box; at most one «Қызықты сәт» box per stage.
5. Teacher prep in one paragraph; signature line.

**Handouts (≤4 pages), continuous flow, no page break between them:**
- Қ1 Дәптер-конспект: fill-in-the-blank definitions, one schema, trilingual mini-glossary, 5 self-check questions.
- Қ2 Team card: roles, project topics (6-8, local and real), product requirements, AI table «Қадам | ЖИ | дайын промпт».
- Қ3 Work sheet / template (analysis table, sketch frames...).
- Қ4 Project passport (+ AI-output check sheet when relevant).
- Қ5 Peer assessment rubric + reflection slip.

Points must add up to 100 everywhere they appear.

## 5. Build the file

`scripts/lib.js` has the helpers (P, H, STAGE, VALUE, WEAK, IDEA, CODE, T, NL, B, BR, build). `scripts/example_T11_android.js` is a full worked example (Android topic, 8 pages) - copy its structure, replace the content.

```bash
cp <skill>/scripts/lib.js <skill>/scripts/example_T11_android.js ./
# write plan.js modeled on the example, then:
NODE_PATH=$(npm root -g) node plan.js "ТБ-23-9 Сабақ_жоспары Т11 IT-студия.docx"
```
(`docx` npm package; install with `npm i -g docx` if `require('docx')` fails.)

Helpers: `P('**bold** text')`, `T(head|null, rows, widths)` (widths sum to 9638 for A4 with 2 cm margins; `\n` inside a cell = new line), `CODE([...lines])` (keep lines ≤ 75 chars), `VALUE(t)` green values box, `WEAK(t)` orange «Саралап оқыту» box, `IDEA(t)` blue «Қызықты сәт» box. Body 12 pt, tables 10 pt.

File name: `<Топ> Сабақ_жоспары Т<нөмір> <қысқа атау>.docx` (letters, digits, spaces, `_`, `-` only).

## 6. Verify before sending

Convert to PDF (docx skill's `soffice.py`), check page count (target 8, max 10), render pages to images and look: no near-empty pages, no orphan headings, tables not split badly, no overflowing code lines. Then send the file with a short summary: what the students build, which AI tools appear, page count.

## 7. Iterating with the teacher

Teachers usually come back with: correct group/course/module → patch header only; "too hard / too long topic" → widen the project theme, keep code optional; "too many pages" → merge handouts, cut repetition, never shrink below 10 pt; "add AI" → per-step AI column + prompt table. Keep the same file name and overwrite.
