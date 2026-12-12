CREATE OR REPLACE FUNCTION public.apexnet_assign_public_id()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
DECLARE v_tag text; v_kind text;
BEGIN
  v_kind := CASE tg_table_name WHEN 'apexnet_services' THEN 'service' WHEN 'apexnet_payments' THEN 'payment' ELSE 'ticket' END;
  IF new.public_id IS NULL THEN
    new.public_id := public.generate_public_id(v_kind);
  END IF;
  IF tg_table_name = 'apexnet_services' THEN
    IF new.service_code IS NULL THEN new.service_code := new.public_id; END IF;
    IF new.service_tag IS NULL THEN
      LOOP
        v_tag := lower(encode(extensions.gen_random_bytes(4),'hex'));
        INSERT INTO public.apexnet_service_tag_registry(tag) VALUES (v_tag) ON CONFLICT DO NOTHING;
        EXIT WHEN found;
      END LOOP;
      new.service_tag := v_tag;
    END IF;
  END IF;
  RETURN new;
END $function$;