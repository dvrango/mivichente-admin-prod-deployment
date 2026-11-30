-- Short order folio, e.g. «A7K3» (mikitasks zsygx0wft; plan in the vault:
-- 04 Execution/plans/Folio corto del pedido.md).
--
-- The customer quotes it when something goes wrong, and the restaurant and the
-- support look the order up by it. It is public on purpose: it does not open
-- the order (the token still does), so it is never an access key.
--
-- Format: 4 characters from an alphabet without 0/O/1/I/L, so it can be read
-- aloud or copied from a screenshot. 31^4 is about 920 thousand values.
-- create_order draws again when one is already taken.

-- ---------------------------------------------------------------------------
-- Generator. Plain random: the folio is a label, not a secret.

create or replace function public.new_order_folio()
  returns text
  language sql
  volatile
  set search_path to ''
as $$
  select string_agg(
           substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1),
           '' order by g)
    from generate_series(1, 4) as g
$$;

revoke all on function public.new_order_folio() from public;

-- ---------------------------------------------------------------------------
-- Column. Added nullable, filled for the rows that already exist, then locked.

alter table public.orders add column folio text;

-- Pilot orders that already exist are the owner's test orders: no real
-- customer has one. They get a folio too, so the column can be mandatory.
do $$
declare
  r record;
  f text;
begin
  for r in select id from public.orders where folio is null loop
    loop
      f := public.new_order_folio();
      exit when not exists (select 1 from public.orders where folio = f);
    end loop;
    update public.orders set folio = f where id = r.id;
  end loop;
end
$$;

-- Every row gets a folio on insert, from any writer: create_order, the
-- service role and the check scripts alike. create_order does not pass one,
-- so its retry loop draws a new folio on each attempt.
alter table public.orders alter column folio set default public.new_order_folio();

alter table public.orders alter column folio set not null;

alter table public.orders
  add constraint orders_folio_format_check
  check (folio ~ '^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$');

alter table public.orders
  add constraint orders_folio_key unique (folio);

comment on column public.orders.folio is 'Folio corto que el cliente cita y el equipo busca (p. ej. A7K3). No abre el pedido: la llave sigue siendo el token. Lo pone create_order y nadie lo cambia después (orders_guard).';

-- ---------------------------------------------------------------------------
-- orders_guard: folio is set once. Backfill goes from null to a value; after
-- that it never changes and never goes back to null.

CREATE OR REPLACE FUNCTION public.orders_guard()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  if tg_op = 'INSERT' then
    if new.status <> 'pending'
       or new.notify_status <> 'pending'
       or new.notify_error is not null
       or new.notify_updated_at is not null
       or num_nonnulls(new.accepted_at, new.rejected_at, new.preparing_at,
                       new.on_the_way_at, new.delivered_at) > 0 then
      raise exception 'order_must_start_pending' using errcode = '23514';
    end if;
    return new;
  end if;

  -- Lo que el cliente pidió no cambia después de crearse.
  if (new.id, new.token, new.business_id, new.mode, new.subtotal_cents,
      new.delivery_fee_cents, new.total_cents, new.created_at)
     is distinct from
     (old.id, old.token, old.business_id, old.mode, old.subtotal_cents,
      old.delivery_fee_cents, old.total_cents, old.created_at) then
    raise exception 'order_is_immutable' using errcode = '42501';
  end if;

  -- El folio se pone una vez (al crear, o en el backfill de esta migración) y
  -- no cambia: ni se reescribe ni vuelve a null.
  if old.folio is not null and new.folio is distinct from old.folio then
    raise exception 'order_is_immutable' using errcode = '42501';
  end if;

  -- De los platillos, lo único que se puede hacer es borrar las notas: son
  -- texto libre y el cliente puede escribir ahí su teléfono o su casa, así que
  -- la retención tiene que poder quitarlas igual que los datos del cliente.
  if new.items is distinct from old.items
     and new.items is distinct from (
       select jsonb_agg(e || jsonb_build_object('note', null) order by ord)
         from jsonb_array_elements(old.items) with ordinality as t(e, ord)
     ) then
    raise exception 'order_is_immutable' using errcode = '42501';
  end if;

  -- Los datos del cliente solo se pueden borrar (retención), nunca reescribir.
  if (new.customer_name is distinct from old.customer_name and new.customer_name is not null)
     or (new.customer_phone is distinct from old.customer_phone and new.customer_phone is not null)
     or (new.delivery_lat is distinct from old.delivery_lat and new.delivery_lat is not null)
     or (new.delivery_lng is distinct from old.delivery_lng and new.delivery_lng is not null)
     or (new.delivery_directions is distinct from old.delivery_directions and new.delivery_directions is not null)
     or (new.delivery_references is distinct from old.delivery_references and new.delivery_references is not null)
     or (new.pays_with is distinct from old.pays_with and new.pays_with is not null) then
    raise exception 'order_customer_data_is_immutable' using errcode = '42501';
  end if;

  -- Las horas de estado solo las escribe este trigger.
  if (new.accepted_at, new.rejected_at, new.preparing_at, new.on_the_way_at, new.delivered_at)
     is distinct from
     (old.accepted_at, old.rejected_at, old.preparing_at, old.on_the_way_at, old.delivered_at) then
    raise exception 'order_status_times_are_managed' using errcode = '42501';
  end if;

  if new.status is distinct from old.status then
    if not public.order_status_transition_ok(old.status, new.status) then
      raise exception 'invalid_order_transition: % -> %', old.status, new.status
        using errcode = '23514';
    end if;

    -- Entregado lo marca solo el cliente, por confirm_order_received (security
    -- definer, corre como postgres). El servidor escribiendo directo no puede.
    if new.status = 'delivered' and current_user <> 'postgres' then
      raise exception 'only_customer_confirms_delivery' using errcode = '42501';
    end if;

    -- Withdrawn is only set by withdraw_order (security definer, runs as
    -- postgres), and only while the restaurant has not been told.
    if new.status = 'withdrawn' then
      if current_user <> 'postgres' then
        raise exception 'only_customer_withdraws' using errcode = '42501';
      end if;
      if old.notify_status <> 'pending' then
        raise exception 'order_already_notified' using errcode = '23514';
      end if;
    end if;

    case new.status
      when 'accepted' then new.accepted_at := now();
      when 'rejected' then new.rejected_at := now();
      when 'preparing' then new.preparing_at := now();
      when 'on_the_way' then new.on_the_way_at := now();
      when 'delivered' then new.delivered_at := now();
      -- No time of its own: it happens within the window, so created_at says
      -- when, and the retention counts 90 days from it.
      when 'withdrawn' then null;
    end case;
  end if;

  -- A withdrawn order is never announced to the restaurant.
  if new.status = 'withdrawn' and new.notify_status <> 'pending' then
    raise exception 'order_withdrawn' using errcode = '23514';
  end if;

  if new.notify_status is distinct from old.notify_status
     or new.notify_error is distinct from old.notify_error then
    new.notify_updated_at := now();
  elsif new.notify_updated_at is distinct from old.notify_updated_at then
    raise exception 'order_notify_time_is_managed' using errcode = '42501';
  end if;

  return new;
end;
$function$;

GRANT EXECUTE ON FUNCTION "public"."orders_guard"() TO "postgres";

COMMENT ON FUNCTION "public"."orders_guard"() IS 'Trigger de orders. Al insertar exige estado y aviso pendientes. Al actualizar: lo pedido es inmutable salvo borrar las notas de los platillos, los datos del cliente solo pasan a null, el estado solo avanza por order_status_transition_ok, entregado solo lo pone confirm_order_received, retirado solo lo pone withdraw_order y con el aviso todavía pendiente, un pedido retirado nunca cambia su aviso, y la hora de cada estado y del aviso la pone el trigger.';

REVOKE ALL ON FUNCTION "public"."orders_guard"() FROM PUBLIC;

CREATE OR REPLACE FUNCTION public.create_order (
  p_business_id          uuid,
  p_items                jsonb,
  p_mode                 text,
  p_customer_name        text,
  p_customer_phone       text,
  p_expected_total_cents integer,
  p_delivery_lat         double precision DEFAULT NULL::double precision,
  p_delivery_lng         double precision DEFAULT NULL::double precision,
  p_delivery_directions  text             DEFAULT NULL::text,
  p_delivery_references  text             DEFAULT NULL::text,
  p_pays_with            text             DEFAULT NULL::text
)
  RETURNS text
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
declare
  v_business    public.businesses%rowtype;
  v_name        text := nullif(btrim(p_customer_name), '');
  v_phone       text := regexp_replace(coalesce(p_customer_phone, ''), '\D', '', 'g');
  v_directions  text := nullif(btrim(p_delivery_directions), '');
  v_references  text := nullif(btrim(p_delivery_references), '');
  v_pays_with   text := nullif(btrim(p_pays_with), '');
  v_lat         double precision := p_delivery_lat;
  v_lng         double precision := p_delivery_lng;
  v_item        jsonb;
  v_service     public.business_services%rowtype;
  v_variant     public.business_service_variants%rowtype;
  v_variant_id  uuid;
  v_option_ids  uuid[];
  v_options     jsonb;
  v_options_sum integer;
  v_quantity    integer;
  v_note        text;
  v_unit        integer;
  v_subtotal    integer := 0;
  v_fee         integer;
  v_total       integer;
  v_snapshot    jsonb := '[]'::jsonb;
  v_token       text;
  v_attempt     integer;
begin
  select * into v_business
    from public.businesses b
   where b.id = p_business_id;

  if not found
     or not v_business.is_active
     or not v_business.accepts_orders
     or not v_business.order_tracking then
    raise exception 'orders_not_available' using errcode = 'P0001';
  end if;

  if coalesce(
       nullif(btrim(v_business.whatsapp_phone), ''),
       case when v_business.phone_is_whatsapp then nullif(btrim(v_business.phone), '') end
     ) is null then
    raise exception 'business_without_whatsapp' using errcode = 'P0001';
  end if;

  if p_mode is null or p_mode not in ('delivery', 'pickup') then
    raise exception 'invalid_mode' using errcode = '22023';
  end if;
  if p_mode = 'delivery' and not v_business.has_delivery then
    raise exception 'delivery_not_available' using errcode = 'P0001';
  end if;

  if v_name is null or char_length(v_name) > 80 then
    raise exception 'invalid_customer_name' using errcode = '22023';
  end if;

  -- Teléfono mexicano: 10 dígitos, con o sin 52 / 521 adelante.
  if char_length(v_phone) = 13 and left(v_phone, 3) = '521' then
    v_phone := right(v_phone, 10);
  elsif char_length(v_phone) = 12 and left(v_phone, 2) = '52' then
    v_phone := right(v_phone, 10);
  end if;
  if v_phone !~ '^[0-9]{10}$' then
    raise exception 'invalid_customer_phone' using errcode = '22023';
  end if;

  if v_pays_with is not null and char_length(v_pays_with) > 40 then
    raise exception 'invalid_pays_with' using errcode = '22023';
  end if;

  if p_mode = 'pickup' then
    -- Paso por él: no hay a dónde llevarlo.
    v_lat := null;
    v_lng := null;
    v_directions := null;
    v_references := null;
    v_fee := 0;
  else
    if (v_lat is null) <> (v_lng is null)
       or (v_lat is not null and (v_lat not between -90 and 90 or v_lng not between -180 and 180)) then
      raise exception 'invalid_location' using errcode = '22023';
    end if;
    if v_lat is null and v_directions is null then
      raise exception 'location_required' using errcode = '22023';
    end if;
    if (v_directions is not null and char_length(v_directions) > 300)
       or (v_references is not null and char_length(v_references) > 200) then
      raise exception 'invalid_location' using errcode = '22023';
    end if;
    v_fee := case
      when v_business.delivery_fee is null then null
      else round(v_business.delivery_fee * 100)::integer
    end;
  end if;

  if p_items is null
     or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) not between 1 and 50 then
    raise exception 'invalid_items' using errcode = '22023';
  end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    if jsonb_typeof(v_item) <> 'object'
       or coalesce(jsonb_typeof(v_item -> 'quantity'), 'missing') <> 'number'
       or (v_item ? 'option_ids' and jsonb_typeof(v_item -> 'option_ids') not in ('array', 'null')) then
      raise exception 'invalid_items' using errcode = '22023';
    end if;

    v_quantity := (v_item ->> 'quantity')::numeric;
    if v_quantity::numeric <> (v_item ->> 'quantity')::numeric or v_quantity not between 1 and 99 then
      raise exception 'invalid_items' using errcode = '22023';
    end if;

    v_note := nullif(btrim(v_item ->> 'note'), '');
    if v_note is not null and char_length(v_note) > 200 then
      raise exception 'invalid_items' using errcode = '22023';
    end if;

    select * into v_service
      from public.business_services s
     where s.id = (v_item ->> 'service_id')::uuid
       and s.business_id = v_business.id
       and s.is_published;
    if not found then
      raise exception 'item_not_available' using errcode = 'P0001';
    end if;

    -- Tamaño: si el platillo tiene tamaños, uno es obligatorio y fija el precio.
    v_variant_id := (v_item ->> 'variant_id')::uuid;
    if exists (select 1 from public.business_service_variants v where v.service_id = v_service.id) then
      select * into v_variant
        from public.business_service_variants v
       where v.id = v_variant_id
         and v.service_id = v_service.id;
      if not found then
        raise exception 'item_not_available' using errcode = 'P0001';
      end if;
      v_unit := round(v_variant.price * 100)::integer;
    else
      if v_variant_id is not null then
        raise exception 'item_not_available' using errcode = 'P0001';
      end if;
      if v_service.price is null then
        raise exception 'item_without_price' using errcode = 'P0001';
      end if;
      v_variant := null;
      v_unit := round(v_service.price * 100)::integer;
    end if;

    -- Opciones: cada una de un grupo de este platillo, sin repetir, y cada
    -- grupo dentro de su mínimo y máximo (un grupo obligatorio sin elegir falla).
    select coalesce(array_agg(x::uuid), '{}')
      into v_option_ids
      from jsonb_array_elements_text(coalesce(nullif(v_item -> 'option_ids', 'null'::jsonb), '[]'::jsonb)) x;

    if cardinality(v_option_ids) <> (select count(distinct o) from unnest(v_option_ids) o) then
      raise exception 'invalid_items' using errcode = '22023';
    end if;

    if cardinality(v_option_ids) <> (
      select count(*)
        from public.business_service_options o
        join public.business_service_option_groups g on g.id = o.group_id
       where o.id = any (v_option_ids)
         and g.service_id = v_service.id
    ) then
      raise exception 'item_not_available' using errcode = 'P0001';
    end if;

    if exists (
      select 1
        from public.business_service_option_groups g
        left join public.business_service_options o
          on o.group_id = g.id and o.id = any (v_option_ids)
       where g.service_id = v_service.id
       group by g.id, g.min_select, g.max_select
      having count(o.id) < g.min_select
          or (g.max_select is not null and count(o.id) > g.max_select)
    ) then
      raise exception 'item_options_invalid' using errcode = 'P0001';
    end if;

    select coalesce(sum(round(o.price_delta * 100))::integer, 0),
           coalesce(
             jsonb_agg(
               jsonb_build_object(
                 'group_id', g.id,
                 'group_name', g.name,
                 'option_id', o.id,
                 'name', o.name,
                 'price_delta_cents', round(o.price_delta * 100)::integer
               )
               order by g.order_index, g.created_at, g.id, o.order_index, o.created_at, o.id
             ),
             '[]'::jsonb
           )
      into v_options_sum, v_options
      from public.business_service_options o
      join public.business_service_option_groups g on g.id = o.group_id
     where o.id = any (v_option_ids);

    v_unit := v_unit + v_options_sum;
    v_subtotal := v_subtotal + v_unit * v_quantity;

    v_snapshot := v_snapshot || jsonb_build_array(jsonb_build_object(
      'service_id', v_service.id,
      'name', v_service.name,
      'variant_id', v_variant.id,
      'variant_name', v_variant.name,
      'options', v_options,
      'quantity', v_quantity,
      'unit_price_cents', v_unit,
      'line_total_cents', v_unit * v_quantity,
      'note', v_note
    ));
  end loop;

  v_total := v_subtotal + coalesce(v_fee, 0);

  -- El cliente acepta un total en la app; si el menú o el envío cambiaron
  -- desde entonces, no se guarda un importe distinto del que vio.
  if p_expected_total_cents is distinct from v_total then
    raise exception 'price_changed' using errcode = 'P0001';
  end if;

  -- The folio is random, so a taken one raises unique_violation and we draw
  -- again. Ten clashes in a row is not chance: it is raised, not hidden.
  for v_attempt in 1..10 loop
    begin
      insert into public.orders (
        business_id, mode, items, subtotal_cents, delivery_fee_cents, total_cents,
        customer_name, customer_phone, delivery_lat, delivery_lng,
        delivery_directions, delivery_references, pays_with
      ) values (
        v_business.id, p_mode, v_snapshot, v_subtotal, v_fee, v_total,
        v_name, v_phone, v_lat, v_lng,
        v_directions, v_references, v_pays_with
      )
      returning token into v_token;
      exit;
    exception when unique_violation then
      if v_attempt = 10 then
        raise;
      end if;
    end;
  end loop;

  return v_token;
end;
$function$;

GRANT EXECUTE
  ON FUNCTION "public"."create_order"(uuid, jsonb, text, text, text, integer, double precision, double precision, text, text, text)
  TO "anon", "authenticated", "postgres";

COMMENT ON FUNCTION "public"."create_order"(uuid, jsonb, text, text, text, integer, double precision, double precision, text, text, text) IS 'Crea un pedido del flujo con estados y devuelve su token. p_items: [{service_id, variant_id?, option_ids?, quantity, note?}]. Los precios salen del menú vigente; price_changed si el total no es p_expected_total_cents. Errores (mensaje): orders_not_available, business_without_whatsapp, delivery_not_available, item_not_available, item_without_price, item_options_invalid, price_changed (P0001); invalid_mode, invalid_customer_name, invalid_customer_phone, invalid_pays_with, invalid_location, location_required, invalid_items (22023).';

REVOKE ALL ON FUNCTION "public"."create_order"(uuid, jsonb, text, text, text, integer, double precision, double precision, text, text, text) FROM PUBLIC;

-- get_order gains a column. CREATE OR REPLACE cannot change a RETURNS TABLE
-- shape, so the old function goes first. Its grants are reapplied below.
drop function if exists public.get_order(text);

CREATE FUNCTION public.get_order (
  p_token text
)
  RETURNS TABLE (
    business_id        uuid,
    status             text,
    mode               text,
    items              jsonb,
    subtotal_cents     integer,
    delivery_fee_cents integer,
    total_cents        integer,
    notify_status      text,
    created_at         timestamp with time zone,
    accepted_at        timestamp with time zone,
    rejected_at        timestamp with time zone,
    preparing_at       timestamp with time zone,
    on_the_way_at      timestamp with time zone,
    delivered_at       timestamp with time zone,
    folio              text
  )
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
  select o.business_id, o.status, o.mode, o.items, o.subtotal_cents,
         o.delivery_fee_cents, o.total_cents, o.notify_status, o.created_at,
         o.accepted_at, o.rejected_at, o.preparing_at, o.on_the_way_at,
         o.delivered_at, o.folio
    from public.orders o
   where o.token = p_token;
$function$;

GRANT EXECUTE ON FUNCTION "public"."get_order"(text) TO "anon", "authenticated", "postgres";

COMMENT ON FUNCTION "public"."get_order"(text) IS 'El pedido del token, sin datos del cliente (nombre, teléfono, ubicación): quien tiene el token ya los conoce, y un token filtrado expone menos. Incluye el folio, que es público. Token inexistente: sin filas.';

REVOKE ALL ON FUNCTION "public"."get_order"(text) FROM PUBLIC;
