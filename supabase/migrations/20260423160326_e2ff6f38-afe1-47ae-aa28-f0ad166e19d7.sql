-- Create settings table
CREATE TABLE IF NOT EXISTS public.settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parking_name TEXT DEFAULT 'Meu Estacionamento',
    logo_url TEXT,
    pix_key TEXT,
    pix_key_type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert default settings if not exists
INSERT INTO public.settings (parking_name)
SELECT 'Meu Estacionamento'
WHERE NOT EXISTS (SELECT 1 FROM public.settings);

-- Enable RLS
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Policies for settings
CREATE POLICY "Allow public read for settings" ON public.settings
    FOR SELECT USING (true);

CREATE POLICY "Allow admin to update settings" ON public.settings
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Allow admin to insert settings" ON public.settings
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_id = auth.uid() AND role = 'admin'
        )
    );

-- Create storage bucket for logos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('logos', 'logos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public Access" ON storage.objects
    FOR SELECT USING (bucket_id = 'logos');

CREATE POLICY "Allow Authenticated Upload" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'logos' AND auth.role() = 'authenticated'
    );

CREATE POLICY "Allow Authenticated Update" ON storage.objects
    FOR UPDATE USING (
        bucket_id = 'logos' AND auth.role() = 'authenticated'
    );

CREATE POLICY "Allow Authenticated Delete" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'logos' AND auth.role() = 'authenticated'
    );
