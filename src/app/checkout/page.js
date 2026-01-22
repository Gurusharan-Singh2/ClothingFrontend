'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/store';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { getTotalPrice, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
                    <p className="text-neutral-600 mb-8">Thank you for your purchase. We have received your order and are getting it ready.</p>
                    <Link href="/">
                        <Button size="lg">Continue Shopping</Button>
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <form onSubmit={handleCheckout} className="space-y-8">
                <div>
                    <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                    <div className="space-y-4">
                        <input className="w-full p-3 border border-neutral-200 rounded-md" placeholder="Email address" required type="email" />
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input className="col-span-1 p-3 border border-neutral-200 rounded-md" placeholder="First name" required />
                        <input className="col-span-1 p-3 border border-neutral-200 rounded-md" placeholder="Last name" required />
                        <input className="col-span-2 p-3 border border-neutral-200 rounded-md" placeholder="Address" required />
                        <input className="col-span-1 p-3 border border-neutral-200 rounded-md" placeholder="City" required />
                        <input className="col-span-1 p-3 border border-neutral-200 rounded-md" placeholder="Postal code" required />
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Payment</h2>
                    <div className="p-4 border border-neutral-200 rounded-md bg-neutral-50 text-sm text-neutral-500">
                        Payment integration is disabled for this demo. No real charge will occur.
                    </div>
                </div>

                <Button size="lg" className="w-full" isLoading={isProcessing}>
                    Pay ${getTotalPrice().toFixed(2)}
                </Button>
            </form>

            <div className="bg-neutral-50 p-8 rounded-lg h-fit">
                <h3 className="font-semibold mb-4">In your bag</h3>
                <div className="flex justify-between py-4 border-b border-neutral-200">
                    <span>Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-4 font-bold text-lg">
                    <span>Total</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
