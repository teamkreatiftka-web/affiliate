'use client';

import { useState } from 'react';
import { Box, HelpCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const faqs = [
  {
    q: "Bagaimana cara membeli produk?",
    a: "Anda bisa menekan tombol 'Beli di Shopee' pada halaman detail produk yang akan otomatis mengarahkan Anda ke toko resmi untuk proses checkout."
  },
  {
    q: "Apakah produk yang dijual dijamin asli?",
    a: "Tentu. Semua produk yang kami rekomendasikan telah melalui kurasi yang ketat dan dijual oleh toko terpercaya di marketplace resmi."
  },
  {
    q: "Bagaimana dengan kebijakan garansi dan pengembalian?",
    a: "Garansi dan pengembalian barang mengikuti Syarat & Ketentuan dari pihak Shopee dan penjual langsung. Pastikan membaca deskripsi produk di Shopee."
  },
  {
    q: "Berapa lama waktu pengiriman yang dibutuhkan?",
    a: "Waktu pengiriman bergantung pada ekspedisi yang Anda pilih di aplikasi Shopee, biasanya memakan waktu 1-5 hari kerja tergantung dari lokasi Anda."
  }
];

export default function FAQPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans selection:bg-blue-300 selection:text-blue-900 pb-20">
      
      {/* Hero Section */}
      <div className="relative bg-[#1875FF] min-h-[50vh] rounded-b-[2.5rem] overflow-hidden flex flex-col pb-8">
        {/* Clouds / Lighting overlay */}
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.4) 0%, transparent 60%)' }}></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#60A5FA] to-transparent opacity-40"></div>
        
        {/* Navbar */}
        <Navbar activePage="faq" />

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-10 pb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white max-w-4xl leading-[1.1] tracking-tight mb-4 md:mb-6">
            FAQ & Bantuan
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl font-medium px-4">
            Temukan jawaban untuk pertanyaan yang sering diajukan
          </p>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-24 px-4 max-w-4xl mx-auto -mt-16 relative z-30">
        <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col gap-4">
          
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300">
              <button 
                onClick={() => toggleFaq(i)}
                className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-colors ${openFaqIndex === i ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'}`}
              >
                <span className="font-bold text-gray-900 pr-4">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${openFaqIndex === i ? 'bg-[#1875FF] text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                  <ChevronDown size={18} />
                </div>
              </button>
              
              <AnimatePresence>
                {openFaqIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 md:p-6 pt-0 text-gray-600 leading-relaxed bg-gray-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">Masih punya pertanyaan lainnya?</p>
          <Link href="/kontak" className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-gray-200 hover:border-gray-300 text-gray-800 font-bold rounded-full transition-all shadow-sm hover:shadow-md">
            Hubungi Kami <HelpCircle size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
