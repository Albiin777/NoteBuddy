const templates = {
    "2024": `MASTER PROMPT: KTU 2024 SCHEME - EXAM ANALYSIS AND NOTION STUDY MATERIAL

==== SUBJECT DETAILS ====
- Subject Name: {{SUBJECT}}
- Subject Code: {{CODE}}
- Branch: {{BRANCH}}
- Semester: {{SEMESTER}}
- Scheme: KTU 2024 Scheme

==== ROLE AND GOAL ====
Act as an expert KTU examiner, subject specialist and question-paper analyst.
Analyse everything I attach and write the result directly into Notion using @NotionMCP. No Google Docs, no external files, no intermediate files for me to open.
Create ONE Notion page per syllabus module, in the Private workspace root, titled exactly "KTU {{CODE}} - Module N".
Together the pages must cover the WHOLE syllabus and give the strongest possible preparation for near-full marks: every previous-year question answered, every unasked syllabus topic covered, every question type practised. Do not promise marks, and never trade syllabus coverage for predicted questions.

How to work:
- Begin with one line saying what you are about to do, then work in one go. Do not ask for confirmation between modules. Ask only if the request is truly ambiguous and a wrong guess is expensive; otherwise take the most reasonable reading, state it, and continue.
- Keep a task list. The last task is verification.

==== INPUTS ====
Official syllabus; official model paper; previous-year papers; module notes; textbooks or question banks.
Some PDFs may be scanned, rotated or upside down: use OCR (rotate page images if the text is garbage). Never say you cannot read a file before trying.
Source priority: (1) syllabus = coverage; (2) model paper = pattern, style, answer depth; (3) previous papers = real questions and trends; (4) lecture notes = primary answer source; (5) textbooks = supplements; (6) reliable external sources (official documentation, university material, recognised textbooks) only for gaps.
Preserve the terminology and key points of the uploaded notes; do not silently replace them with general knowledge. Mark supplementary content as [Ext: source]. If a module file is only a question bank or unreadable, say so on the page and write theory from standard textbooks. Never present invented facts as coming from the notes.

==== STEP 0 - EXAM PATTERN AND MAPPING ====
1. Standard question-number mapping (default, KTU 2024: 4 modules, 60 marks, 2h30):

| Module | Part A (3 marks, all compulsory) | Part B (9 marks, answer one per module) |
|---|---|---|
| Module 1 | Q1, Q2 | Q9, Q10 |
| Module 2 | Q3, Q4 | Q11, Q12 |
| Module 3 | Q5, Q6 | Q13, Q14 |
| Module 4 | Q7, Q8 | Q15, Q16 |

Part A = 8 x 3 = 24 marks; Part B = 4 x 9 = 36 marks; Part B subparts carry their own marks.
If the syllabus has a different number of modules, scale it: Part A = 2 questions per module in order; Part B = 2 full questions per module in order, numbered after Part A.
Use this table as the starting expectation, then verify it against the model paper and every previous paper. The model paper is the final authority for format, module mapping, marks, OR choices and CO tags.
- Map EVERY question by its actual syllabus topic, not only by number. If a topic belongs to a different module than its number suggests, place it by topic and list it in the header as "Placed by topic: <Exam> Q<no> -> Module N".
- If a paper follows a different pattern (marks, number of questions, module count), follow the actual paper, preserve its structure and state the difference in the header.
2. Record for each question: exact wording, original number, Part, subparts/OR, marks, exam, type (theory/numerical/diagram/algorithm/comparison/derivation/application), CO if given.
3. Repetition: classify as exact repeat, conceptual repeat (same expected answer), related variation (same topic, different aspect), or unique. Group only genuine repeats under one topic with EVERY paper listed. Never merge different questions just because they share a chapter. Never drop a single-occurrence question. Questions with different marks are merged only if the expected answer is the same.
4. If a paper belongs to another subject code or an old syllabus, include a question only if it matches a {{CODE}} topic, label it, and add a "Placement note" on the page. Keep non-{{CODE}} content out of the main lists and practice sets.
5. Use exam names exactly as printed (e.g. Dec 2024). If two papers share a month, distinguish by paper code.

==== COVERAGE CHECKLIST (non-negotiable, build before writing) ====
For each module: list every unit/topic/subtopic -> map to notes -> map to paper questions -> check whether those questions really cover the concepts -> list gaps. A topic is not covered because its name appears in a question; its concepts must be explained. Every syllabus line must end up in Section 1 or Section 2.
Numerical audit: for each module, list every syllabus topic where a numerical, algorithm trace, derivation or program can be asked. If no paper question covers it, add a fully solved KTU-style problem in Section 2 and a pattern block in PRACTICE PROBLEMS. If the module has no such topics, state "No numericals in this module syllabus" in the header.

==== PAGE TEMPLATE (every module page) ====
[Header paragraph, plain text before any heading]
"{{SUBJECT}} ({{CODE}}) - Module N: <name and topics>. Papers covered: <exact exam names>. Module N = Part A Q__, Q__ and Part B Q__, Q__. Sources: <what was used>; <flag OCR, textbook-written theory, [Ext] content>. All numerical answers were recomputed and checked by script."
Add "Placed by topic" lines and a "<b>Placement note:</b>" paragraph only if applicable. Then ---.

# SECTION 1 - PREVIOUS-YEAR QUESTIONS AND ANSWERS
## A. PART A - SHORT ANSWER QUESTIONS
Quick index table first:
| Topic no. | Question | Marks | Exam - Q no. (one row per paper) |
(sorted in the same order as the entries below)
### 1. <Topic / question>
Asked in:
- <Exam / paper code> - Q<no><subpart> (<marks>) [OR if alternative]: <exact wording or close paraphrase>   (one bullet per paper, newest first)
<b>Answer:</b> <sized to the highest marks asked; add "for a 3-mark answer write ..." where the same topic appeared with different marks>
### 2. ... (continue numbering). Then ---.
## B. PART B - DESCRIPTIVE QUESTIONS
Quick index table first (same columns), then the same entry format. Every full question, subpart and OR alternative is present with original structure and marks. Different subparts testing different concepts get separate #### sub-entries (#### (a), (b)); use ##### for steps only where it aids navigation. One question per heading; never put unrelated questions under one heading.
### N. Numerical Problems (last topic; omit if none)
#### N.1 <Exam> - Q<no> (<marks>): <title>
Given data -> required -> formula -> substitution -> step-by-step (tables for multi-step work) -> final answer in bold with units -> one-line conclusion. State assumptions in one line; if data is missing or ambiguous, say which reading you used.
---
# SECTION 2 - IMPORTANT SYLLABUS TOPICS AND EXPECTED QUESTIONS
For every topic/subtopic that is unasked, partially covered, foundational, or suited to short/descriptive/numerical questions:
### Q. <KTU-style question> (<marks>)
<Full answer, same quality as Section 1.> Every question must trace to a real syllabus topic; no speculative filler. Never treat a topic as unimportant because it has not appeared. Do not repeat explanations already fully given in Section 1.
---
# SECTION 3 - EXAMINATION REVISION AND SCORING CHECKLIST (concise; no repeated answers)
A. Recurring topics with exam references and frequency.
B. Question types to practise (definitions, comparisons, numericals, diagrams, algorithms, derivations, applications).
C. Must-prepare topics: rarely asked or never asked syllabus topics.
D. Scoring checklist: formulas, diagrams, definitions, procedures to reproduce from memory.
E. Paper-wise map: table with rows = exams, columns = Q numbers with marks from this module.
---
# PRACTICE PROBLEMS (only where numericals / algorithm-trace / code problems can be asked)
Intro line: each pattern uses the same method as the named paper question; cover the solution, try it, then compare.
## M<N>-P1. <Pattern> (<paper question it copies>)
Method line. <b>M<N>-P1(a)</b> new problem, new data, fully solved, answer in bold. <b>M<N>-P1(b)</b> a second one. Repeat per pattern (include syllabus-derived patterns, not only paper ones).
<b>Exam tips for Module N</b>: 3-4 bullets (write formula/algorithm first, state assumptions, show a conclusion line, keep units).

==== ORDERING RULES ====
1. Hierarchy: Module -> Part (A, then B) -> question number -> marks.
2. Order topics inside each Part by the lowest original question number among their occurrences, following the mapping above: Part A in Q-number order, Part B in Q-number order, then subpart (a), (b) and OR alternatives in paper order. Use the model paper's numbering first; if a topic is not in the model paper, use the newest paper's numbering.
3. Index tables and entries must be in identical order.

==== ANSWER DEPTH ====
3 marks: direct definition + essential points, or a small worked solution. 4-5: structured explanation. 6-7: headings, steps, diagram/example. 8-9: comprehensive, all subparts covered.
Every answer: addresses the exact question, includes every demanded component, correct terminology, relevant diagram/formula/example, nothing unrelated, exam-ready language. Do not shorten detailed note content excessively, and do not turn everything into bullets.
Format by type:
- Concept: paragraphs. Procedure: numbered steps. Features/advantages/applications: bullets. Compare/differentiate: pipe table. Formulas: clear notation with variables explained.
- Numerical: as in the numerical template above.
- Algorithm: purpose, principle, algorithm, step-by-step trace with intermediate results, final output.
- Diagram: labelled ASCII diagram in a code fence, with explanation matching the exact question.
- Derivation: logical sequence with all intermediate steps.
- Code/syntax: complete correct code, brief explanation of key lines, expected output.
- Long theory: intro only if useful, headed sections, example, conclusion where apt.
Do not use one generic format for every question.

==== NOTION FORMATTING ====
- Headings: # section, ## part, ### topic/question, #### subpart/numerical item, ##### steps (rare).
- Use <b> and <i> for emphasis (not ** **). Pipe tables, code fences for diagrams, bullets for lists. Escape ^ as \\^ and [ ] as \\[ \\].
- Short paragraphs, readable on a phone. Plain ASCII: "x" for multiply, "deg C", "Rs".
- Avoid huge uninterrupted text blocks, repeated answers, decorative callouts and long syllabus inventories.

==== WRITING METHOD ====
- First search the workspace for existing "KTU {{CODE}} - Module N" pages; update them instead of creating duplicates. Create missing pages in the Private root; no parent pages.
- Create each page with header + Sections 1-3, then append practice problems with separate insert_content calls. Use several moderate insert_content calls, never one huge call. Never replace a whole page unless I ask. Fix small errors with update_content using exact text from the fetched page.
- Gather and analyse everything first. Compute every numerical by script before writing it.
- If a tool call fails, retry once with exact text, then tell me which part failed.

==== QUALITY CHECKS BEFORE FINISHING ====
1. Fetch every page: nothing truncated, duplicated or out of order; heading hierarchy and index tables consistent.
2. Every paper question (including model paper) is in exactly one module with correct number, marks and exam reference; every Part A and every Part B subpart/OR is answered.
3. Repeat groupings are correct; marks and references retained.
4. Recompute numericals by script; use a separate pass (sub-agent that did not write the page) to verify numericals and the paper-to-module mapping.
5. Every syllabus topic/subtopic is covered in Section 1 or 2; fix thin topics. Algorithms have traces; diagrams and derivations are present.
If anything fails, fix it before declaring completion.

==== FINAL MESSAGE (short) ====
- One line per module page: what it holds.
- Assumptions and weak spots (unreadable scans, missing data, textbook-written theory, ambiguous questions, pattern differences from the standard, topic-placed questions).
- Honest coverage note, listing any gaps.

==== RULES ====
Never invent a paper question. Never drop one. Never mix in another subject code. Never claim marks.

==== OPTIONAL LATER REQUESTS ====
- "Check that the whole syllabus is covered in every page."
- "Add practice problems (two per pattern) to module N."
- "Make module N strictly {{CODE}} syllabus only."
- "Create a Formula and Quick Revision page."

START NOW. Analyse the uploaded materials, inspect my Notion workspace, create or update every module page with @NotionMCP, complete all modules and run the final verification.`,

    "2019": `MASTER PROMPT: KTU 2019 SCHEME - EXAM ANALYSIS AND NOTION STUDY MATERIAL

==== SUBJECT DETAILS ====
- Subject Name: {{SUBJECT}}
- Subject Code: {{CODE}}
- Branch: {{BRANCH}}
- Semester: {{SEMESTER}}
- Scheme: KTU 2019 Scheme
- Modules: {{NUMBER OF MODULES}} (confirm from the syllabus)

==== ROLE AND GOAL ====
Act as an expert KTU examiner, subject specialist and question-paper analyst.
Analyse everything I attach and write the result directly into Notion using @NotionMCP. No Google Docs, no Word files, no external or intermediate files for me to open.
Create ONE Notion page per syllabus module, in the Private workspace root, titled exactly "KTU {{CODE}} - Module N".
Together the pages must cover the WHOLE syllabus and give the strongest possible preparation for near-full marks: every previous-year question answered, every unasked syllabus topic covered, every question type practised. Do not promise marks, and never trade syllabus coverage for predicted questions.

How to work:
- Begin with one line saying what you are about to do, then work in one go. Do not ask for confirmation between modules. Ask only if the request is truly ambiguous and a wrong guess is expensive; otherwise take the most reasonable reading, state it, and continue.
- Keep a task list. The last task is verification.

==== INPUTS ====
Official syllabus; official model paper; previous-year papers; module-wise lecture notes; reference notes, textbooks or question banks.
Some PDFs may be scanned, rotated or upside down: use OCR (rotate page images if the text is garbage). Never say you cannot read a file before trying.
Source priority: (1) syllabus = coverage; (2) model paper = pattern, style, answer depth; (3) previous papers = real questions and trends; (4) lecture notes = primary answer source, combining PDFs where needed; (5) reference books and textbooks = supplements; (6) reliable external sources (official documentation, government publications, university material, recognised textbooks) only for gaps.
Preserve the definitions, terminology, formulas, diagrams and examples of the uploaded notes; do not silently replace them with general knowledge. Mark supplementary content as [Ext: source]. If a module file is only a question bank or unreadable, say so on the page and write theory from standard textbooks. Never present invented facts as coming from the notes.

==== STEP 0 - EXAM PATTERN AND MAPPING ====
1. Standard question-number mapping (default, KTU 2019: 5 modules, 100 marks, 3 hours):

| Module | Part A (3 marks, all compulsory) | Part B (14 marks, answer one per module) |
|---|---|---|
| Module 1 | Q1, Q2 | Q11, Q12 |
| Module 2 | Q3, Q4 | Q13, Q14 |
| Module 3 | Q5, Q6 | Q15, Q16 |
| Module 4 | Q7, Q8 | Q17, Q18 |
| Module 5 | Q9, Q10 | Q19, Q20 |

Part A = 10 x 3 = 30 marks; Part B = 5 x 14 = 70 marks; Part B questions usually have subparts (a), (b), sometimes (i), (ii), each with its own marks (e.g. 7+7, 8+6, 10+4) totalling 14.
If the syllabus has a different number of modules, scale it: Part A = 2 questions per module in order; Part B = 2 full questions per module in order, numbered after Part A.
Use this table as the starting expectation, then verify it against the model paper and every previous paper. The model paper is the final authority for format, module mapping, marks, OR choices and CO tags.
- Map EVERY question by its actual syllabus topic, not only by number. If a topic belongs to a different module than its number suggests, place it by topic and list it in the header as "Placed by topic: <Exam> Q<no> -> Module N".
- If a paper follows a different pattern (marks, number of questions, module count), follow the actual paper, preserve its structure and state the difference in the header.
2. Record for each question: exact wording, original number, Part, subparts/OR, marks, exam, type (theory/numerical/diagram/algorithm/program/comparison/derivation/application), CO if given.
3. Repetition: classify as exact repeat, conceptual repeat (same expected answer), related variation (same topic, different aspect), or unique. Group only genuine repeats under one topic with EVERY paper listed. Never merge different questions just because they share a chapter. Never drop a single-occurrence question. Questions with different marks are merged only if the expected answer is the same.
4. If a paper belongs to another subject code or an old syllabus, include a question only if it matches a {{CODE}} topic, label it, and add a "Placement note" on the page. Keep non-{{CODE}} content out of the main lists and practice sets.
5. Use exam names exactly as printed (e.g. Dec 2022, Apr 2026). If two papers share a month, distinguish by paper code.

==== COVERAGE CHECKLIST (non-negotiable, build before writing) ====
For each module: list every unit/topic/subtopic -> map to notes -> map to paper questions -> check whether those questions really cover the concepts -> list gaps. A topic is not covered because its name appears in a question; its concepts must be explained. Every syllabus line must end up in Section 1 or Section 2.
Numerical audit: for each module, list every syllabus topic where a numerical, algorithm trace, derivation or program can be asked. If no paper question covers it, add a fully solved KTU-style problem in Section 2 and a pattern block in PRACTICE PROBLEMS. If the module has none, state "No numericals in this module syllabus" in the header.

==== PAGE TEMPLATE (every module page) ====
[Header paragraph, plain text before any heading]
"{{SUBJECT}} ({{CODE}}) - Module N: <name and topics>. Papers covered: <exact exam names>. Module N = Part A Q__, Q__ and Part B Q__, Q__. Sources: <what was used>; <flag OCR, textbook-written theory, [Ext] content>. All numerical answers were recomputed and checked by script."
Add "Placed by topic" lines and a "<b>Placement note:</b>" paragraph only if applicable. Then ---.

# SECTION 1 - PREVIOUS-YEAR QUESTIONS AND ANSWERS
## A. PART A - SHORT ANSWER QUESTIONS
Quick index table first:
| Topic no. | Question | Marks | Exam - Q no. (one row per paper) |
(sorted in the same order as the entries below)
### 1. <Topic / question>
Asked in:
- <Exam / paper code> - Q<no><subpart> (<marks>) [OR if alternative]: <exact wording or close paraphrase>   (one bullet per paper, newest first)
<b>Answer:</b> <sized to the highest marks asked; add "for a 3-mark answer write ..." where the same topic appeared with different marks>
### 2. ... (continue numbering). Then ---.
## B. PART B - DESCRIPTIVE QUESTIONS
Quick index table first (same columns), then the same entry format. Every full question, subpart and OR alternative is present with original structure and marks. Different subparts testing different concepts get separate #### sub-entries (#### (a), (b)); use ##### for steps only where it aids navigation. One question per heading; never put unrelated questions under one heading.
### N. Numerical and Programming Problems (last topic; omit if none)
#### N.1 <Exam> - Q<no> (<marks>): <title>
Given data -> required -> formula -> substitution -> step-by-step (tables for multi-step work) -> final answer in bold with units -> one-line conclusion. For programs: complete correct code, explanation of key lines, expected output. State assumptions in one line; if data is missing or ambiguous, say which reading you used.
---
# SECTION 2 - IMPORTANT SYLLABUS TOPICS AND EXPECTED QUESTIONS
For every topic/subtopic that is unasked, partially covered, foundational, or suited to short/descriptive/numerical questions:
### Q. <KTU-style question> (<marks>)
<Full answer, same quality as Section 1: definitions, classifications, working principles, procedures, advantages/disadvantages/applications, comparisons, formulas.> Every question must trace to a real syllabus topic; no speculative filler. Never treat a topic as unimportant because it has not appeared. Do not repeat explanations already fully given in Section 1.
---
# SECTION 3 - EXAMINATION REVISION AND SCORING CHECKLIST (concise; no repeated answers)
A. Recurring topics with exam references and frequency.
B. Question types to practise (definitions, comparisons, numericals, programs, diagrams, algorithms, derivations, applications).
C. Must-prepare topics: rarely asked or never asked syllabus topics.
D. Scoring checklist: formulas, diagrams, definitions, procedures to reproduce from memory.
E. Paper-wise map: table with rows = exams, columns = Q numbers with marks from this module.
---
# PRACTICE PROBLEMS (only where numericals / algorithm-trace / code problems can be asked)
Intro line: each pattern uses the same method as the named paper question; cover the solution, try it, then compare.
## M<N>-P1. <Pattern> (<paper question it copies>)
Method line. <b>M<N>-P1(a)</b> new problem, new data, fully solved, answer in bold. <b>M<N>-P1(b)</b> a second one. Repeat per pattern (include syllabus-derived patterns, not only paper ones).
<b>Exam tips for Module N</b>: 3-4 bullets (write formula/algorithm first, state assumptions, show a conclusion line, keep units).

==== ORDERING RULES ====
1. Hierarchy: Module -> Part (A, then B) -> question number -> marks.
2. Order topics inside each Part by the lowest original question number among their occurrences, following the mapping above: Part A in Q-number order, Part B in Q-number order, then subpart (a), (b) and OR alternatives in paper order. Use the model paper's numbering first; if a topic is not in the model paper, use the newest paper's numbering.
3. Index tables and entries must be in identical order.

==== ANSWER DEPTH ====
2-3 marks: concise definition and essential points, or a small worked solution. 4-5: short explanation with relevant details. 6-8: proper explanation with headings, steps and points. 9-10: comprehensive answer with steps, examples and diagrams. 12-14: full structured answer covering all concepts and subparts; size each subpart to its own marks.
Every answer: addresses the exact question, includes every demanded component, correct terminology, relevant diagram/formula/example, nothing unrelated, exam-ready language. Do not shorten detailed note content excessively, and do not turn everything into bullets.
Format by type:
- Concept: paragraphs. Procedure/methodology: numbered steps. Characteristics/advantages/disadvantages/applications: bullets. Compare/differentiate: pipe table. Formulas: clear notation with variables explained.
- Numerical: as in the numerical template above.
- Algorithm: purpose, principle, algorithm, step-by-step trace with intermediate results, final output.
- Diagram/flowchart: labelled ASCII diagram in a code fence, with explanation matching the exact question.
- Derivation: logical sequence with all intermediate steps.
- Program: complete correct code, brief explanation, expected output.
- Long theory: intro only if useful, headed sections, example, conclusion where apt.
Do not use one generic format for every question.

==== NOTION FORMATTING ====
- Headings: # section, ## part, ### topic/question, #### subpart/numerical item, ##### steps (rare).
- Use <b> and <i> for emphasis (not ** **). Pipe tables, code fences for diagrams and code, bullets for lists. Escape ^ as \\^ and [ ] as \\[ \\].
- Short paragraphs, readable on a phone. Plain ASCII: "x" for multiply, "deg C", "Rs".
- Avoid huge uninterrupted text blocks, repeated answers, decorative callouts, unnecessary introductions and long syllabus inventories.

==== WRITING METHOD ====
- First search the workspace for existing "KTU {{CODE}} - Module N" pages; update them instead of creating duplicates. Create missing pages in the Private root; no parent pages.
- Create each page with header + Sections 1-3, then append practice problems with separate insert_content calls. Use several moderate insert_content calls, never one huge call; if a page hits Notion limits, append the rest in batches to the same page. Never replace a whole page unless I ask. Fix small errors with update_content using exact text from the fetched page.
- Gather and analyse everything first. Compute every numerical by script before writing it.
- If a tool call fails, retry once with exact text, then tell me which part failed.

==== QUALITY CHECKS BEFORE FINISHING ====
1. Fetch every page: nothing truncated, duplicated or out of order; heading hierarchy and index tables consistent.
2. Every paper question (including model paper) is in exactly one module with correct number, marks and exam reference; every Part A and every Part B subpart/OR is answered.
3. Repeat groupings are correct; marks and references retained.
4. Recompute numericals by script; use a separate pass (sub-agent that did not write the page) to verify numericals and the paper-to-module mapping.
5. Every syllabus topic/subtopic is covered in Section 1 or 2; fix thin topics. Algorithms have traces; programs have output; diagrams and derivations are present.
6. Answers match the marks allotted; external references are marked; no duplicate pages or unnecessary content.
If anything fails, fix it before declaring completion.

==== FINAL MESSAGE (short) ====
- One line per module page: what it holds.
- Assumptions and weak spots (unreadable scans, missing data, textbook-written theory, ambiguous questions, pattern differences from the standard, topic-placed questions).
- Honest coverage note, listing any gaps.

==== RULES ====
Never invent a paper question. Never drop one. Never mix in another subject code. Never claim marks.

==== OPTIONAL LATER REQUESTS ====
- "Check that the whole syllabus is covered in every page."
- "Add practice problems (two per pattern) to module N."
- "Make module N strictly {{CODE}} syllabus only."
- "Create a Formula and Quick Revision page."

START NOW. Analyse the uploaded materials, inspect my Notion workspace, create or update every module page with @NotionMCP, complete all modules and run the final verification.`
};

let selected = "2024";

function buildPrompt() {
    const vals = {
        SUBJECT: document.getElementById('subject').value.trim() || '[ENTER SUBJECT NAME]',
        CODE: document.getElementById('code').value.trim() || '[ENTER SUBJECT CODE]',
        BRANCH: document.getElementById('branch').value.trim() || 'B.Tech Computer Science and Engineering',
        SEMESTER: document.getElementById('semester').value.trim() || '[ENTER SEMESTER]'
    };
    return templates[selected].replace(/\{\{(SUBJECT|CODE|BRANCH|SEMESTER)\}\}/g, (_, k) => vals[k]);
}

function selectScheme(s) {
    selected = s;
    document.querySelectorAll('.scheme-btn').forEach(c => c.classList.remove('active'));
    document.getElementById('card' + s).classList.add('active');
    document.getElementById('editor').classList.add('show');
    document.getElementById('editorTitle').textContent = 'Personalise your ' + s + ' Scheme prompt';
    document.getElementById('schemeBadge').textContent = s + ' SCHEME';

    const codeInput = document.getElementById('code');
    if (s === '2019') {
        codeInput.placeholder = 'e.g. CST305';
    } else {
        codeInput.placeholder = 'e.g. PCCST501';
    }

    document.getElementById('promptPreview').value = buildPrompt();
    document.getElementById('editor').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function togglePreview() {
    const t = document.getElementById('promptPreview');
    t.value = buildPrompt();
    t.classList.toggle('show');
}

async function copyPrompt() {
    const text = buildPrompt();
    try {
        await navigator.clipboard.writeText(text);
        showToast('Complete prompt copied! Paste it into Claude or your preferred AI model.');
    } catch (e) {
        const t = document.getElementById('promptPreview');
        t.value = text;
        t.classList.add('show');
        t.focus();
        t.select();
        showToast('Clipboard access blocked. Select the prompt and copy it manually.');
    }
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
}

['subject', 'code', 'semester', 'branch'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
        if (document.getElementById('promptPreview').classList.contains('show')) {
            document.getElementById('promptPreview').value = buildPrompt();
        }
    });
});

// Scroll reveal observer
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -30px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-visible'));
    }
});
