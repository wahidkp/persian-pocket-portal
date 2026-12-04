create or replace function public.generate_public_id(p_kind text) returns text language plpgsql set search_path = public as $$
declare v text; n int;
begin
  loop
    v := 'AX-' || (100000 + floor(random()*900000))::int;
    insert into apexnet_public_ids(public_id, kind) values (v, p_kind) on conflict do nothing;
    get diagnostics n = row_count;
    if n = 1 then return v; end if;
  end loop;
end $$;

create or replace function public.apexnet_assign_public_id() returns trigger language plpgsql set search_path = public as $$
declare v_tag text; v_kind text;
begin
  v_kind := case tg_table_name when 'apexnet_services' then 'service' when 'apexnet_payments' then 'payment' else 'ticket' end;
  if new.public_id is null then
    new.public_id := generate_public_id(v_kind);
  end if;
  if tg_table_name = 'apexnet_services' then
    if new.service_code is null then new.service_code := new.public_id; end if;
    if new.service_tag is null then
      loop
        v_tag := lower(encode(gen_random_bytes(4),'hex'));
        insert into apexnet_service_tag_registry(tag) values (v_tag) on conflict do nothing;
        exit when found;
      end loop;
      new.service_tag := v_tag;
    end if;
  end if;
  return new;
end $$;
create trigger apexnet_services_public_id before insert on public.apexnet_services for each row execute function public.apexnet_assign_public_id();
create trigger apexnet_payments_public_id before insert on public.apexnet_payments for each row execute function public.apexnet_assign_public_id();
create trigger apexnet_tickets_public_id before insert on public.apexnet_support_tickets for each row execute function public.apexnet_assign_public_id();

create or replace function public.apexnet_wallet_move(p_user bigint, p_delta bigint, p_type apexnet_transaction_type, p_key text, p_ref text, p_desc text)
returns bigint language plpgsql set search_path = public as $$
declare v_bal bigint;
begin
  select balance_after_toman into v_bal from apexnet_wallet_transactions where idempotency_key = p_key;
  if found then return v_bal; end if;
  select balance_toman into v_bal from apexnet_users where id = p_user for update;
  if not found then raise exception 'user_not_found'; end if;
  if v_bal + p_delta < 0 then raise exception 'insufficient_balance'; end if;
  update apexnet_users set balance_toman = v_bal + p_delta, updated_at = now() where id = p_user;
  insert into apexnet_wallet_transactions(user_id, type, amount_toman, balance_after_toman, reference_id, idempotency_key, description)
    values (p_user, p_type, p_delta, v_bal + p_delta, p_ref, p_key, coalesce(p_desc,''));
  return v_bal + p_delta;
end $$;

create or replace function public.apexnet_admin_adjust_wallet(p_user_id bigint, p_amount bigint, p_idempotency_key text, p_description text)
returns jsonb language plpgsql set search_path = public as $$
declare v_before bigint; v_after bigint;
begin
  if exists (select 1 from apexnet_wallet_transactions where idempotency_key = p_idempotency_key) then return jsonb_build_object('error','duplicate'); end if;
  select balance_toman into v_before from apexnet_users where id = p_user_id for update;
  if not found then return jsonb_build_object('error','not_found'); end if;
  if p_amount = 0 then return jsonb_build_object('error','invalid'); end if;
  if v_before + p_amount < 0 then return jsonb_build_object('error','insufficient_balance'); end if;
  v_after := apexnet_wallet_move(p_user_id, p_amount, 'adjustment', p_idempotency_key, null, p_description);
  return jsonb_build_object('before', v_before, 'after', v_after);
end $$;

create or replace function public.apexnet_check_discount(p_code text, p_user_id bigint, p_order_type text, p_amount bigint, p_lock boolean default false)
returns jsonb language plpgsql set search_path = public as $$
declare d discount_codes; v_used int; v_off bigint;
begin
  if p_lock then select * into d from discount_codes where code = upper(trim(p_code)) for update;
  else select * into d from discount_codes where code = upper(trim(p_code)); end if;
  if not found then return jsonb_build_object('ok',false,'reason','not_found'); end if;
  if not d.enabled then return jsonb_build_object('ok',false,'reason','disabled'); end if;
  if d.expires_at is not null and d.expires_at <= now() then return jsonb_build_object('ok',false,'reason','expired'); end if;
  if d.starts_at is not null and d.starts_at > now() then return jsonb_build_object('ok',false,'reason','not_started'); end if;
  if d.applies_to <> 'both' and d.applies_to <> p_order_type then return jsonb_build_object('ok',false,'reason','wrong_order_type','appliesTo',d.applies_to); end if;
  if d.usage_limit is not null and d.used_count >= d.usage_limit then return jsonb_build_object('ok',false,'reason','usage_limit_reached'); end if;
  select count(*) into v_used from discount_code_usages where discount_code_id = d.id and user_id = p_user_id;
  if v_used >= d.usage_limit_per_user then return jsonb_build_object('ok',false,'reason','user_limit_reached'); end if;
  if d.min_order_toman is not null and p_amount < d.min_order_toman then return jsonb_build_object('ok',false,'reason','min_order_not_met','minOrder',d.min_order_toman); end if;
  if d.discount_type = 'percent' then v_off := floor(p_amount * d.discount_value / 100); else v_off := floor(d.discount_value); end if;
  if d.max_discount_toman is not null then v_off := least(v_off, d.max_discount_toman); end if;
  v_off := greatest(0, least(v_off, p_amount));
  return jsonb_build_object('ok',true,'id',d.id,'code',d.code,'discountAmount',v_off,'finalAmount',p_amount - v_off);
end $$;

create or replace function public.apexnet_release_discount(p_payment_key text) returns void language plpgsql set search_path = public as $$
declare u discount_code_usages;
begin
  delete from discount_code_usages where payment_key = p_payment_key returning * into u;
  if found and u.discount_code_id is not null then
    update discount_codes set used_count = greatest(0, used_count - 1), updated_at = now() where id = u.discount_code_id;
  end if;
end $$;

create or replace function public.apexnet_apply_draft_discount(p_draft apexnet_purchase_drafts, p_order_type text, p_amount bigint)
returns jsonb language plpgsql set search_path = public as $$
declare r jsonb;
begin
  if p_draft.discount_code is null then return jsonb_build_object('base',p_amount,'off',0,'final',p_amount,'code',null); end if;
  r := apexnet_check_discount(p_draft.discount_code, p_draft.user_id, p_order_type, p_amount, true);
  if not (r->>'ok')::boolean then
    return jsonb_build_object('error','discount_invalid','reason',r->>'reason','minOrder',r->'minOrder','appliesTo',r->'appliesTo');
  end if;
  return jsonb_build_object('base',p_amount,'off',(r->>'discountAmount')::bigint,'final',(r->>'finalAmount')::bigint,'code',r->>'code','id',r->>'id');
end $$;

create or replace function public.apexnet_reserve_purchase(p_user_id bigint, p_idempotency_key text, p_service_id uuid, p_client_uuid text)
returns jsonb language plpgsql set search_path = public as $$
declare dr apexnet_purchase_drafts; sv apexnet_servers; u apexnet_users; v_amount bigint; d jsonb; v_final bigint; v_pub text; s apexnet_services;
begin
  select * into dr from apexnet_purchase_drafts where user_id = p_user_id for update;
  if not found or dr.idempotency_key <> p_idempotency_key then return jsonb_build_object('error','not_found'); end if;
  if dr.expires_at <= now() then return jsonb_build_object('error','expired'); end if;
  if dr.step = 'processing' then return jsonb_build_object('error','already_processing'); end if;
  if dr.step <> 'review' or dr.server_id is null or dr.volume_gb is null or dr.duration_days is null then return jsonb_build_object('error','invalid_state'); end if;
  select * into sv from apexnet_servers where id = dr.server_id;
  if not found or not sv.enabled or sv.health_status <> 'healthy' or sv.price_per_gb_day_toman < 1 then return jsonb_build_object('error','server_unavailable'); end if;
  v_amount := sv.price_per_gb_day_toman * dr.volume_gb * dr.duration_days;
  d := apexnet_apply_draft_discount(dr, 'purchase', v_amount);
  if d ? 'error' then return d; end if;
  v_final := (d->>'final')::bigint;
  select * into u from apexnet_users where id = p_user_id for update;
  if u.balance_toman < v_final then return jsonb_build_object('error','insufficient_balance','required',v_final,'balance',u.balance_toman); end if;
  v_pub := generate_public_id('service');
  insert into apexnet_services(id, public_id, user_id, server_id, client_uuid, client_email, volume_gb, duration_days, expires_at, status)
    values (p_service_id, v_pub, p_user_id, sv.id, p_client_uuid, v_pub, dr.volume_gb, dr.duration_days, now() + make_interval(days => dr.duration_days), 'provisioning')
    returning * into s;
  if v_final > 0 then
    perform apexnet_wallet_move(p_user_id, -v_final, 'service_purchase', 'purchase:' || p_idempotency_key, s.id::text, 'Service purchase ' || v_pub);
  end if;
  insert into apexnet_payments(user_id, amount_toman, method, provider, provider_reference, status, idempotency_key)
    values (p_user_id, v_final, 'wallet', 'wallet', s.id::text, 'paid', 'purchase-payment:' || p_idempotency_key);
  if d->>'code' is not null then
    insert into discount_code_usages(discount_code_id, code, user_id, order_type, amount_before_toman, amount_discounted_toman, amount_after_toman, payment_key, service_id)
      values ((d->>'id')::uuid, d->>'code', p_user_id, 'purchase', v_amount, (d->>'off')::bigint, v_final, 'purchase:' || p_idempotency_key, s.id);
    update discount_codes set used_count = used_count + 1, updated_at = now() where id = (d->>'id')::uuid;
  end if;
  update apexnet_purchase_drafts set step = 'processing', service_id = s.id, updated_at = now() where user_id = p_user_id;
  return jsonb_build_object('serviceId', s.id, 'publicId', v_pub, 'clientUuid', p_client_uuid, 'clientEmail', v_pub, 'userId', p_user_id,
    'server', to_jsonb(sv), 'volumeGb', dr.volume_gb, 'durationDays', dr.duration_days, 'amountToman', v_final,
    'baseAmountToman', v_amount, 'discountAmountToman', (d->>'off')::bigint, 'discountCode', d->>'code');
end $$;

create or replace function public.apexnet_complete_purchase(p_service_id uuid, p_user_id bigint, p_config_link text)
returns jsonb language plpgsql set search_path = public as $$
declare s apexnet_services; v_paid int;
begin
  update apexnet_services set status = 'active', config_link = p_config_link, provisioning_error = null, updated_at = now()
    where id = p_service_id and user_id = p_user_id and status in ('provisioning','pending') returning * into s;
  if not found then return jsonb_build_object('error','not_found'); end if;
  delete from apexnet_purchase_drafts where user_id = p_user_id;
  select count(*) into v_paid from apexnet_services where user_id = p_user_id and not is_trial and status in ('active','expired');
  if v_paid = 1 and exists (select 1 from apexnet_users where id = p_user_id and has_used_trial) then
    update apexnet_trial_settings set total_converted_to_purchase = total_converted_to_purchase + 1, updated_at = now() where id;
  end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.apexnet_refund_purchase(p_service_id uuid, p_user_id bigint, p_amount bigint, p_reason text)
returns jsonb language plpgsql set search_path = public as $$
declare s apexnet_services; p apexnet_payments; v_bal bigint; v_status apexnet_service_status;
begin
  select * into s from apexnet_services where id = p_service_id and user_id = p_user_id for update;
  if not found then return jsonb_build_object('error','not_found'); end if;
  if s.status in ('failed','cancelled') then return jsonb_build_object('ok', true, 'duplicate', true); end if;
  select * into p from apexnet_payments where provider_reference = s.id::text and method = 'wallet' for update;
  v_status := case when p_reason = 'cancelled_by_admin' then 'cancelled'::apexnet_service_status else 'failed'::apexnet_service_status end;
  update apexnet_services set status = v_status, provisioning_error = p_reason, updated_at = now() where id = s.id;
  if coalesce(p.amount_toman, p_amount) > 0 then
    v_bal := apexnet_wallet_move(p_user_id, coalesce(p.amount_toman, p_amount), 'refund', 'refund:' || s.id, s.id::text, 'Refund ' || s.public_id);
  end if;
  if p.id is not null then
    update apexnet_payments set status = 'refunded', updated_at = now() where id = p.id;
    perform apexnet_release_discount(replace(p.idempotency_key, 'purchase-payment:', 'purchase:'));
  end if;
  delete from apexnet_purchase_drafts where user_id = p_user_id and service_id = s.id;
  return jsonb_build_object('ok', true, 'newBalance', v_bal);
end $$;

create or replace function public.apexnet_reserve_renewal(p_user_id bigint, p_idempotency_key text, p_panel_expiry_ms bigint)
returns jsonb language plpgsql set search_path = public as $$
declare dr apexnet_purchase_drafts; s apexnet_services; sv apexnet_servers; u apexnet_users; v_amount bigint; d jsonb; v_final bigint; v_prev timestamptz; v_next timestamptz; v_vol int;
begin
  select * into dr from apexnet_purchase_drafts where user_id = p_user_id for update;
  if not found or dr.idempotency_key <> p_idempotency_key then return jsonb_build_object('error','not_found'); end if;
  if dr.expires_at <= now() then return jsonb_build_object('error','expired'); end if;
  if dr.step = 'processing' then return jsonb_build_object('error','already_processing'); end if;
  if dr.step <> 'renew:review' or dr.service_id is null or dr.duration_days is null then return jsonb_build_object('error','invalid_state'); end if;
  select * into s from apexnet_services where id = dr.service_id and user_id = p_user_id for update;
  if not found or s.status not in ('active','expired') then return jsonb_build_object('error','not_found'); end if;
  select * into sv from apexnet_servers where id = s.server_id;
  if not found or sv.price_per_gb_day_toman < 1 then return jsonb_build_object('error','server_unavailable'); end if;
  v_vol := ceil(coalesce(s.volume_gb_exact, s.volume_gb));
  v_amount := sv.price_per_gb_day_toman * v_vol * dr.duration_days;
  d := apexnet_apply_draft_discount(dr, 'renewal', v_amount);
  if d ? 'error' then return d; end if;
  v_final := (d->>'final')::bigint;
  select * into u from apexnet_users where id = p_user_id for update;
  if u.balance_toman < v_final then return jsonb_build_object('error','insufficient_balance','required',v_final,'balance',u.balance_toman); end if;
  v_prev := s.expires_at;
  if p_panel_expiry_ms > 0 then v_prev := greatest(v_prev, to_timestamp(p_panel_expiry_ms / 1000.0)); end if;
  v_next := greatest(v_prev, now()) + make_interval(days => dr.duration_days);
  if v_final > 0 then
    perform apexnet_wallet_move(p_user_id, -v_final, 'service_renewal', 'renewal:' || p_idempotency_key, s.id::text, 'Service renewal ' || s.public_id);
  end if;
  if d->>'code' is not null then
    insert into discount_code_usages(discount_code_id, code, user_id, order_type, amount_before_toman, amount_discounted_toman, amount_after_toman, payment_key, service_id)
      values ((d->>'id')::uuid, d->>'code', p_user_id, 'renewal', v_amount, (d->>'off')::bigint, v_final, 'renewal:' || p_idempotency_key, s.id);
    update discount_codes set used_count = used_count + 1, updated_at = now() where id = (d->>'id')::uuid;
  end if;
  update apexnet_purchase_drafts set step = 'processing', quoted_price_toman = v_final, updated_at = now() where user_id = p_user_id;
  return jsonb_build_object('idempotencyKey', p_idempotency_key, 'serviceId', s.id, 'clientUuid', s.client_uuid, 'clientEmail', s.client_email,
    'userId', p_user_id, 'server', to_jsonb(sv), 'volumeGb', coalesce(s.volume_gb_exact, s.volume_gb), 'durationDays', dr.duration_days,
    'amountToman', v_final, 'baseAmountToman', v_amount, 'discountAmountToman', (d->>'off')::bigint, 'discountCode', d->>'code',
    'previousExpiresAt', v_prev, 'nextExpiresAt', v_next);
end $$;

create or replace function public.apexnet_complete_renewal(p_service_id uuid, p_user_id bigint, p_duration_days int, p_next_expires timestamptz)
returns jsonb language plpgsql set search_path = public as $$
begin
  update apexnet_services set status = 'active', expires_at = p_next_expires, duration_days = duration_days + p_duration_days,
    warned_85 = false, warned_100 = false, warned_exp = false, warned_exp5 = false, warned_expired = false, updated_at = now()
    where id = p_service_id and user_id = p_user_id;
  if not found then return jsonb_build_object('error','not_found'); end if;
  delete from apexnet_purchase_drafts where user_id = p_user_id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.apexnet_refund_renewal(p_user_id bigint, p_service_id uuid, p_amount bigint, p_idempotency_key text, p_reason text)
returns jsonb language plpgsql set search_path = public as $$
declare v_paid bigint; v_bal bigint;
begin
  select -amount_toman into v_paid from apexnet_wallet_transactions where idempotency_key = 'renewal:' || p_idempotency_key and user_id = p_user_id;
  if coalesce(v_paid, 0) > 0 then
    v_bal := apexnet_wallet_move(p_user_id, v_paid, 'refund', 'renewal-refund:' || p_idempotency_key, p_service_id::text, 'Renewal refund: ' || coalesce(p_reason,''));
  end if;
  perform apexnet_release_discount('renewal:' || p_idempotency_key);
  delete from apexnet_purchase_drafts where user_id = p_user_id;
  return jsonb_build_object('ok', true, 'newBalance', v_bal);
end $$;

create or replace function public.apexnet_reserve_trial(p_user_id bigint, p_idempotency_key text, p_service_id uuid, p_client_uuid text)
returns jsonb language plpgsql set search_path = public as $$
declare t apexnet_trial_settings; sv apexnet_servers; u apexnet_users; v_pub text;
begin
  select * into t from apexnet_trial_settings where id for update;
  if not found or not t.enabled then return jsonb_build_object('error','trial_disabled'); end if;
  select * into u from apexnet_users where id = p_user_id for update;
  if not found then return jsonb_build_object('error','not_found'); end if;
  if u.has_used_trial then return jsonb_build_object('error','trial_already_used'); end if;
  select * into sv from apexnet_servers where id = t.server_id;
  if not found or not sv.enabled or sv.health_status <> 'healthy' then return jsonb_build_object('error','server_unavailable'); end if;
  v_pub := generate_public_id('service');
  insert into apexnet_services(id, public_id, user_id, server_id, client_uuid, client_email, is_trial, volume_gb, volume_gb_exact, duration_days, expires_at, status)
    values (p_service_id, v_pub, p_user_id, sv.id, p_client_uuid, v_pub, true, ceil(t.volume_gb), t.volume_gb, t.duration_days, now() + make_interval(days => t.duration_days), 'provisioning');
  update apexnet_users set has_used_trial = true, updated_at = now() where id = p_user_id;
  update apexnet_trial_settings set total_claimed = total_claimed + 1, updated_at = now() where id;
  return jsonb_build_object('serviceId', p_service_id, 'publicId', v_pub, 'clientUuid', p_client_uuid, 'clientEmail', v_pub, 'userId', p_user_id,
    'server', to_jsonb(sv), 'volumeGb', t.volume_gb, 'durationDays', t.duration_days);
end $$;

create or replace function public.apexnet_complete_trial(p_service_id uuid, p_user_id bigint, p_config_link text)
returns jsonb language plpgsql set search_path = public as $$
begin
  update apexnet_services set status = 'active', config_link = p_config_link, updated_at = now() where id = p_service_id and user_id = p_user_id and is_trial;
  if not found then return jsonb_build_object('error','not_found'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.apexnet_refund_trial(p_service_id uuid, p_user_id bigint, p_reason text)
returns jsonb language plpgsql set search_path = public as $$
begin
  update apexnet_services set status = 'failed', provisioning_error = p_reason, updated_at = now()
    where id = p_service_id and user_id = p_user_id and is_trial and status in ('provisioning','pending');
  if not found then return jsonb_build_object('ok', true, 'duplicate', true); end if;
  update apexnet_users set has_used_trial = false, updated_at = now() where id = p_user_id;
  update apexnet_trial_settings set total_claimed = greatest(0, total_claimed - 1), updated_at = now() where id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.apexnet_mark_expired_services() returns void language sql set search_path = public as $$
  update apexnet_services set status = 'expired', updated_at = now() where status = 'active' and expires_at <= now();
$$;

create or replace function public.apexnet_create_card_payment(p_user_id bigint, p_amount bigint)
returns jsonb language plpgsql set search_path = public as $$
declare st apexnet_payment_settings; c apexnet_payment_cards; v_open int; p apexnet_payments;
begin
  select * into st from apexnet_payment_settings where id;
  if not found or not st.card_enabled then return jsonb_build_object('error','disabled'); end if;
  if p_amount < st.min_amount_toman or p_amount > st.max_amount_toman then return jsonb_build_object('error','amount'); end if;
  perform 1 from apexnet_users where id = p_user_id for update;
  update apexnet_payments set status = 'expired', updated_at = now() where user_id = p_user_id and method = 'card' and status = 'pending_receipt' and expires_at < now();
  select count(*) into v_open from apexnet_payments where user_id = p_user_id and method = 'card' and status in ('pending_receipt','pending');
  if v_open >= 3 then return jsonb_build_object('error','limit'); end if;
  select * into c from apexnet_payment_cards where enabled order by last_assigned_at asc nulls first, sort_order, created_at limit 1 for update;
  if not found then return jsonb_build_object('error','no_card'); end if;
  update apexnet_payment_cards set last_assigned_at = now() where id = c.id;
  insert into apexnet_payments(user_id, amount_toman, card_id, method, provider, status, expires_at)
    values (p_user_id, p_amount, c.id, 'card', 'card', 'pending_receipt', now() + make_interval(mins => st.pay_window_minutes)) returning * into p;
  return jsonb_build_object('id', p.id, 'publicId', p.public_id);
end $$;

create or replace function public.apexnet_approve_card_payment(p_payment_id uuid, p_admin text)
returns jsonb language plpgsql set search_path = public as $$
declare p apexnet_payments; v_after bigint;
begin
  select * into p from apexnet_payments where id = p_payment_id and method = 'card' for update;
  if not found then return jsonb_build_object('error','not_found'); end if;
  if p.status <> 'pending' then return jsonb_build_object('error','handled','status',p.status); end if;
  v_after := apexnet_wallet_move(p.user_id, p.amount_toman, 'deposit', 'card:' || p.id, p.id::text, 'Card top-up ' || p.public_id);
  update apexnet_payments set status = 'approved', reviewed_by = p_admin, reviewed_at = now(), updated_at = now() where id = p.id;
  if p.card_id is not null then update apexnet_payment_cards set total_received_toman = total_received_toman + p.amount_toman where id = p.card_id; end if;
  return jsonb_build_object('ok', true, 'after', v_after);
end $$;

create or replace function public.apexnet_reward_referral_on_join(p_referral_id uuid)
returns jsonb language plpgsql set search_path = public as $$
declare r apexnet_referrals; st apexnet_referral_settings; v_bal bigint;
begin
  select * into st from apexnet_referral_settings where id;
  if not found or not st.enabled or st.reward_toman <= 0 then return jsonb_build_object('paid', false); end if;
  select * into r from apexnet_referrals where id = p_referral_id for update;
  if not found or r.reward_status = 'paid' then return jsonb_build_object('paid', false); end if;
  v_bal := apexnet_wallet_move(r.referrer_user_id, st.reward_toman, 'referral_reward', 'referral:' || r.id, r.id::text, 'Referral reward');
  update apexnet_referrals set reward_status = 'paid', reward_toman = st.reward_toman, reward_amount_toman = st.reward_toman, rewarded_at = now() where id = r.id;
  return jsonb_build_object('paid', true, 'referrerUserId', r.referrer_user_id, 'rewardToman', st.reward_toman, 'newBalance', v_bal);
end $$;

create or replace function public.apexnet_prepare_referral_reward(p_user_id bigint, p_service_id uuid)
returns jsonb language plpgsql set search_path = public as $$
declare r apexnet_referrals; st apexnet_referral_settings; s apexnet_services; v_other int;
begin
  select * into st from apexnet_referral_settings where id;
  if not found or not st.enabled then return jsonb_build_object('available', false); end if;
  select * into s from apexnet_services where id = p_service_id and user_id = p_user_id;
  if not found or s.is_trial or s.status not in ('active','expired') then return jsonb_build_object('available', false); end if;
  select count(*) into v_other from apexnet_services where user_id = p_user_id and id <> p_service_id and not is_trial and status in ('active','expired');
  if v_other > 0 then return jsonb_build_object('available', false); end if;
  select * into r from apexnet_referrals where referred_user_id = p_user_id for update;
  if not found or r.reward_status <> 'pending' then return jsonb_build_object('available', false); end if;
  update apexnet_referrals set reward_status = 'available', reward_service_id = s.id, reward_amount_toman = st.reward_toman where id = r.id;
  return jsonb_build_object('available', true, 'referralId', r.id, 'referrerUserId', r.referrer_user_id, 'rewardToman', st.reward_toman);
end $$;

create or replace function public.apexnet_claim_referral_reward(p_referral_id uuid, p_referrer_user_id bigint)
returns jsonb language plpgsql set search_path = public as $$
declare r apexnet_referrals; st apexnet_referral_settings; v_bal bigint; v_amt bigint;
begin
  select * into r from apexnet_referrals where id = p_referral_id and referrer_user_id = p_referrer_user_id for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if r.reward_status = 'paid' then return jsonb_build_object('ok', false, 'error', 'already_claimed'); end if;
  if r.reward_status <> 'available' then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  select * into st from apexnet_referral_settings where id;
  if not found or not st.enabled then return jsonb_build_object('ok', false, 'error', 'disabled'); end if;
  v_amt := coalesce(r.reward_amount_toman, st.reward_toman);
  v_bal := apexnet_wallet_move(r.referrer_user_id, v_amt, 'referral_reward', 'referral:' || r.id, r.id::text, 'Referral reward');
  update apexnet_referrals set reward_status = 'paid', reward_toman = v_amt, rewarded_at = now() where id = r.id;
  return jsonb_build_object('ok', true, 'rewardToman', v_amt, 'newBalance', v_bal);
end $$;

create or replace function public.apexnet_require_owner(p_actor text) returns void language plpgsql set search_path = public as $$
begin
  if not exists (select 1 from apexnet_admins where telegram_id = p_actor and level = 'owner' and status = 'active') then
    raise exception 'owner_required';
  end if;
end $$;

create or replace function public.apexnet_bootstrap_admins(p_ids text[]) returns void language plpgsql set search_path = public as $$
declare i int := 0; v text; v_level text;
begin
  insert into apexnet_admin_meta(id) values (true) on conflict do nothing;
  perform 1 from apexnet_admin_meta where id and bootstrapped_at is null for update;
  if not found then return; end if;
  foreach v in array coalesce(p_ids, '{}') loop
    v_level := 'full';
    if i = 0 then v_level := 'owner'; end if;
    insert into apexnet_admins(telegram_id, name, username, level, added_by)
      select v, coalesce(u.first_name, ''), u.username, v_level, 'system'
      from (select 1) x left join apexnet_users u on u.telegram_id = v
      on conflict (telegram_id) do nothing;
    i := i + 1;
  end loop;
  update apexnet_admin_meta set bootstrapped_at = now() where id;
end $$;

create or replace function public.apexnet_touch_admin(p_id text) returns void language sql set search_path = public as $$
  update apexnet_admins set last_active_at = now() where telegram_id = p_id and (last_active_at is null or last_active_at < now() - interval '1 minute');
$$;

create or replace function public.apexnet_manage_admin(p_actor text, p_target text, p_action text, p_level text default null, p_section text default null)
returns jsonb language plpgsql set search_path = public as $$
declare a apexnet_admins; v_found boolean; v_changed boolean := false; v_sections jsonb; v_log text; v_status text;
begin
  perform apexnet_require_owner(p_actor);
  select * into a from apexnet_admins where telegram_id = p_target for update;
  v_found := found;
  if v_found and a.level = 'owner' then return jsonb_build_object('changed', false, 'admin', to_jsonb(a)); end if;
  if p_action = 'add' then
    if v_found then return jsonb_build_object('changed', false, 'admin', to_jsonb(a)); end if;
    if p_level is null or p_level not in ('full','limited') then raise exception 'invalid_level'; end if;
    insert into apexnet_admins(telegram_id, name, username, level, added_by)
      select p_target, coalesce(u.first_name, ''), u.username, p_level, p_actor from (select 1) x left join apexnet_users u on u.telegram_id = p_target
      returning * into a;
    v_changed := true; v_log := 'add';
  elsif not v_found then
    return jsonb_build_object('changed', false);
  elsif p_action = 'remove' then
    delete from apexnet_admins where telegram_id = p_target; v_changed := true; v_log := 'remove';
  elsif p_action in ('disable','enable') then
    v_status := 'active';
    if p_action = 'disable' then v_status := 'disabled'; end if;
    if a.status <> v_status then
      update apexnet_admins set status = v_status where telegram_id = p_target returning * into a;
      v_changed := true;
    end if;
    v_log := p_action;
  elsif p_action = 'level_change' then
    if p_level is null or p_level not in ('full','limited') then raise exception 'invalid_level'; end if;
    if a.level <> p_level then
      update apexnet_admins set level = p_level where telegram_id = p_target returning * into a;
      v_changed := true;
    end if;
    v_log := 'level_change';
  elsif p_action in ('section_on','section_off') then
    v_sections := (select coalesce(jsonb_agg(x), '[]'::jsonb) from jsonb_array_elements_text(a.allowed_sections) x where x <> p_section);
    if p_action = 'section_on' then v_sections := v_sections || to_jsonb(p_section); end if;
    update apexnet_admins set allowed_sections = v_sections where telegram_id = p_target returning * into a;
    v_changed := true; v_log := 'sections_change';
  else
    raise exception 'invalid_action';
  end if;
  if v_changed then insert into apexnet_admin_log(admin_id, action, target_id, detail) values (p_actor, v_log, p_target, coalesce(p_level, p_section, '')); end if;
  if p_action = 'remove' then return jsonb_build_object('changed', v_changed); end if;
  return jsonb_build_object('changed', v_changed, 'admin', to_jsonb(a));
end $$;

create or replace function public.apexnet_add_limited_admin(p_actor text, p_target text, p_sections text[])
returns jsonb language plpgsql set search_path = public as $$
declare a apexnet_admins;
begin
  perform apexnet_require_owner(p_actor);
  if exists (select 1 from apexnet_admins where telegram_id = p_target) then return jsonb_build_object('changed', false); end if;
  insert into apexnet_admins(telegram_id, name, username, level, allowed_sections, added_by)
    select p_target, coalesce(u.first_name, ''), u.username, 'limited', to_jsonb(coalesce(p_sections, '{}')), p_actor
    from (select 1) x left join apexnet_users u on u.telegram_id = p_target returning * into a;
  insert into apexnet_admin_log(admin_id, action, target_id, detail) values (p_actor, 'add', p_target, 'limited');
  return jsonb_build_object('changed', true, 'admin', to_jsonb(a));
end $$;

create or replace function public.apexnet_acquire_job_lock(p_name text, p_owner text, p_seconds int default 55)
returns boolean language plpgsql set search_path = public as $$
begin
  insert into apexnet_job_locks(name, owner, locked_until) values (p_name, p_owner, now() + make_interval(secs => p_seconds))
  on conflict (name) do update set owner = excluded.owner, locked_until = excluded.locked_until where apexnet_job_locks.locked_until < now();
  return found;
end $$;

create or replace function public.apexnet_release_job_lock(p_name text, p_owner text) returns void language sql set search_path = public as $$
  delete from apexnet_job_locks where name = p_name and owner = p_owner;
$$;

create or replace function public.apexnet_alert_cleanup() returns integer language plpgsql set search_path = public as $$
declare n int;
begin
  delete from scheduler_events where created_at < now() - interval '30 days'; get diagnostics n = row_count;
  delete from scheduler_stats where hour_bucket < now() - interval '30 days';
  delete from apexnet_purchase_drafts where expires_at < now() - interval '1 day' and step <> 'processing';
  return n;
end $$;

create or replace function public.apexnet_forced_stat_inc(p_day date, p_passed boolean) returns void language plpgsql set search_path = public as $$
begin
  if p_passed then
    insert into apexnet_forced_stats(day, passed, rejected) values (p_day, 1, 0) on conflict (day) do update set passed = apexnet_forced_stats.passed + 1;
  else
    insert into apexnet_forced_stats(day, passed, rejected) values (p_day, 0, 1) on conflict (day) do update set rejected = apexnet_forced_stats.rejected + 1;
  end if;
end $$;

create or replace function public.scheduler_stats_add(p_ok int, p_failed int, p_sent int) returns void language sql set search_path = public as $$
  insert into scheduler_stats(hour_bucket, ok_runs, failed_runs, messages_sent) values (date_trunc('hour', now()), p_ok, p_failed, p_sent)
  on conflict (hour_bucket) do update set ok_runs = scheduler_stats.ok_runs + excluded.ok_runs, failed_runs = scheduler_stats.failed_runs + excluded.failed_runs, messages_sent = scheduler_stats.messages_sent + excluded.messages_sent;
$$;

create or replace function public.scheduler_sync_usage(p_rows jsonb) returns integer language plpgsql set search_path = public as $$
declare n int;
begin
  update apexnet_services s set used_bytes = (r->>'b')::bigint, last_checked_at = now()
    from jsonb_array_elements(p_rows) r where s.id = (r->>'id')::uuid and s.used_bytes is distinct from (r->>'b')::bigint;
  get diagnostics n = row_count; return n;
end $$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and (p.proname like 'apexnet_%' or p.proname in ('generate_public_id','scheduler_stats_add','scheduler_sync_usage')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    execute format('grant execute on function %s to service_role', f.sig);
  end loop;
end $$;