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

GRANT EXECUTE ON FUNCTION "public"."orders_guard"() TO "postgres", "service_role";

COMMENT ON FUNCTION "public"."orders_guard"() IS 'Trigger de orders. Al insertar exige estado y aviso pendientes. Al actualizar: lo pedido es inmutable salvo borrar las notas de los platillos, los datos del cliente solo pasan a null, el estado solo avanza por order_status_transition_ok, entregado solo lo pone confirm_order_received, retirado solo lo pone withdraw_order y con el aviso todavía pendiente, un pedido retirado nunca cambia su aviso, y la hora de cada estado y del aviso la pone el trigger.';

REVOKE ALL ON FUNCTION "public"."orders_guard"() FROM PUBLIC;
