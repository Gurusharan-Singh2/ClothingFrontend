import { ProductCard } from '@/components/commerce/ProductCard';
import { getProducts, getCategories } from '@/lib/api';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }) {
  const { slug } = await params; // Await params in newer Next.js versions
  const products = await getProducts(slug);
  const categories = await getCategories();
  
  const currentCategory = categories.find(c => c.id === slug);
  
  if (!currentCategory && slug !== 'all') {
    // Ideally handle 404, but for now might just show empty or redirect
    // notFound(); 
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 space-y-6">
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link 
                      href={cat.id === 'all' ? '/products' : `/category/${cat.id}`}
                      className={cn(
                        "text-sm hover:text-black transition-colors",
                         cat.id === slug ? "font-medium text-black" : "text-neutral-500"
                      )}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-bold capitalize">{currentCategory?.name || slug}</h1>
              <p className="text-neutral-500 mt-2">{products.length} items</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length > 0 ? (
                products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-neutral-500">
                    No products found in this category.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
