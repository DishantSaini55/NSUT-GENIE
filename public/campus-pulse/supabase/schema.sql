-- Enable RLS on auth.users (if not already enabled)
-- Note: This may already be enabled by default in Supabase

-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email text,
    full_name text,
    role text CHECK (role IN ('student', 'vendor')) DEFAULT 'student',
    created_at timestamptz DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

-- RLS policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Function to handle new user creation
-- SECURITY DEFINER ensures it runs with elevated privileges
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'email', new.email),
        COALESCE(new.raw_user_meta_data->>'full_name', ''),
        COALESCE(new.raw_user_meta_data->>'role', 'student')
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN new;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Example domain tables with RLS

-- Student courses table
CREATE TABLE IF NOT EXISTS public.student_courses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    course_name text NOT NULL,
    course_code text,
    semester text,
    credits integer,
    created_at timestamptz DEFAULT now()
);

ALTER TABLE public.student_courses ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Students can manage own courses" ON public.student_courses;

-- RLS policy for student_courses - only students can access their own courses
CREATE POLICY "Students can manage own courses" ON public.student_courses
    FOR ALL USING (
        student_id = auth.uid() AND 
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'student'
        )
    );

-- Vendor listings table
CREATE TABLE IF NOT EXISTS public.vendor_listings (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    price decimal(10,2),
    category text,
    is_available boolean DEFAULT true,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.vendor_listings ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Vendors can manage own listings" ON public.vendor_listings;

-- RLS policy for vendor_listings - only vendors can manage their own listings
CREATE POLICY "Vendors can manage own listings" ON public.vendor_listings
    FOR ALL USING (
        owner_id = auth.uid() AND 
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'vendor'
        )
    )
    WITH CHECK (
        owner_id = auth.uid() AND 
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'vendor'
        )
    );

-- Note: If you prefer using Postgres enums instead of text with CHECK constraint:
-- CREATE TYPE user_role AS ENUM ('student', 'vendor');
-- Then change the role column type to user_role
