ALTER TABLE public.registered_students ADD COLUMN web_permission_hash text, ADD COLUMN web_permission_expires_at timestamptz;
ALTER TABLE public.telegram_messages ADD COLUMN dismissed_at timestamptz;
CREATE TABLE public.quiz_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), quiz_id uuid NOT NULL REFERENCES public.class_quizzes(id), student_code text NOT NULL, kind text NOT NULL CHECK (kind IN ('help','flag')), question_id text, message text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), dismissed_at timestamptz);
GRANT ALL ON public.quiz_requests TO service_role;
REVOKE ALL ON public.quiz_requests FROM PUBLIC, anon, authenticated;
ALTER TABLE public.quiz_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX quiz_requests_inbox ON public.quiz_requests(quiz_id, created_at DESC) WHERE dismissed_at IS NULL;