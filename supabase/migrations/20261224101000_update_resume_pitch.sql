-- Pitch, availability and naming after the December 2026 resume review.
update public.cv_profile set
  about = E'Je crée des **sites web, des applications et des automatisations**. J\'ai monté mon propre workflow agentique avec Claude Code, Codex et Antigravity : chaque tâche part d\'un cahier des charges et les tests sont écrits avant le code. Un second modèle d\'IA cherche ensuite les bugs, les régressions et les failles de sécurité, et vérifie que le code répond bien à la demande. Quand les tests passent, je valide moi-même la mise en ligne.\nEn Master 1 Tech Lead, IA et Cybersécurité à Digital Campus Paris, je cherche une **alternance jusqu\'en septembre 2028**. Je suis disponible immédiatement, en présentiel ou à distance.',
  about_en = E'I build **websites, apps and automations**. I set up my own agentic workflow with Claude Code, Codex and Antigravity: every task starts from a written spec, and the tests come before the code. A second AI model then looks for bugs, regressions and security flaws, and checks that the code does what was asked. Once the tests pass, I approve the release myself.\nI am in the first year of a Master\'s in Tech Lead, AI and Cybersecurity at Digital Campus Paris, looking for a **work-study placement until September 2028**. I am available immediately, on site or remote.',
  quote = 'People ignore design that ignores people.',
  availability_title = 'Disponible immédiatement',
  availability_title_en = 'Available immediately',
  availability_detail = 'Alternance jusqu''en septembre 2028, en présentiel ou à distance',
  availability_detail_en = 'Work-study placement until September 2028, on site or remote'
where id = 1;

update public.cv_experiences set
  location = 'Trappes (78), hybride',
  location_en = 'Trappes (78), hybrid'
where company = 'FD Formation';

update public.cv_skills set label = 'React' where label = 'React JS';
update public.cv_skills set label = 'Next.js' where label = 'NextJS';
update public.cv_skills set label = 'PostgreSQL' where label = 'Postgresql';

update public.cv_tools set name = 'Claude Code', purpose = 'Développement agentique', purpose_en = 'Agentic development'
where name = 'Claude';

-- Order that fills the narrow column of the printable resume without gaps.
update public.cv_tools set sort_order = ranked.sort_order
from (values
  ('VS Code', 0), ('Figma', 1), ('Vercel', 2), ('Claude Code', 3),
  ('Adobe suite', 4), ('GitHub', 5), ('Supabase', 6)
) as ranked (name, sort_order)
where cv_tools.name = ranked.name;
