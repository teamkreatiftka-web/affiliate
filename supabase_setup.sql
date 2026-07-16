-- Jalankan script SQL ini di SQL Editor Supabase Anda.

-- 1. Buat tabel products
CREATE TABLE IF NOT EXISTS public.products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price NUMERIC NOT NULL DEFAULT 0,
    category TEXT NOT NULL,
    affiliate_url TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Matikan RLS (Row Level Security) untuk mempermudah akses (atau buat policy jika ingin aman)
ALTER TABLE public.products DISABLE ROW LEVEL SECURITY;

-- 3. Buat storage bucket untuk gambar produk
INSERT INTO storage.buckets (id, name, public) VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- 4. Buat policy agar semua orang bisa melihat gambar
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'products');

-- 5. Buat policy agar semua orang (anon) bisa upload gambar (PERHATIAN: Ini untuk demo, idealnya hanya admin)
CREATE POLICY "Anon Insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'products');
