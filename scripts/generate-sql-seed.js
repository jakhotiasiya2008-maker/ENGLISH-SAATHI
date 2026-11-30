const fs = require('fs');
const path = require('path');

// Compile typescript in memory with standard ts or simple execution
const tsPath = path.join(__dirname, '../src/lib/curriculum/data.ts');
const tsCode = fs.readFileSync(tsPath, 'utf8');

// Strip TypeScript interfaces and export statements to get pure JS objects
const jsCode = tsCode
  .replace(/export interface[\s\S]*?}\n/g, '')
  .replace(/export const /g, 'const ')
  .replace(/: Lesson\[\]/g, '')
  .replace(/: Vocabulary\[\]/g, '')
  .replace(/: SentencePattern\[\]/g, '')
  .replace(/: GrammarConcept\[\]/g, '')
  .replace(/: Scenario\[\]/g, '')
  .replace(/: QuizQuestion\[\]/g, '')
  .replace(/: Achievement\[\]/g, '')
  .replace(/: DailyMission\[\]/g, '');

const sandbox = {};
const fn = new Function('sandbox', `${jsCode}; 
sandbox.LESSONS = LESSONS;
sandbox.VOCABULARY = VOCABULARY;
sandbox.SENTENCE_PATTERNS = SENTENCE_PATTERNS;
sandbox.GRAMMAR_CONCEPTS = GRAMMAR_CONCEPTS;
sandbox.SCENARIOS = SCENARIOS;
sandbox.QUIZ_QUESTIONS = QUIZ_QUESTIONS;
sandbox.ACHIEVEMENTS = ACHIEVEMENTS;
sandbox.DAILY_MISSIONS = DAILY_MISSIONS;
`);

fn(sandbox);

function esc(val) {
  if (val === undefined || val === null) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function escJson(val) {
  if (!val) return `'[]'::jsonb`;
  return `'${JSON.stringify(val).replace(/'/g, "''")}'::jsonb`;
}

let sql = `-- ========================================================
-- ENGLISH SAATHI: Starter Curriculum Seed Data
-- 22 Lessons, 110+ Vocabulary, 30+ Sentence Patterns,
-- 10 Grammar Concepts, 10 AI Scenarios, 22+ Quizzes,
-- 10 Achievements, 4 Daily Missions
-- ========================================================

`;

// 1. LESSONS
sql += `-- --- 1. LESSONS ---\n`;
for (const l of sandbox.LESSONS) {
  sql += `INSERT INTO public.lessons (id, level, module_name, sequence_order, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, xp_reward)
VALUES (${esc(l.id)}, ${esc(l.level)}, ${esc(l.module_name)}, ${l.sequence_order}, ${esc(l.title_en)}, ${esc(l.title_mr)}, ${esc(l.title_hi)}, ${esc(l.description_en)}, ${esc(l.description_mr)}, ${esc(l.description_hi)}, ${esc(l.icon)}, ${l.xp_reward})
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_mr = EXCLUDED.title_mr,
  title_hi = EXCLUDED.title_hi;\n`;
}

// 2. VOCABULARY
sql += `\n-- --- 2. VOCABULARY ---\n`;
for (const v of sandbox.VOCABULARY) {
  sql += `INSERT INTO public.vocabulary (lesson_id, word, phonetic, part_of_speech, meaning_mr, meaning_hi, meaning_en, example_en, example_mr, example_hi, difficulty)
VALUES (${esc(v.lesson_id)}, ${esc(v.word)}, ${esc(v.phonetic)}, ${esc(v.part_of_speech)}, ${esc(v.meaning_mr)}, ${esc(v.meaning_hi)}, ${esc(v.meaning_en)}, ${esc(v.example_en)}, ${esc(v.example_mr)}, ${esc(v.example_hi)}, ${esc(v.difficulty)});\n`;
}

// 3. SENTENCE PATTERNS
sql += `\n-- --- 3. SENTENCE PATTERNS ---\n`;
for (const p of sandbox.SENTENCE_PATTERNS) {
  sql += `INSERT INTO public.sentence_patterns (lesson_id, pattern_template, formula, explanation_mr, explanation_hi, explanation_en, examples)
VALUES (${esc(p.lesson_id)}, ${esc(p.pattern_template)}, ${esc(p.formula)}, ${esc(p.explanation_mr)}, ${esc(p.explanation_hi)}, ${esc(p.explanation_en)}, ${escJson(p.examples)});\n`;
}

// 4. GRAMMAR CONCEPTS
sql += `\n-- --- 4. GRAMMAR CONCEPTS ---\n`;
for (const g of sandbox.GRAMMAR_CONCEPTS) {
  sql += `INSERT INTO public.grammar_concepts (id, title_en, title_mr, title_hi, explanation_mr, explanation_hi, explanation_en, formula, contrastive_tips, examples)
VALUES (${esc(g.id)}, ${esc(g.title_en)}, ${esc(g.title_mr)}, ${esc(g.title_hi)}, ${esc(g.explanation_mr)}, ${esc(g.explanation_hi)}, ${esc(g.explanation_en)}, ${esc(g.formula)}, ${esc(g.contrastive_tips)}, ${escJson(g.examples)})
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;\n`;
}

// 5. SCENARIOS
sql += `\n-- --- 5. SCENARIOS (AI TUTOR) ---\n`;
for (const s of sandbox.SCENARIOS) {
  sql += `INSERT INTO public.scenarios (id, title_en, title_mr, title_hi, context_en, context_mr, context_hi, ai_role, user_role, initial_prompt, target_phrases, difficulty)
VALUES (${esc(s.id)}, ${esc(s.title_en)}, ${esc(s.title_mr)}, ${esc(s.title_hi)}, ${esc(s.context_en)}, ${esc(s.context_mr)}, ${esc(s.context_hi)}, ${esc(s.ai_role)}, ${esc(s.user_role)}, ${esc(s.initial_prompt)}, ${escJson(s.target_phrases)}, ${esc(s.difficulty)})
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;\n`;
}

// 6. QUIZ QUESTIONS
sql += `\n-- --- 6. QUIZ QUESTIONS ---\n`;
for (const q of sandbox.QUIZ_QUESTIONS) {
  sql += `INSERT INTO public.quiz_questions (lesson_id, question_type, prompt_en, prompt_mr, prompt_hi, options, correct_answer, explanation_mr, explanation_hi)
VALUES (${esc(q.lesson_id)}, ${esc(q.question_type)}, ${esc(q.prompt_en)}, ${esc(q.prompt_mr)}, ${esc(q.prompt_hi)}, ${escJson(q.options)}, ${esc(q.correct_answer)}, ${esc(q.explanation_mr)}, ${esc(q.explanation_hi)});\n`;
}

// 7. ACHIEVEMENTS
sql += `\n-- --- 7. ACHIEVEMENTS ---\n`;
for (const a of sandbox.ACHIEVEMENTS) {
  sql += `INSERT INTO public.achievements (id, code, title_en, title_mr, title_hi, description_en, description_mr, description_hi, icon, badge_color, xp_reward)
VALUES (${esc(a.id)}, ${esc(a.code)}, ${esc(a.title_en)}, ${esc(a.title_mr)}, ${esc(a.title_hi)}, ${esc(a.description_en)}, ${esc(a.description_mr)}, ${esc(a.description_hi)}, ${esc(a.icon)}, ${esc(a.badge_color)}, ${a.xp_reward})
ON CONFLICT (code) DO UPDATE SET title_en = EXCLUDED.title_en;\n`;
}

// 8. DAILY MISSIONS
sql += `\n-- --- 8. DAILY MISSIONS ---\n`;
for (const m of sandbox.DAILY_MISSIONS) {
  sql += `INSERT INTO public.daily_missions (id, title_en, title_mr, title_hi, target_type, target_count, xp_reward)
VALUES (${esc(m.id)}, ${esc(m.title_en)}, ${esc(m.title_mr)}, ${esc(m.title_hi)}, ${esc(m.target_type)}, ${m.target_count}, ${m.xp_reward})
ON CONFLICT (id) DO UPDATE SET title_en = EXCLUDED.title_en;\n`;
}

fs.mkdirSync(path.join(__dirname, '../supabase/seed'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '../supabase/seed/starter_curriculum.sql'), sql, 'utf8');
console.log('✅ Generated supabase/seed/starter_curriculum.sql successfully!');
