import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useCart } from '../contexts/CartContext';
import { usePlaceOrder } from '../hooks/useQueries';
import { formatPrice } from '../components/ProductCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';

interface FormData {
  fullName: string;
  email: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

const INITIAL_FORM: FormData = {
  fullName: '',
  email: '',
  street: '',
  city: '',
  postalCode: '',
  country: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

const CATEGORY_IMAGES: Record<string, string> = {
  'Cleanser': '/assets/generated/product-cleanser.dim_600x600.png',
  'Moisturizer': '/assets/generated/product-moisturizer.dim_600x600.png',
  'Serum': '/assets/generated/product-serum.dim_600x600.png',
  'Toner': '/assets/generated/product-toner.dim_600x600.png',
  'Eye Care': '/assets/generated/product-eyecream.dim_600x600.png',
  'Sun Protection': '/assets/generated/product-mask.dim_600x600.png',
  'Mask': '/assets/generated/product-mask.dim_600x600.png',
};

export default function Checkout() {
  const { items, getSubtotal, clearCart } = useCart();
  const subtotal = getSubtotal();
  const placeOrder = usePlaceOrder();

  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [orderId, setOrderId] = useState<bigint | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    const required: (keyof FormData)[] = ['fullName', 'email', 'street', 'city', 'postalCode', 'country', 'cardNumber', 'expiry', 'cvv'];
    required.forEach(field => {
      if (!form[field].trim()) {
        newErrors[field] = 'This field is required';
      }
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (items.length === 0) return;

    const shippingAddress = `${form.street}, ${form.city}, ${form.postalCode}, ${form.country}`;
    const orderItems: Array<[bigint, bigint]> = items.map(({ product, quantity }) => [
      product.id,
      BigInt(quantity),
    ]);

    try {
      const id = await placeOrder.mutateAsync({
        customerName: form.fullName,
        email: form.email,
        shippingAddress,
        items: orderItems,
      });
      setOrderId(id);
      clearCart();
    } catch (err) {
      console.error('Order failed:', err);
    }
  };

  // Success screen
  if (orderId !== null) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-accent-foreground" />
        </div>
        <h1 className="font-serif text-4xl font-semibold text-foreground mb-3">
          Order Confirmed!
        </h1>
        <p className="text-muted-foreground mb-2">
          Thank you, {form.fullName}. Your order has been placed successfully.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          A confirmation will be sent to <span className="text-foreground font-medium">{form.email}</span>
        </p>
        <div className="bg-secondary/50 border border-border rounded-sm px-8 py-6 mb-8 inline-block">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Order ID</p>
          <p className="font-serif text-3xl font-semibold text-foreground">#{orderId.toString()}</p>
        </div>
        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Empty cart redirect hint
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-foreground mb-4">Nothing to checkout</h1>
        <p className="text-muted-foreground mb-8">Your cart is empty. Add some products first.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 transition-opacity"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-3">
          Final Step
        </p>
        <h1 className="font-serif text-5xl font-semibold text-foreground">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8">
          {/* Shipping */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-5 pb-3 border-b border-border">
              Shipping Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="fullName" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className={`rounded-sm ${errors.fullName ? 'border-destructive' : ''}`}
                />
                {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  className={`rounded-sm ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="street" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Street Address
                </Label>
                <Input
                  id="street"
                  name="street"
                  value={form.street}
                  onChange={handleChange}
                  placeholder="123 Main Street"
                  className={`rounded-sm ${errors.street ? 'border-destructive' : ''}`}
                />
                {errors.street && <p className="text-xs text-destructive mt-1">{errors.street}</p>}
              </div>
              <div>
                <Label htmlFor="city" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  City
                </Label>
                <Input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className={`rounded-sm ${errors.city ? 'border-destructive' : ''}`}
                />
                {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
              </div>
              <div>
                <Label htmlFor="postalCode" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Postal Code
                </Label>
                <Input
                  id="postalCode"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  placeholder="10001"
                  className={`rounded-sm ${errors.postalCode ? 'border-destructive' : ''}`}
                />
                {errors.postalCode && <p className="text-xs text-destructive mt-1">{errors.postalCode}</p>}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="country" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Country
                </Label>
                <Input
                  id="country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="United States"
                  className={`rounded-sm ${errors.country ? 'border-destructive' : ''}`}
                />
                {errors.country && <p className="text-xs text-destructive mt-1">{errors.country}</p>}
              </div>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-foreground mb-1 pb-3 border-b border-border flex items-center justify-between">
              Payment Details
              <span className="text-xs font-sans font-normal text-muted-foreground normal-case tracking-normal">UI only — no real charges</span>
            </h2>
            <p className="text-xs text-muted-foreground mb-5 mt-3">
              This is a demo. No real payment will be processed.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="cardNumber" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Card Number
                </Label>
                <Input
                  id="cardNumber"
                  name="cardNumber"
                  value={form.cardNumber}
                  onChange={handleChange}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className={`rounded-sm font-mono ${errors.cardNumber ? 'border-destructive' : ''}`}
                />
                {errors.cardNumber && <p className="text-xs text-destructive mt-1">{errors.cardNumber}</p>}
              </div>
              <div>
                <Label htmlFor="expiry" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Expiry Date
                </Label>
                <Input
                  id="expiry"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  placeholder="MM / YY"
                  maxLength={7}
                  className={`rounded-sm font-mono ${errors.expiry ? 'border-destructive' : ''}`}
                />
                {errors.expiry && <p className="text-xs text-destructive mt-1">{errors.expiry}</p>}
              </div>
              <div>
                <Label htmlFor="cvv" className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  CVV
                </Label>
                <Input
                  id="cvv"
                  name="cvv"
                  value={form.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength={4}
                  className={`rounded-sm font-mono ${errors.cvv ? 'border-destructive' : ''}`}
                />
                {errors.cvv && <p className="text-xs text-destructive mt-1">{errors.cvv}</p>}
              </div>
            </div>
          </div>

          {placeOrder.isError && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-sm px-4 py-3">
              <p className="text-sm text-destructive">
                Something went wrong placing your order. Please try again.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={placeOrder.isPending}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground text-sm font-medium uppercase tracking-wider rounded-sm hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {placeOrder.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Placing Order...
              </>
            ) : (
              <>
                Place Order — {formatPrice(BigInt(subtotal))}
              </>
            )}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-secondary/40 border border-border rounded-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {items.map(({ product, quantity }) => {
                const imgSrc = CATEGORY_IMAGES[product.category] || '/assets/generated/product-cleanser.dim_600x600.png';
                return (
                  <div key={product.id.toString()} className="flex gap-3 items-center">
                    <div className="w-14 h-14 flex-shrink-0 bg-secondary rounded-sm overflow-hidden">
                      <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-foreground flex-shrink-0">
                      {formatPrice(BigInt(Number(product.price) * quantity))}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">{formatPrice(BigInt(subtotal))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">Free</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-border">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-serif text-xl font-semibold text-foreground">
                  {formatPrice(BigInt(subtotal))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
