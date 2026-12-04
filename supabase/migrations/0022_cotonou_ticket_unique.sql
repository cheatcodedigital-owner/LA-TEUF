-- 04/12/2026 : billetterie de BEYOND THE HORIZON (Cotonou, samedi 12 décembre 2026) ouverte, KARMA archivé.
--
--  * Soirée à Zone 5 Playa (nouveau nom du lieu), de 14 h à 3 h à Cotonou (UTC+1) : 13:00 UTC. DJ sets dès 17 h,
--    activités surf et moto avec RIDERS & SEA dès 14 h. Les billets n'affichent que la date : rien à renvoyer.
--  * Règles propres à cette édition :
--      - ticket unique à 5 000 FCFA, consommation incluse, en ligne (tarif `early_bird`, seul tarif de la soirée) ;
--        vendu aussi à la porte le jour même au même tarif (hors site, aucun tarif `standard` en base) ;
--      - aucune limite de places, ni en ligne ni à la porte : quota nul, capacité de l'événement portée à 100 000 ;
--      - pas de salon (aucun tarif `table`), pas de billet à 8 000 FCFA ;
--      - vente en ligne fermée le jour de la soirée à midi (heure de Cotonou) : 12 décembre 11:00 UTC ;
--      - codes promo possibles (early bird), 10 billets maximum par commande (inchangé).
--  * THE CROSSOVER au KARMA (27 novembre) est passé : `ended` (la page affiche « Soirée terminée »).
-- Fermer ou rouvrir : `events.status` ici ET `status` dans src/data/events.ts, ensemble.

update events set status = 'ended' where slug = 'la-teuf-karma';

update events
   set name      = 'BEYOND THE HORIZON à Zone 5 Playa',
       venue     = 'Zone 5 Playa',
       starts_at = '2026-12-12T13:00:00Z',
       capacity  = 100000,
       status    = 'on_sale'
 where slug = 'la-teuf-cotonou';

-- Ticket unique en ligne, sans quota, jusqu'au 12 décembre à midi (Cotonou)
insert into ticket_types (event_id, kind, price_xof, quota, sales_start, sales_end, sort)
select id, 'early_bird', 5000, null, null, '2026-12-12T11:00:00Z', 1
  from events where slug = 'la-teuf-cotonou'
on conflict (event_id, kind) do update
   set price_xof = excluded.price_xof, quota = null, door_only = false,
       sales_start = null, sales_end = excluded.sales_end, sort = 1,
       price_step_at = null, price_after_xof = null;

-- Aucun autre tarif pour cette soirée (au cas où un standard ou une table aurait été créé à la main)
delete from ticket_types tt
 using events e
 where e.id = tt.event_id and e.slug = 'la-teuf-cotonou' and tt.kind <> 'early_bird'
   and not exists (select 1 from orders o where o.ticket_type_id = tt.id);
