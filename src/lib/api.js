import { products, categories } from '@/data/products';

export async function getProducts(category) {
      
  if (category && category !== 'all') {
    return products.filter((p) => p.category === category);
  }
  return products;
}

export async function getProduct(id) {
  
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error('Product not found');
  return product;
}

export async function getCategories() {
 
  return categories;
}

export async function getFeaturedProducts() {
 
  return products.slice(0, 4);
}
