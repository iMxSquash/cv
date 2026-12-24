-- Apply once the release that reads `category`, `is_printed` and `headline_en` is live: older code
-- prints every project (the sheet would overflow) and has no English headline. Then save the profile
-- in /admin: SQL does not drop the cached resume, the pages would stay stale for up to a day.
update public.cv_profile set
  headline = 'Développeur full-stack & IA',
  headline_en = 'Full-Stack & AI Developer'
where id = 1;

update public.cv_projects set
  category = 'application',
  description_en = E'Multimodal route planner for Nantes Métropole with a multi-criteria scoring engine (time, CO2, comfort) and an OpenAPI-documented API\nJWT authentication with a single-use rotating HttpOnly refresh token, GDPR compliance (export, deletion, purge) and GitHub Actions CI'
where name = 'UrbanFlow';
update public.cv_projects set
  description_en = E'RAG voice assistant (pgvector, Gemini, Supabase Edge Functions) that answers only from its corpus and cites its sources\nCollaborative PWA for parents, teachers and experts: access rights enforced by RLS, AI key kept in server secrets'
where name = 'Zenko';
update public.cv_projects set
  description_en = E'Fact-checking platform in an Nx monorepo (Angular, NestJS) with an admin dashboard and JWT authentication\nTelegram fact-checking chatbot connected to the Vera API, built by a team of three'
where name = 'Vera';

insert into public.cv_projects (name, name_en, category, is_printed, description, description_en, stack, url, sort_order) values
  ('detailing.fr', null, 'website', false,
    'Annuaire national des detailers automobiles, créé chez FD Formation : recherche géolocalisée, pages SEO par région et par département, revendication de fiche',
    'National directory of car detailers, built at FD Formation: location-based search, SEO pages for each region and department, listing claims',
    '{Next.js,Supabase,Leaflet}', 'https://detailing.fr', 3),
  ('CMS pour detailers', 'CMS for detailers', 'website', false,
    'CMS multi-tenant conçu chez FD Formation : réservation, calendrier de disponibilité, galerie avant/après, pages modulables',
    'Multi-tenant CMS designed at FD Formation: booking, availability calendar, before/after gallery, modular pages',
    '{React,TypeScript,Supabase}', null, 4),
  ('Registre d''atelier', 'Workshop register', 'application', false,
    'Application Android hors ligne réalisée chez FD Formation : registre et suivi des véhicules en atelier, mesures NexPTG, PDF d''archive',
    'Offline Android app built at FD Formation: register and tracking of vehicles in the workshop, NexPTG measurements, archive PDFs',
    '{Capacitor,Android}', null, 5),
  ('Générateur d''articles SEO', 'SEO article generator', 'automation', false,
    'Outil développé chez FD Formation et intégré au CMS : génère par IA des articles optimisés pour le SEO',
    'Tool developed at FD Formation and built into the CMS: generates SEO-optimised articles with AI',
    '{PHP,Flask,Docker}', null, 6),
  ('Documents de formation', 'Training documents', 'automation', false,
    'Application Windows créée chez FD Formation : génère les documents de formation à partir des sessions',
    'Windows app created at FD Formation: generates training documents from the sessions',
    '{Electron}', null, 7);
