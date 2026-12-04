-- Données de départ (état après les migrations jusqu'à 0021 ; rejouer la 0022 après ce fichier pour BEYOND THE HORIZON :
-- KARMA archivé, Cotonou en vente, ticket unique 5 000 FCFA sans limite. Les tests la rejouent ainsi.)
-- Édition du KARMA (27 novembre 2026, 21 h à Lomé ; repoussée du 20 novembre), billetterie ouverte (migration 0018) :
--   early bird : 5 000 FCFA consommation incluse, 70 billets en ligne, en vente dès le 9 novembre jusqu'à la veille
--                à minuit, prolongé pour le KARMA jusqu'au 27 novembre 20:00 (migration 0021) ou épuisement ; codes promo possibles ;
--   standard   : 8 000 FCFA consommation incluse, vendu uniquement à la porte le jour de la soirée (affiché, jamais
--                réservable en ligne) ;
--   capacité générale : 100 ; pas de remise de groupe ;
--   tables (salons) de 6 personnes : 4 tables, 80 000 FCFA du 9 au 17 novembre, 100 000 FCFA du 18 au 27 novembre
--   (offre additionnelle, hors capacité générale ; affichées, mais réservées sur WhatsApp, jamais en ligne : voir sales.ts).

insert into events (slug, name, venue, city, country, starts_at, capacity, status) values
  ('la-teuf-karma',   'THE CROSSOVER au KARMA', 'KARMA', 'Lomé',    'Togo',  '2026-11-27T21:00:00Z', 100, 'on_sale'),
  ('la-teuf-cotonou', 'BEYOND THE HORIZON à Zone 5 Plage', 'Zone 5 Plage', 'Cotonou', 'Bénin', '2026-12-12T15:00:00Z', 100, 'soon');

-- Vente en ligne fermée le 27 novembre à 20 h (Lomé = UTC ; règle générale : la veille à minuit)
insert into ticket_types (event_id, kind, price_xof, quota, sales_start, sales_end, sort)
select id, 'early_bird', 5000, 70, '2026-11-09T00:00:00Z',
       '2026-11-27T20:00:00Z', 1
from events where slug = 'la-teuf-karma';

-- Standard : à la porte uniquement
insert into ticket_types (event_id, kind, price_xof, quota, door_only, sales_start, sales_end, sort)
select id, 'standard', 8000, 30, true, null, null, 2
from events where slug = 'la-teuf-karma';

insert into ticket_types (event_id, kind, price_xof, quota, seats, sales_start, sales_end, price_step_at, price_after_xof, sort)
select id, 'table', 80000, 4, 6, '2026-11-09T00:00:00Z', starts_at, '2026-11-18T00:00:00Z', 100000, 3
from events where slug = 'la-teuf-karma';
