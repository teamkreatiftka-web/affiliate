'use client';

import { useState } from 'react';
import { Box, ChevronRight, CheckCircle2, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function TentangPage() {
  const [isLainnyaMenuOpen, setIsLainnyaMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans selection:bg-blue-300 selection:text-blue-900 pb-20">
      
      {/* Hero Section */}
      <div className="relative bg-[#1875FF] min-h-[50vh] rounded-b-[2.5rem] overflow-hidden flex flex-col pb-8">
        {/* Clouds / Lighting overlay */}
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.4) 0%, transparent 60%)' }}></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#60A5FA] to-transparent opacity-40"></div>
        
        {/* Navbar */}
        <Navbar activePage="tentang" />

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-10 pb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white max-w-4xl leading-[1.1] tracking-tight mb-4 md:mb-6">
            Tentang Kami
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl font-medium px-4">
            Mengenal lebih dekat perjalanan dan visi kami
          </p>
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 px-4 text-center max-w-5xl mx-auto">
         <div className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-8 flex items-center justify-center gap-3">
           <span className="w-2 h-2 bg-gray-400 rounded-full"></span> STORY
         </div>
         <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-[1.2] tracking-tight mb-16">
            A global partner <br className="hidden md:block" />
            dedicated to building <span className="inline-flex items-center justify-center bg-[#43B5FF] text-white w-10 h-10 md:w-14 md:h-14 rounded-full mx-2 shadow-lg align-middle"><CheckCircle2 size={24} className="md:w-8 md:h-8"/></span> smarter <br className="hidden md:block"/>
            and <span className="inline-flex items-center justify-center bg-[#D1F34D] text-black w-10 h-10 md:w-14 md:h-14 rounded-full mx-2 shadow-lg align-middle"><Star size={20} className="md:w-7 md:h-7 fill-black"/></span> more adaptive
         </h2>
         
         <div className="text-left text-gray-600 max-w-3xl mx-auto space-y-6 text-lg">
            <p>
              Berawal dari keinginan untuk mempermudah semua orang dalam menemukan produk berkualitas dengan harga terbaik, Wempy Dyocta Koto hadir sebagai platform kurasi produk unggulan.
            </p>
            <p>
              Kami mengkurasi dan menyeleksi berbagai macam produk unggulan, memberikan review yang jujur, dan menghubungkan Anda langsung ke penawaran terbaik di berbagai e-commerce terpercaya. Misi kami adalah menjadi panduan belanja cerdas untuk Anda.
            </p>
         </div>
      </section>

    </div>
  );
}
