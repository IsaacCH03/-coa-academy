-- Curso oficial en vivo: Desarrollo de Software con IA.
-- La información comercial detallada permanece en lib/courses.ts; este registro
-- enlaza inscripciones, matrículas, administración y grupos privados existentes.
insert into public.courses (title, slug, description, status, delivery_mode)
values (
  'Desarrollo de Software con IA',
  'desarrollo-de-software-con-ia',
  'Aprende a crear aplicaciones funcionales con Python y herramientas de inteligencia artificial como apoyo durante el desarrollo.',
  'published',
  'live_group'
)
on conflict (slug) do update
set title = excluded.title,
    description = excluded.description,
    status = excluded.status,
    delivery_mode = excluded.delivery_mode;
