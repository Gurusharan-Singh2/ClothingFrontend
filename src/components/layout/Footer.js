export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">LUMIN</h3>
            <p className="text-neutral-500 text-sm">
              Premium essentials for the modern wardrobe.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li>All Products</li>
              <li>New Arrivals</li>
              <li>Featured</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li>Contact</li>
              <li>Shipping</li>
              <li>Returns</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Social</h4>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>Pinterest</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-200 mt-12 pt-8 text-center text-sm text-neutral-400">
          © {new Date().getFullYear()} Lumin. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
