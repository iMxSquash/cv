-- Most project names are descriptive ("Registre d'atelier"): the English page needs its own.
alter table public.cv_projects add column name_en text;
