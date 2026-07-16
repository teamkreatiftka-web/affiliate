'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Trash2, Image as ImageIcon, Link as LinkIcon, LogOut, Rocket, Heart, ShoppingCart, ShieldCheck } from 'lucide-react';
import Cookies from 'js-cookie';
import { motion } from 'motion/react';

const ADMIN_PASSWORD = 'ADMINTKA-123';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const authCookie = Cookies.get('admin_auth');
    if (authCookie === 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(true);
      fetchProducts();
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      Cookies.set('admin_auth', 'true', { expires: 1 });
      setIsAuthenticated(true);
      fetchProducts();
    } else {
      setError('Sandi salah!');
    }
  };

  const handleLogout = () => {
    Cookies.remove('admin_auth');
    setIsAuthenticated(false);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      let imageUrl = '';
      
      // Upload Image
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('products')
          .upload(filePath, imageFile);

        if (uploadError) {
          throw new Error('Gagal mengupload gambar: ' + uploadError.message);
        }

        const { data: publicUrlData } = supabase.storage
          .from('products')
          .getPublicUrl(filePath);
          
        imageUrl = publicUrlData.publicUrl;
      } else {
        throw new Error('Gambar produk harus diisi');
      }

      // Insert Product
      const { error: insertError } = await supabase
        .from('products')
        .insert([
          {
            title,
            description,
            price: parseFloat(price),
            category,
            affiliate_url: affiliateUrl,
            image_url: imageUrl,
          }
        ]);

      if (insertError) throw insertError;
      
      // Reset Form
      setTitle('');
      setDescription('');
      setPrice('');
      setCategory('Fashion');
      setAffiliateUrl('');
      setImageFile(null);
      
      fetchProducts();
      alert('Produk berhasil ditambahkan!');

    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Terjadi kesalahan saat menyimpan produk.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      alert('Gagal menghapus produk');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-md w-full border border-gray-100"
        >
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Login</h1>
            <p className="text-gray-500 text-sm">Masuk untuk mengelola produk Wempydyoctakoto</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Masukkan Sandi Rahasia"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all font-medium text-center"
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center font-medium animate-pulse">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-2"
            >
              MASUK SEKARANG <Rocket size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans pb-20">
      <header className="bg-white p-4 shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Wempy Admin <ShieldCheck className="text-blue-500" size={20} />
          </h1>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 mt-8 grid md:grid-cols-[350px_1fr] gap-8">
        
        {/* Tambah Produk Form */}
        <section>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plus className="text-blue-500 bg-blue-50 rounded-full p-1" size={24} /> Tambah Produk
            </h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Nama Produk</label>
                <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:bg-blue-50/30 outline-none text-sm font-medium transition-all" placeholder="Contoh: Baju Kucing Lucu" />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Kategori</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:bg-blue-50/30 outline-none text-sm font-medium transition-all bg-white">
                  <option value="Fashion">Fashion</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Kecantikan">Kecantikan</option>
                  <option value="Rumah">Rumah Tangga</option>
                  <option value="Mainan">Mainan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Harga (Rp)</label>
                <input required type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:bg-blue-50/30 outline-none text-sm font-medium transition-all" placeholder="Contoh: 50000" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Link Affiliate Shopee</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <input required type="url" value={affiliateUrl} onChange={e => setAffiliateUrl(e.target.value)} className="w-full pl-10 p-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:bg-blue-50/30 outline-none text-sm font-medium transition-all" placeholder="https://shope.ee/..." />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Gambar Produk</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-blue-50/50 hover:border-blue-300 transition-colors cursor-pointer relative overflow-hidden">
                  <input required type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <ImageIcon className="mx-auto text-gray-400 mb-2" size={28} />
                  <p className="text-xs text-gray-500 font-medium line-clamp-1 px-2">
                    {imageFile ? imageFile.name : "Klik atau seret gambar ke sini"}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Deskripsi (Opsional)</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:bg-blue-50/30 outline-none resize-none h-24 text-sm font-medium transition-all" placeholder="Produk ini sangat bagus..." />
              </div>

              <button 
                disabled={isSubmitting}
                type="submit" 
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-sm flex justify-center items-center gap-2 mt-2 disabled:opacity-70"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <><Rocket size={20} /> UPLOAD PRODUK</>}
              </button>
            </form>
          </div>
        </section>

        {/* Daftar Produk */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Daftar Produk</h2>
              <p className="text-sm text-gray-500 font-medium">Total {products.length} produk tersimpan</p>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
              <div className="flex justify-center mb-6 text-gray-300">
                <ShoppingCart size={48} />
              </div>
              <h3 className="text-lg font-bold text-gray-700 mb-1">Belum ada produk</h3>
              <p className="text-sm text-gray-500">Mulai tambahkan produk affiliate pertamamu.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-white rounded-[1.5rem] p-3 shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-gray-50 flex flex-col">
                  <div className="aspect-square rounded-[1rem] overflow-hidden mb-3 bg-gray-50 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold text-gray-700 uppercase tracking-wider shadow-sm">
                      {product.category}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mb-2 leading-tight px-1">{product.title}</h3>
                  <div className="mt-auto px-1">
                    <p className="text-base font-bold text-gray-900 mb-3">
                      Rp {product.price.toLocaleString('id-ID')}
                    </p>
                    <div className="flex gap-2">
                      <a 
                        href={product.affiliate_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-lg text-center font-semibold text-sm transition-colors border border-gray-200"
                      >
                        Cek Link
                      </a>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors border border-gray-200 hover:border-red-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
