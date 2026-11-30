ALTER TABLE public.exam_settings
  ADD COLUMN IF NOT EXISTS room_codes jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS expected_concurrency integer;
COMMENT ON COLUMN public.exam_settings.room_codes IS 'Per-section 4-digit room access codes, e.g. {"12A":"4821"}; a student must enter their own section''s code at sign-in.';
COMMENT ON COLUMN public.exam_settings.expected_concurrency IS 'Expected students online at once (20/40/60/80); NULL means All. 60+ switches devices to slower, jittered heartbeats.';
UPDATE public.exam_settings SET room_codes = jsonb_build_object(
  '12A', lpad((1000 + floor(random()*3000))::int::text, 4, '0'),
  '12B', lpad((4000 + floor(random()*3000))::int::text, 4, '0'),
  '12C', lpad((7000 + floor(random()*2999))::int::text, 4, '0'))
WHERE id = 1 AND room_codes = '{}'::jsonb;

ALTER TABLE public.registered_students
  ADD COLUMN IF NOT EXISTS web_bypass_until timestamptz,
  ADD COLUMN IF NOT EXISTS client_kind text,
  ADD COLUMN IF NOT EXISTS client_version text,
  ADD COLUMN IF NOT EXISTS last_ping_at timestamptz;
COMMENT ON COLUMN public.registered_students.web_bypass_until IS 'Emergency web exam access granted on the student''s phone by a teacher or IT Admin passcode; protections stay active.';

ALTER TABLE public.class_quizzes
  ADD COLUMN IF NOT EXISTS selected_codes text[],
  ADD COLUMN IF NOT EXISTS bonus_questions text[] NOT NULL DEFAULT '{}';
COMMENT ON COLUMN public.class_quizzes.selected_codes IS 'NULL = every student of the chosen sections; otherwise only these student codes may take the test.';

CREATE OR REPLACE FUNCTION public.quiz_extend_time(p_quiz uuid, p_code text, p_minutes integer) RETURNS integer LANGUAGE plpgsql SET search_path=public AS $$
DECLARE n integer;
BEGIN
 IF p_minutes < 1 OR p_minutes > 60 THEN RAISE EXCEPTION 'Invalid minutes'; END IF;
 UPDATE public.quiz_attempts SET deadline_at = deadline_at + make_interval(mins => p_minutes)
 WHERE quiz_id = p_quiz AND status = 'in_progress' AND (p_code IS NULL OR student_code = p_code);
 GET DIAGNOSTICS n = ROW_COUNT;
 RETURN n;
END; $$;
REVOKE ALL ON FUNCTION public.quiz_extend_time(uuid,text,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quiz_extend_time(uuid,text,integer) TO service_role;

CREATE TABLE public.teacher_tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id text NOT NULL,
  subject text NOT NULL,
  stream text NOT NULL,
  title text NOT NULL,
  max_marks integer NOT NULL DEFAULT 10 CHECK (max_marks BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.teacher_tests TO service_role;
ALTER TABLE public.teacher_tests ENABLE ROW LEVEL SECURITY;
CREATE INDEX teacher_tests_teacher_idx ON public.teacher_tests(teacher_id);

CREATE TABLE public.teacher_test_marks (
  test_id uuid NOT NULL REFERENCES public.teacher_tests(id) ON DELETE CASCADE,
  student_code text NOT NULL REFERENCES public.registered_students(student_code) ON DELETE CASCADE ON UPDATE CASCADE,
  mark numeric NOT NULL CHECK (mark >= 0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (test_id, student_code)
);
GRANT ALL ON public.teacher_test_marks TO service_role;
ALTER TABLE public.teacher_test_marks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.teacher_tests, public.teacher_test_marks FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.apply_exam_schedule() RETURNS void LANGUAGE plpgsql SET search_path=public AS $$
DECLARE s public.exam_settings; a public.exam_attempts; live boolean; done boolean; window_open boolean; still_writing boolean;
BEGIN
 SELECT * INTO s FROM public.exam_settings WHERE id=1 FOR UPDATE;
 PERFORM public.pause_disconnected_attempts(60);
 FOR a IN SELECT * FROM public.exam_attempts WHERE status='in_progress' AND paused_at IS NULL AND deadline_at<=now() LOOP
  PERFORM public.save_exam_submission(a.id,a.answers,'submitted',a.violations);
 END LOOP;
 done := s.auto_close AND public.exam_everyone_finished(s);
 IF NOT s.auto_schedule THEN
  IF s.exam_live AND done THEN UPDATE public.exam_settings SET exam_live=false, auto_completed=true, updated_at=now() WHERE id=1; END IF;
  RETURN;
 END IF;
 window_open := (s.active_bank_id IS NOT NULL OR s.social_bank_id IS NOT NULL) AND s.scheduled_start IS NOT NULL AND s.scheduled_close IS NOT NULL AND now()>=s.scheduled_start AND now()<s.scheduled_close;
 still_writing := s.exam_live AND s.scheduled_start IS NOT NULL AND EXISTS(
  SELECT 1 FROM public.exam_attempts WHERE round=s.current_round AND bank_id IN(s.active_bank_id,s.social_bank_id) AND status='in_progress' AND started_at>=s.scheduled_start);
 live := NOT(s.auto_completed OR done) AND (window_open OR still_writing);
 IF live IS DISTINCT FROM s.exam_live OR (done AND NOT s.auto_completed) THEN UPDATE public.exam_settings SET exam_live=live,auto_completed=auto_completed OR done,updated_at=now() WHERE id=1; END IF;
 IF NOT live AND (done OR s.auto_completed OR (s.scheduled_close IS NOT NULL AND now()>=s.scheduled_close)) THEN
  BEGIN PERFORM cron.unschedule('burka-harbu-auto-exams'); EXCEPTION WHEN OTHERS THEN NULL; END;
 END IF;
END; $$;
REVOKE ALL ON FUNCTION public.apply_exam_schedule() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.apply_exam_schedule() TO service_role;