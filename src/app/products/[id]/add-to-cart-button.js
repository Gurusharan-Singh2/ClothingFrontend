'use client';

import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export default function AddToCartButton({ product }) {
  const { addItem } = useCartStore();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Button 
        size="lg" 
        className="w-full md:w-auto min-w-[200px]"
        onClick={handleAdd}
    >
      {isAdded ? 'Added to Cart' : 'Add to Cart'}
    </Button>
  );
}
