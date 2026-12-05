CREATE TABLE public.school_staff_setup (
 school_id uuid NOT NULL REFERENCES public.schools(id),
 role text NOT NULL CHECK (role IN ('admin','director','teacher')),
 staff_key text NOT NULL CHECK (char_length(staff_key) BETWEEN 1 AND 40),
 full_name text NOT NULL DEFAULT '' CHECK (char_length(full_name) <= 150),
 password_hash text NOT NULL CHECK (password_hash LIKE 'pbkdf2-sha256$600000$%'),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (school_id, role, staff_key),
 CHECK ((role IN ('admin','director') AND staff_key = role) OR (role = 'teacher' AND full_name <> '')),
 CHECK (school_id <> '00000000-0000-4000-8000-000000000001'::uuid)
);
GRANT ALL ON public.school_staff_setup TO service_role;
REVOKE ALL ON public.school_staff_setup FROM PUBLIC, anon, authenticated;
ALTER TABLE public.school_staff_setup ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.school_staff_setup IS 'Private pending-school credential setup, not used by legacy login; password hashes only. Activation remains blocked until full tenant isolation.';