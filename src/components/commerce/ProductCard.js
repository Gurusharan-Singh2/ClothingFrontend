'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Plus, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from '@/components/ui/image-with-fallback';

export function ProductCard({ product }) {
  const { addItem } = useCartStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col"
    >
      {/* Image Container */}
      <div className="aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100 relative mb-4 shadow-sm group-hover:shadow-xl transition-shadow duration-300">
        <Link href={`/products/${product.id}`} className="block h-full w-full">
            <ImageWithFallback
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
        </Link>
        
        {/* Quick Add Button & Rating - Fades in on Hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-end bg-gradient-to-t from-black/50 to-transparent">
          <div className="text-white text-xs font-medium bg-black/50 backdrop-blur-md px-2 py-1 rounded-full">
            ★ {product.rating}
          </div>
          <Button
            size="icon"
            className="h-10 w-10 rounded-full shadow-lg bg-white text-black hover:bg-neutral-100 hover:scale-110 transition-all border-none"
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <h3 className="text-base font-medium text-neutral-900 leading-tight">
          <Link href={`/products/${product.id}`} className="hover:underline underline-offset-2 decoration-neutral-300">
            {product.name}
          </Link>
        </h3>
        <div className="flex justify-between items-center text-sm">
             <p className="text-neutral-500 capitalize">{product.category}</p>
             <p className="font-semibold text-neutral-900">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </motion.div>
  );
}
