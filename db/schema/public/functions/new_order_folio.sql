CREATE OR REPLACE FUNCTION public.new_order_folio()
  RETURNS text
  LANGUAGE sql
  SET search_path TO ''
  AS $function$
  select string_agg(
           substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1),
           '' order by g)
    from generate_series(1, 4) as g
$function$;

GRANT EXECUTE ON FUNCTION "public"."new_order_folio"() TO "anon", "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."new_order_folio"() FROM PUBLIC;
