import { createClient } from '@supabase/supabase-js';

const envUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const envKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const cleanUrl = (url: string) => {
  let cleaned = url.trim();
  if (cleaned.endsWith('/rest/v1/')) {
    cleaned = cleaned.replace('/rest/v1/', '');
  } else if (cleaned.endsWith('/rest/v1')) {
    cleaned = cleaned.replace('/rest/v1', '');
  }
  return cleaned;
};

const supabaseUrl = isValidUrl(envUrl) && !envUrl.includes('your-project-ref') ? cleanUrl(envUrl) : 'https://dijicrlzqogpmgurrbwx.supabase.co';
const supabaseAnonKey = envKey && !envKey.includes('your-anon-key') && envKey.length > 20 ? envKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpamljcmx6cW9ncG1ndXJyYnd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4MzkxNTAsImV4cCI6MjA5MTQxNTE1MH0.X3Gp4Lv8bB9uYm1sdAlOn5Y-zWua_ECFfYOMaetk6fM';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Peringatan: Kredensial Supabase tidak ditemukan. Pastikan URL dan Key sudah benar.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  affiliate_url: string;
  image_url: string;
  created_at: string;
};

// Helper Functions untuk mempermudah operasi database

/**
 * Mengambil semua produk dari database
 */
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
  
  return data as Product[];
}

/**
 * Mengambil satu produk berdasarkan ID
 */
export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();
    
  if (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
  
  return data as Product;
}

/**
 * Mengambil produk berdasarkan kategori
 */
export async function getProductsByCategory(category: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });
    
  if (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    throw error;
  }
  
  return data as Product[];
}
