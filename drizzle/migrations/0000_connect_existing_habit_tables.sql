CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 username text, display_name text, bio text,
 is_profile_public boolean NOT NULL DEFAULT false,
 public_profile_id text UNIQUE,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_owner ON public.profiles FOR ALL TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));
CREATE TABLE public.habits (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 label text NOT NULL, target_frequency integer NOT NULL DEFAULT 1, frequency_period text NOT NULL DEFAULT 'day',
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), UNIQUE(id, user_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habits TO authenticated;
GRANT ALL ON public.habits TO service_role;
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
CREATE POLICY habits_owner ON public.habits FOR ALL TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE INDEX habits_owner_created ON public.habits(user_id, created_at);
CREATE TABLE public.habit_completions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), habit_id uuid NOT NULL, user_id uuid NOT NULL,
 completed_date date NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT habit_completions_habit_id_fkey FOREIGN KEY (habit_id, user_id) REFERENCES public.habits(id, user_id) ON DELETE CASCADE,
 UNIQUE(habit_id, completed_date)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habit_completions TO authenticated;
GRANT ALL ON public.habit_completions TO service_role;
ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY completions_owner ON public.habit_completions FOR ALL TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE INDEX completions_owner_date ON public.habit_completions(user_id, completed_date);
CREATE TABLE public.habit_metrics (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 date date NOT NULL DEFAULT current_date, completed_habits integer NOT NULL DEFAULT 0, total_habits integer NOT NULL DEFAULT 0,
 completion_percentage numeric NOT NULL DEFAULT 0, streak integer DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id, date)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habit_metrics TO authenticated;
GRANT ALL ON public.habit_metrics TO service_role;
ALTER TABLE public.habit_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY metrics_owner ON public.habit_metrics FOR ALL TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE FUNCTION public.create_account_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN INSERT INTO public.profiles(id) VALUES (NEW.id) ON CONFLICT (id) DO NOTHING; RETURN NEW; END; $$;
REVOKE EXECUTE ON FUNCTION public.create_account_profile() FROM public, anon, authenticated;
CREATE TRIGGER create_account_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_account_profile();