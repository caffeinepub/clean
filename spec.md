# Specification

## Summary
**Goal:** Build a minimalist skincare e-commerce website called "Clean." with four pages (Home, Products, Cart, Checkout), a client-side cart, and a backend product/order catalog.

**Planned changes:**
- Apply a clean, minimalist visual theme: off-white/warm neutral backgrounds, sage green or warm sand accents, elegant serif/sans-serif typography, generous whitespace, and the "Clean." brand name in every page header
- Create a Home page with a full-width hero (brand name, tagline, CTA to Products), a brand philosophy section, and a featured products preview (3–4 cards)
- Set up client-side routing for `/`, `/products`, `/cart`, and `/checkout` with a navigation header including links to Home, Products, and Cart on all pages
- Seed the backend with at least 6 skincare products (Cleanser, Moisturizer, Serum, Toner, Eye Cream, Face Mask), each with id, name, description, price, category, and image reference; expose list-all and get-by-id queries
- Create a Products page with a responsive product grid, category filter buttons, and "Add to Cart" functionality
- Implement a global client-side cart (React context) supporting add, remove, quantity update, and subtotal computation; show item count badge on the cart icon in the nav
- Create a Cart page listing items with quantity steppers, line totals, order subtotal, a "Proceed to Checkout" button, and an empty-state message linking back to Products
- Create a Checkout page with shipping and UI-only payment form fields, an order summary sidebar, backend order persistence on submission, success confirmation with order ID, and cart clearing after success

**User-visible outcome:** Users can browse skincare products, filter by category, add items to a cart, review their cart, and complete a checkout flow that saves their order and displays a confirmation.
