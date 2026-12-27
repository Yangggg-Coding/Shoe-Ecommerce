# Sneaker Step

A responsive shoe-storefront demo built with HTML, CSS, and vanilla JavaScript modules. It includes a searchable catalog, product details, wishlist, and a local cart/checkout experience.

## Run locally

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Other project commands:

```sh
npm run build
npm run preview
npm test
npm run lint
npm run format
```

## Storefront behavior

- Product data lives in `Data/data.js`. Product prices are numeric and each product exposes size variants with demo stock quantities.
- Cart state is saved in `localStorage` as lines with a product ID, shoe size, and quantity. Existing carts in the former product-ID format are migrated when first loaded.
- Wishlist IDs are validated against the current catalog before rendering.
- Cart and wishlist state remain in the current browser only; they are not shared across devices.
- Checkout validates contact and shipping fields, applies the `STEP10` demo promo code, and presents a local confirmation. It does not create an order or process payment.

## Important limitations

This is not a production store. Inventory is sample data, product catalog data and customer state are client-side, and no account, order API, payment processor, or shipping integration is configured. Do not enter real payment details. A production launch needs a trusted backend, authoritative inventory/pricing, secure authentication, and a hosted payment provider flow.

Some product photography is loaded from external image URLs. Replace demo images with accurate, licensed product assets before launch.
