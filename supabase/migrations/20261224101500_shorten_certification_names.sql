-- The A4 sidebar fits one line per name: longer titles push the sheet onto a second page.
-- The full titles stay on the linked verification pages.
update public.cv_certifications
set name = 'AI Fluency'
where url = 'https://academy.claude.com/verify/b881f2f8c2be154d1c8d5eab00e7c293';

update public.cv_certifications
set name = 'JavaScript Algorithms'
where url = 'https://www.freecodecamp.org/certification/b2b/javascript-algorithms-and-data-structures-v8';
