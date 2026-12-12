-- Run through the privileged database SQL tool. Every purchase is rolled back.
DO $test$
DECLARE
  draft public.apexnet_purchase_drafts;
  result jsonb;
  repeated jsonb;
  service public.apexnet_services;
  before_balance bigint;
  after_balance bigint;
  amount bigint;
  services_before bigint;
  payments_before bigint;
  ledger_before bigint;
BEGIN
  SELECT * INTO STRICT draft FROM public.apexnet_purchase_drafts
    WHERE step = 'review' AND expires_at > now()
    ORDER BY updated_at DESC LIMIT 1;
  SELECT balance_toman INTO STRICT before_balance FROM public.apexnet_users WHERE id = draft.user_id;
  SELECT count(*) INTO services_before FROM public.apexnet_services;
  SELECT count(*) INTO payments_before FROM public.apexnet_payments;
  SELECT count(*) INTO ledger_before FROM public.apexnet_wallet_transactions;
  BEGIN
    result := public.apexnet_reserve_purchase(draft.user_id, draft.idempotency_key, gen_random_uuid(), gen_random_uuid()::text);
    IF result ? 'error' THEN
      RAISE EXCEPTION 'Reservation failed: %', result;
    END IF;
    SELECT * INTO STRICT service FROM public.apexnet_services WHERE id = (result->>'serviceId')::uuid;
    IF service.status <> 'provisioning' OR service.public_id !~ '^AX-[1-9][0-9]{5}$'
      OR service.service_code <> service.public_id OR service.client_email <> service.public_id
      OR service.service_tag !~ '^[0-9a-f]{8}$'
      OR NOT EXISTS (SELECT 1 FROM public.apexnet_service_tag_registry WHERE tag = service.service_tag) THEN
      RAISE EXCEPTION 'Invalid reserved service identity';
    END IF;
    amount := (result->>'amountToman')::bigint;
    SELECT balance_toman INTO STRICT after_balance FROM public.apexnet_users WHERE id = draft.user_id;
    IF after_balance <> before_balance - amount THEN
      RAISE EXCEPTION 'Wallet debit differs from reserved amount';
    END IF;
    IF (SELECT count(*) FROM public.apexnet_payments WHERE provider_reference = service.id::text AND status = 'paid') <> 1 THEN
      RAISE EXCEPTION 'Expected exactly one paid purchase';
    END IF;
    repeated := public.apexnet_reserve_purchase(draft.user_id, draft.idempotency_key, gen_random_uuid(), gen_random_uuid()::text);
    IF repeated->>'error' IS DISTINCT FROM 'already_processing' THEN
      RAISE EXCEPTION 'Repeated purchase was not rejected';
    END IF;
    SELECT balance_toman INTO STRICT after_balance FROM public.apexnet_users WHERE id = draft.user_id;
    IF after_balance <> before_balance - amount THEN
      RAISE EXCEPTION 'Repeated purchase debited wallet twice';
    END IF;
    RAISE EXCEPTION USING ERRCODE = 'PZ001', MESSAGE = 'Rollback successful test purchase';
  EXCEPTION WHEN SQLSTATE 'PZ001' THEN
    NULL;
  END;
  SELECT balance_toman INTO STRICT after_balance FROM public.apexnet_users WHERE id = draft.user_id;
  IF after_balance <> before_balance
    OR (SELECT count(*) FROM public.apexnet_services) <> services_before
    OR (SELECT count(*) FROM public.apexnet_payments) <> payments_before
    OR (SELECT count(*) FROM public.apexnet_wallet_transactions) <> ledger_before
    OR (SELECT step FROM public.apexnet_purchase_drafts WHERE user_id = draft.user_id) <> 'review' THEN
    RAISE EXCEPTION 'Test changes did not roll back';
  END IF;
END $test$;