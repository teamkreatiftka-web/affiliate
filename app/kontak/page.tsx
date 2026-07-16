'use client';

import { useState } from 'react';
import { Box, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function KontakPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans selection:bg-blue-300 selection:text-blue-900 pb-20">
      
      {/* Hero Section */}
      <div className="relative bg-[#1875FF] min-h-[50vh] rounded-b-[2.5rem] overflow-hidden flex flex-col pb-8">
        {/* Clouds / Lighting overlay */}
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.4) 0%, transparent 60%)' }}></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#60A5FA] to-transparent opacity-40"></div>
        
        {/* Navbar */}
        <Navbar activePage="kontak" />

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-10 pb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white max-w-4xl leading-[1.1] tracking-tight mb-4 md:mb-6">
            Kontak Kami
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl font-medium px-4">
            Ada pertanyaan? Jangan ragu untuk menghubungi kami
          </p>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-24 px-4 max-w-5xl mx-auto -mt-16 relative z-30">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] border border-gray-100 grid md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Kirim Pesan</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Nama Lengkap</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1875FF]/20 focus:border-[#1875FF] transition-all" placeholder="Masukkan nama..." />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1875FF]/20 focus:border-[#1875FF] transition-all" placeholder="email@contoh.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Pesan</label>
                <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1875FF]/20 focus:border-[#1875FF] transition-all" placeholder="Bagaimana kami bisa membantu Anda?"></textarea>
              </div>
              <button className="w-full bg-[#1875FF] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-[#1875FF]/30 mt-4">
                Kirim Sekarang
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Informasi</h2>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1875FF] flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">Email</div>
                <div className="text-gray-500 mt-1">teamkreatiftka@gmail.com</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1875FF] flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">Telepon / WhatsApp</div>
                <div className="text-gray-500 mt-1">+62 812 3456 7890</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1875FF] flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900">Alamat</div>
                <div className="text-gray-500 mt-1 leading-relaxed">
                  Gedung XYZ, Lantai 12<br/>
                  Jl. Jendral Sudirman No. 123<br/>
                  Jakarta Selatan, Indonesia 12190
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

    </div>
  );
}
