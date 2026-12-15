-- Shipping raised (Dec 2026): DE 6,19 €, international 30,99 €. Updates column defaults and the live settings row.
alter table public.site_settings
  alter column ship_de_cents set default 619,
  alter column ship_intl_cents set default 3099;
update public.site_settings set ship_de_cents = 619, ship_intl_cents = 3099 where id = 1;
