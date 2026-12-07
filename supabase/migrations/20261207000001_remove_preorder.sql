-- Pre-orders are gone: every product is in stock now.
-- The columns stay (harmless, and old orders may still carry the 'preorder' flag); just switch everything off.
update public.products set preorder = false, ships_from = null where preorder or ships_from is not null;
