import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/commerce/ProductCard";
import { getFeaturedProducts } from "@/lib/api";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center bg-neutral-900 text-white overflow-hidden">
          <div 
            className="absolute inset-0 z-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"
          />
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight font-serif">
              New Season
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-neutral-100 font-light tracking-wide">
              Elevated essentials for the modern wardrobe.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-white text-black hover:bg-neutral-100 rounded-none px-8 h-14 text-sm tracking-widest uppercase">
                  Shop Collection
                </Button>
              </Link>
            </div>
          </div>
        </section>

        
        <section className="py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-4 font-serif">Selected for You</h2>
                <p className="text-neutral-500 font-light text-lg">Curated pieces for the season.</p>
              </div>
              <Link href="/products">
                <Button variant="ghost" className="hover:bg-transparent hover:underline underline-offset-4">View All</Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 bg-neutral-50">
          <div className="container mx-auto px-4">
             <h2 className="text-4xl font-bold mb-16 text-center font-serif">Shop by Category</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[700px]">
                <Link href="/category/tops" className="relative group overflow-hidden bg-neutral-200 row-span-2">
                    <div className="absolute inset-0 bg-[url('https://photos.vardanethnic.in/media/2024/05/GLAMOUR%20Vol%2002%201-scaled.webp')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-5xl font-bold text-white font-serif tracking-tight">Tops</h3>
                    </div>
                </Link>
                <div className="grid grid-rows-2 gap-6">
                    <Link href="/category/bottoms" className="relative group overflow-hidden bg-neutral-200">
                         <div className="absolute inset-0 bg-[url('https://mlada.in/cdn/shop/files/purple-active-flare-with-slit-pants-640889.jpg?v=1723083277&width=1366')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <h3 className="text-4xl font-bold text-white font-serif tracking-tight">Bottoms</h3>
                         </div>
                    </Link>
                    <Link href="/category/outerwear" className="relative group overflow-hidden bg-neutral-200">
                         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <h3 className="text-4xl font-bold text-white font-serif tracking-tight">Outerwear</h3>
                         </div>
                    </Link>
                </div>
            <div className="grid grid-rows-2 gap-6">
  <Link
    href="/category/kids-bottoms"
    className="relative group overflow-hidden rounded-2xl bg-yellow-100"
  >
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
    <div className="absolute inset-0 flex items-center justify-center">
      <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
        Kids Bottoms
      </h3>
    </div>
  </Link>

  <Link
    href="/category/kids-outerwear"
    className="relative group overflow-hidden rounded-2xl bg-sky-100"
  >
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542060748-10c28b62716f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
    <div className="absolute inset-0 flex items-center justify-center">
      <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
        Kids Outerwear
      </h3>
    </div>
  </Link>
</div>

             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
