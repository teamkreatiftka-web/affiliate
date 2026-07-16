'use client';

import { useState, useEffect } from 'react';
import { supabase, Product } from '@/lib/supabase';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart, Star, Share2, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();
        
      if (error || !data) {
        throw new Error(error?.message || "Product not found");
      }
      setProduct(data);
    } catch (err) {
      console.error('Error fetching product from Supabase:', err);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchProduct(params.id as string);
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1875FF]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Produk tidak ditemukan</h1>
        <button onClick={() => router.push('/')} className="px-6 py-3 bg-[#1875FF] hover:bg-blue-700 transition-colors text-white rounded-full font-bold">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-[#1875FF] transition-colors">
            <ArrowLeft size={20} />
            <span className="font-semibold text-sm">Kembali</span>
          </Link>
          <div className="font-bold text-lg text-gray-900 truncate max-w-[200px] md:max-w-md">Detail Produk</div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-4 md:p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] border border-gray-100 grid md:grid-cols-2 gap-8 md:gap-16"
        >
          
          {/* Image Gallery */}
          <div className="relative aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden bg-[#F0F4F8] border border-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm border border-white flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-xs font-bold text-gray-800 tracking-wider uppercase">{product.category}</span>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-[#1875FF]/10 text-[#1875FF] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Rekomendasi
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-gray-600">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" /> 4.9
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                {product.title}
              </h1>
              <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl md:text-5xl font-black text-[#1A202C] tracking-tight">
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
                <span className="text-gray-400 font-medium mb-1.5 text-lg">
                  ~ ${(product.price / 15000).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="prose prose-gray max-w-none mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Deskripsi Produk</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {product.description || "Tidak ada deskripsi untuk produk ini. Temukan barang menarik lainnya di toko kami yang sesuai dengan kebutuhan Anda."}
              </p>
            </div>

            {/* Features/Trust Badges */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Garansi Aman</div>
                  <div className="text-[10px] text-gray-500">Belanja via Shopee</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center shrink-0">
                  <Truck size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Gratis Ongkir</div>
                  <div className="text-[10px] text-gray-500">Sesuai S&K Shopee</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto flex gap-4">
              <a 
                href={product.affiliate_url}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#1875FF] hover:bg-blue-700 text-white py-4 px-8 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-[#1875FF]/30 transition-transform hover:-translate-y-1 active:translate-y-0"
              >
                Beli di Shopee <ShoppingCart size={22} />
              </a>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}


