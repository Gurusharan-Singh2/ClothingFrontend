import { getProduct, getProducts } from '@/lib/api';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { ImageWithFallback } from '@/components/ui/image-with-fallback';
import { Star, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import AddToCartButton from './add-to-cart-button'; // Client component

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  
  if (!product) return <div>Product not found</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link href="/products" className="inline-flex items-center text-sm text-neutral-500 hover:text-black mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Products
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative aspect-square md:aspect-[4/5] bg-neutral-100 rounded-xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                    <span className="text-2xl font-medium">${product.price}</span>
                    <div className="flex items-center text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 text-sm font-medium text-neutral-600">{product.rating} (124 reviews)</span>
                    </div>
                </div>
                <p className="text-neutral-600 leading-relaxed text-lg">
                    {product.description}
                </p>
            </div>

            <div className="space-y-4">
                <h3 className="font-medium">Select Size</h3>
                <div className="flex gap-3">
                    {['S', 'M', 'L', 'XL'].map((size) => (
                        <button key={size} className="h-12 w-12 rounded-full border border-neutral-200 flex items-center justify-center hover:border-black hover:bg-neutral-50 focus:bg-black focus:text-white transition-all">
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            <div className="border-t border-neutral-200 pt-8 space-y-4">
                <AddToCartButton product={product} />
                
                <div className="grid grid-cols-2 gap-4 text-sm text-neutral-600 mt-6">
                    <div className="flex items-center gap-2">
                        <Truck className="h-5 w-5" />
                        Free Shipping
                    </div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5" />
                        2 Year Warranty
                    </div>
                </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
