'use client';

import { useState } from 'react';
import { Box, ChevronRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export default function Navbar({ activePage = 'home' }: { activePage?: string }) {
  const [isLainnyaMenuOpen, setIsLainnyaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-4 md:py-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-3 text-white relative z-50">
        <Box size={24} className="text-white fill-white md:w-7 md:h-7" />
        <span className="text-lg md:text-xl font-bold tracking-tight">wempydyoctakoto</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-white/90 text-xs font-bold tracking-widest uppercase relative">
        <Link href="/" className={`hover:text-white transition-colors ${activePage === 'home' ? 'text-white' : ''}`}>Home</Link>
        <Link href="/#produk" className="hover:text-white transition-colors">Produk</Link>
        <Link href="/tentang" className={`hover:text-white transition-colors ${activePage === 'tentang' ? 'text-white' : ''}`}>Tentang</Link>
        <div className="relative">
          <button onClick={() => setIsLainnyaMenuOpen(!isLainnyaMenuOpen)} className="hover:text-white transition-colors flex items-center gap-1 focus:outline-none">
            Lainnya <motion.div animate={{ rotate: isLainnyaMenuOpen ? -90 : 90 }} transition={{ duration: 0.2 }}><ChevronRight size={14} /></motion.div>
          </button>
          <AnimatePresence>
            {isLainnyaMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full mt-4 right-0 bg-white text-gray-800 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 py-2 w-48 flex flex-col z-50 overflow-hidden"
              >
                <Link href="/kontak" className={`px-5 py-3 transition-colors text-left text-sm font-bold normal-case tracking-normal ${activePage === 'kontak' ? 'bg-blue-50 text-[#1875FF]' : 'hover:bg-blue-50 hover:text-[#1875FF]'}`}>Kontak Kami</Link>
                <Link href="/faq" className={`px-5 py-3 transition-colors text-left text-sm font-bold normal-case tracking-normal ${activePage === 'faq' ? 'bg-blue-50 text-[#1875FF]' : 'hover:bg-blue-50 hover:text-[#1875FF]'}`}>FAQ / Bantuan</Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        className="md:hidden text-white relative z-50 p-2 focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-[#1875FF] border-t border-white/10 shadow-2xl p-6 flex flex-col gap-4 z-40 md:hidden pb-8 rounded-b-3xl"
          >
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className={`text-base font-bold tracking-wider uppercase py-2 border-b border-white/10 ${activePage === 'home' ? 'text-white' : 'text-white/80'}`}>Home</Link>
            <Link href="/#produk" onClick={() => setIsMobileMenuOpen(false)} className="text-white/80 text-base font-bold tracking-wider uppercase py-2 border-b border-white/10">Produk</Link>
            <Link href="/tentang" onClick={() => setIsMobileMenuOpen(false)} className={`text-base font-bold tracking-wider uppercase py-2 border-b border-white/10 ${activePage === 'tentang' ? 'text-white' : 'text-white/80'}`}>Tentang</Link>
            <Link href="/kontak" onClick={() => setIsMobileMenuOpen(false)} className={`text-base font-bold tracking-wider uppercase py-2 border-b border-white/10 ${activePage === 'kontak' ? 'text-white' : 'text-white/80'}`}>Kontak Kami</Link>
            <Link href="/faq" onClick={() => setIsMobileMenuOpen(false)} className={`text-base font-bold tracking-wider uppercase py-2 border-b border-white/10 ${activePage === 'faq' ? 'text-white' : 'text-white/80'}`}>FAQ / Bantuan</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
