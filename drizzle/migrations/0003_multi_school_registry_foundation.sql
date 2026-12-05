CREATE TABLE public.schools (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 code text NOT NULL UNIQUE CHECK (code ~ '^[A-Z0-9][A-Z0-9-]{2,19}$'),
 name text NOT NULL CHECK (length(trim(name)) BETWEEN 3 AND 150),
 logo_path text,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('active','pending','disabled')),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.schools TO service_role;
REVOKE ALL ON public.schools FROM PUBLIC, anon, authenticated;
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
INSERT INTO public.schools(id,code,name,logo_path,status) VALUES ('00000000-0000-4000-8000-000000000001','HLT-BHSSS','Burka Harbu Special Secondary School','/school-logo.jpg','active');

CREATE FUNCTION public.guard_school_rollout() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.status = 'active' AND NEW.id <> '00000000-0000-4000-8000-000000000001'::uuid THEN
  RAISE EXCEPTION 'This school must remain pending until isolated exam controls are ready.';
 END IF;
 IF TG_OP = 'UPDATE' AND OLD.id = '00000000-0000-4000-8000-000000000001'::uuid AND (NEW.id <> OLD.id OR NEW.code <> OLD.code OR NEW.status <> 'active') THEN
  RAISE EXCEPTION 'The existing school must remain available during the rollout.';
 END IF;
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.guard_school_rollout() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_school_rollout() TO service_role;
CREATE TRIGGER guard_school_rollout BEFORE INSERT OR UPDATE ON public.schools FOR EACH ROW EXECUTE FUNCTION public.guard_school_rollout();

CREATE FUNCTION public.guard_school_academic_rollout() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.school_id <> '00000000-0000-4000-8000-000000000001'::uuid THEN
  RAISE EXCEPTION 'Academic records for additional schools are not enabled yet.';
 END IF;
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.guard_school_academic_rollout() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_school_academic_rollout() TO service_role;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['school_roster','registered_students','staff_credentials','exam_settings','question_banks','exam_attempts','exam_events','exam_rounds','round_results','class_quizzes','quiz_attempts','quiz_entry_permissions','quiz_requests','teacher_tests','teacher_test_marks','telegram_settings','telegram_users','telegram_messages','telegram_broadcasts'] LOOP
  EXECUTE format('ALTER TABLE public.%I ADD COLUMN school_id uuid NOT NULL DEFAULT %L::uuid REFERENCES public.schools(id)',t,'00000000-0000-4000-8000-000000000001');
  EXECUTE format('CREATE INDEX %I ON public.%I (school_id)',t || '_school_id_idx',t);
  EXECUTE format('CREATE TRIGGER guard_school_academic_rollout BEFORE INSERT OR UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.guard_school_academic_rollout()',t);
 END LOOP;
END;
$$;
COMMENT ON TABLE public.schools IS 'School rollout registry. Only Burka Harbu is operational until every academic query, key, credential, storage path and RPC is tenant-scoped.';