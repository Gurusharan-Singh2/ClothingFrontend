'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { getTotalItems, openCart } = useCartStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const totalItems = getTotalItems();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20); // Slightly more threshold
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-500 ease-in-out',
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-neutral-100 py-2'
          : 'bg-transparent py-4'
      )}
    >
      <div className="container mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif font-bold text-2xl tracking-tighter z-50 hover:opacity-80 transition-opacity">
          LUMIN
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <Link href="/products" className="text-sm font-medium hover:text-neutral-600 transition-colors tracking-wide">
            All Products
          </Link>
          <Link href="/category/tops" className="text-sm font-medium hover:text-neutral-600 transition-colors tracking-wide">
            Tops
          </Link>
          <Link href="/category/bottoms" className="text-sm font-medium hover:text-neutral-600 transition-colors tracking-wide">
            Bottoms
          </Link>
          <Link href="/category/accessories" className="text-sm font-medium hover:text-neutral-600 transition-colors tracking-wide">
            Accessories
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 z-50">
          <Button variant="ghost" size="icon" className="hidden sm:flex hover:bg-neutral-100 rounded-full">
            <Search className="h-5 w-5" />
          </Button>
          
            <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative hover:bg-neutral-100 rounded-full">
                <ShoppingBag className="h-5 w-5" />
                {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                    {totalItems}
                </span>
                )}
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: '100vh' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-0 left-0 w-full bg-white z-40 flex flex-col pt-24 px-6 gap-6 md:hidden"
            >
              <nav className="flex flex-col gap-6">
                  <Link href="/products" className="text-3xl font-serif font-bold py-2 border-b border-neutral-100">
                    All Products
                  </Link>
                  <Link href="/category/tops" className="text-3xl font-serif font-bold py-2 border-b border-neutral-100">
                    Tops
                  </Link>
                  <Link href="/category/bottoms" className="text-3xl font-serif font-bold py-2 border-b border-neutral-100">
                    Bottoms
                  </Link>
                  <Link href="/category/accessories" className="text-3xl font-serif font-bold py-2 border-b border-neutral-100">
                    Accessories
                  </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
