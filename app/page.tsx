'use client';

import { useState, useEffect, useMemo } from 'react';
import { supabase, Product } from '@/lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Search, ShoppingBag, Filter, Sparkles, ShoppingCart, SlidersHorizontal, Loader2, Box, Star, ChevronRight, ArrowRight, Minus, Plus, SearchX, Check } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [isLainnyaMenuOpen, setIsLainnyaMenuOpen] = useState(false);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        throw new Error(error.message);
      }
      setProducts(data || []);
    } catch (err) {
      console.error('Error fetching products from Supabase:', err);
      // Empty array to avoid crash
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['Semua', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.description?.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      
      return matchSearch && matchCategory && matchPrice;
    });
  }, [products, search, selectedCategory, priceRange]);

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans selection:bg-blue-300 selection:text-blue-900 pb-20">
      
      {/* Hero Section matching Aeline */}
      <div className="relative bg-[#1875FF] min-h-[85vh] rounded-b-[2.5rem] overflow-hidden flex flex-col pb-8 md:pb-12">
        {/* Clouds / Lighting overlay */}
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.4) 0%, transparent 60%)' }}></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#60A5FA] to-transparent opacity-40"></div>
        
        {/* Navbar */}
        <Navbar activePage="home" />

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-10 pb-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-[5rem] font-medium text-white max-w-4xl leading-[1.1] tracking-tight mb-4 md:mb-6"
          >
            Temukan Produk<br />Terbaik Untukmu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mb-8 md:mb-10 font-medium px-4"
          >
            Kami mengkurasi berbagai macam produk pilihan yang <br className="hidden md:block" />berkualitas tinggi dengan penawaran terbaik setiap harinya.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <a href="#produk" className="w-full sm:w-auto px-6 md:px-8 py-3.5 rounded-full bg-black/10 backdrop-blur-md border border-white/20 text-white font-bold text-xs tracking-wider hover:bg-black/20 transition-colors uppercase">
              Jelajahi Produk
            </a>
            <a href="#produk" className="w-full sm:w-auto px-6 md:px-8 py-3.5 rounded-full bg-[#D1F34D] text-black font-bold text-xs tracking-wider flex items-center justify-center gap-3 hover:bg-[#c2e43e] transition-colors uppercase shadow-xl shadow-[#D1F34D]/20">
              Mulai Belanja
              <span className="bg-black text-[#D1F34D] rounded-full p-1">
                <ArrowRight size={14} className="-rotate-45" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 relative z-30 mb-20" id="produk">
        
        {/* Search & Filters */}
        <div className="bg-white p-2 rounded-[2rem] md:rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 mb-6 flex flex-col md:flex-row gap-2 max-w-3xl mx-auto relative z-20">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search best products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-14 pl-14 pr-4 rounded-full bg-transparent border-none focus:outline-none focus:ring-0 text-gray-700 font-medium placeholder-gray-400"
              />
            </div>
            <div className="w-px h-8 bg-gray-200 hidden md:block my-auto"></div>
            <div className="flex gap-2 w-full md:w-auto">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`flex-1 md:flex-none h-14 px-4 md:px-8 rounded-full font-semibold flex items-center justify-center gap-2 transition-all ${showFilters ? 'bg-blue-50 text-[#1875FF]' : 'bg-transparent text-gray-600 hover:bg-gray-50'}`}
              >
                <SlidersHorizontal size={20} />
                <span>Filter</span>
              </button>
              <button className="flex-1 md:flex-none h-14 px-4 md:px-8 rounded-full font-bold bg-[#1875FF] hover:bg-blue-700 text-white transition-colors uppercase tracking-wider text-sm shadow-md shadow-[#1875FF]/30">
                Search
              </button>
            </div>
        </div>

        {/* Expandable Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="max-w-3xl mx-auto bg-white rounded-3xl p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 mb-12 relative z-10"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-full font-medium text-sm transition-all border ${
                          selectedCategory === cat 
                            ? 'bg-[#1875FF] text-white border-[#1875FF] shadow-md shadow-[#1875FF]/20'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Price Range</h3>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">Rp</span>
                      <input 
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full p-3 pl-10 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[#1875FF] focus:bg-white outline-none text-sm font-bold text-gray-700 transition-all"
                      />
                    </div>
                    <span className="text-gray-300 font-bold">-</span>
                    <div className="flex-1 relative">
                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">Rp</span>
                      <input 
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full p-3 pl-10 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[#1875FF] focus:bg-white outline-none text-sm font-bold text-gray-700 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid Header */}
        <div className="mb-10 flex items-center justify-between mt-16 max-w-[1400px] mx-auto">
          <h2 className="text-2xl md:text-3xl font-medium text-gray-900 tracking-tight">Featured Products</h2>
          <span className="text-sm font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-4 py-2 rounded-full">{filteredProducts.length} Items</span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-32">
            <Loader2 className="w-12 h-12 animate-spin text-[#1875FF]" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-gray-100 shadow-sm max-w-3xl mx-auto">
            <div className="flex justify-center mb-6 text-gray-200">
              <SearchX size={64} />
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-3">No products found</h2>
            <p className="text-gray-500 mb-8 font-medium">Try adjusting your filters or search keywords.</p>
            <button 
              onClick={() => {setSearch(''); setSelectedCategory('Semua'); setPriceRange([0, 10000000]);}}
              className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-full transition-colors uppercase tracking-wider text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8 max-w-[1400px] mx-auto">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-[1.25rem] md:rounded-[2.5rem] p-2.5 md:p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col relative group hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-300"
              >
                <Link href={`/product/${product.id}`} className="block relative z-10 flex-1">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] rounded-[1rem] md:rounded-[2rem] overflow-hidden mb-3 md:mb-6 bg-gradient-to-b from-[#F0F4F8] to-[#E2E8F0]">
                    <img 
                      src={product.image_url} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Left Dots Decoration */}
                    <div className="absolute top-1/2 left-2 md:left-4 -translate-y-1/2 flex flex-col gap-1 md:gap-2">
                       <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-black/40"></div>
                       <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-black/20"></div>
                       <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-black/20"></div>
                    </div>

                    {/* Floating Category Badge */}
                    <div className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-3 md:px-5 py-1 md:py-2 rounded-full shadow-[0_8px_16px_rgba(0,0,0,0.08)] flex items-center gap-1.5 md:gap-3 z-10 border border-white whitespace-nowrap">
                       <span className="text-[9px] md:text-xs font-black text-gray-800 tracking-wide">{product.category}</span>
                       <div className="w-[1px] h-2 md:h-3 bg-gray-300"></div>
                       <span className="text-[9px] md:text-xs font-bold text-gray-500 flex items-center gap-0.5 md:gap-1">
                         4.9 <Star size={10} className="fill-yellow-400 text-yellow-400 -mt-0.5 md:w-3 md:h-3" />
                       </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="px-1.5 md:px-3 pb-2">
                    <div className="flex items-start justify-between gap-2 mb-2 md:mb-3">
                      <h3 className="font-bold text-gray-900 text-xs md:text-lg leading-snug line-clamp-2 group-hover:text-[#1875FF] transition-colors">
                        {product.title}
                      </h3>
                      <div className="bg-green-50 text-green-500 p-0.5 md:p-1 rounded-full shrink-0">
                        <Check className="w-3 h-3 md:w-3.5 md:h-3.5 stroke-[3]" />
                      </div>
                    </div>
                  </div>
                </Link>
                
                <div className="px-1.5 md:px-3 mt-auto flex items-center justify-between border-t border-gray-100 pt-3 md:pt-5 relative z-20">
                    <div className="flex flex-col">
                      <span className="text-sm md:text-xl font-black text-[#1A202C]">
                        ${(product.price / 15000).toFixed(2)}
                        <span className="text-[9px] md:text-xs text-gray-400 font-medium ml-1 block sm:inline">Rp {product.price.toLocaleString('id-ID')}</span>
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="hidden sm:flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                         <Minus size={14} className="text-gray-400 cursor-not-allowed" />
                         <span className="font-bold text-gray-800 text-sm">01</span>
                         <Plus size={14} className="text-gray-400 cursor-not-allowed" />
                      </div>
                      <a 
                        href={product.affiliate_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-[#1C2331] hover:bg-[#1875FF] text-white w-12 h-12 rounded-[1rem] flex items-center justify-center shadow-lg shadow-gray-900/20 transition-all hover:-translate-y-1"
                      >
                        <ShoppingCart size={18} className="ml-[-2px]" />
                      </a>
                    </div>
                  </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

    </div>
  );
}
