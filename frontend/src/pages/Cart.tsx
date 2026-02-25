import { Link } from '@tanstack/react-router';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { formatPrice } from '../components/ProductCard';

const CATEGORY_IMAGES: Record<string, string> = {
  'Cleanser': '/assets/generated/product-cleanser.dim_600x600.png',
  'Moisturizer': '/assets/generated/product-moisturizer.dim_600x600.png',
  'Serum': '/assets/generated/product-serum.dim_600x600.png',
  'Toner': '/assets/generated/product-toner.dim_600x600.png',
  'Eye Care': '/assets/generated/product-eyecream.dim_600x600.png',
  'Sun Protection': '/assets/generated/product-mask.dim_600x600.png',
  'Mask': '/assets/generated/product-mask.dim_600x600.png',
};

export default function Cart() {
  const { items, removeFromCart, updateQuantity, getSubtotal } = useCart();
  const subtotal = getSubtotal();

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-40" />
        <h1 className="font-serif text-4xl font-semibold text-foreground mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          Looks like you haven't added anything yet. Explore our range to find your perfect routine.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 transition-opacity"
        >
          Shop Products
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-3">
          Review
        </p>
        <h1 className="font-serif text-5xl font-semibold text-foreground">Your Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-0 divide-y divide-border">
          {items.map(({ product, quantity }) => {
            const imgSrc = CATEGORY_IMAGES[product.category] || '/assets/generated/product-cleanser.dim_600x600.png';
            const lineTotal = Number(product.price) * quantity;

            return (
              <div key={product.id.toString()} className="flex gap-5 py-6">
                {/* Image */}
                <div className="w-24 h-24 flex-shrink-0 bg-secondary rounded-sm overflow-hidden">
                  <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                    {product.category}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {formatPrice(product.price)} each
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-border rounded-sm">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Line Total */}
                <div className="text-right flex-shrink-0">
                  <p className="font-serif text-lg font-semibold text-foreground">
                    {formatPrice(BigInt(lineTotal))}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary/40 border border-border rounded-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id.toString()} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate mr-2">
                    {product.name} × {quantity}
                  </span>
                  <span className="text-foreground font-medium flex-shrink-0">
                    {formatPrice(BigInt(Number(product.price) * quantity))}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-medium text-foreground">Subtotal</span>
                <span className="font-serif text-xl font-semibold text-foreground">
                  {formatPrice(BigInt(subtotal))}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Shipping calculated at checkout</p>
            </div>

            <Link
              to="/checkout"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 transition-opacity"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/products"
              className="w-full flex items-center justify-center mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
