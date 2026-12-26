# VISION Fashion Store

A responsive clothing and footwear storefront inspired by the Jumia mobile pages supplied as references.

## Included
- VISION branding and red/black/white visual style
- Responsive desktop category sidebar and mobile category chips/navigation
- Search, category filtering and sorting
- Product cards and product detail view
- Product size, colour and quantity selection
- Shopping cart with quantity controls
- Customer order form that prepares an order message in WhatsApp
- Owner dashboard to add, edit and delete products
- Owner-only admin screen in this front-end demo
- Products, cart and store WhatsApp number (+233537054807 is prefilled) saved in browser local storage

## Run it
Open `index.html` in a browser, or upload the project folder contents to Netlify.

## Demo admin access
- Email: `vision@whoisvision.com`
- Password: `1766@Suhail`

The demo owner login is hardcoded in `app.js`; change it before handing the template to a buyer.

## Important before real public launch
This is a working front-end prototype. The admin credentials and product data are stored in browser JavaScript/local storage, so this is **not secure authentication** and changes are saved only in the browser/device where they were made. Customers on other devices will not automatically see the owner's changes.

For a real multi-customer store, connect a backend such as Supabase or Firebase:
1. Use server-side authentication with an owner account only.
2. Store products and stock in a database.
3. Enable public read access for products, but restrict create/update/delete to the authenticated owner.
4. Store uploaded product photos in cloud storage.
5. Connect a Ghana payment provider (for example, Paystack or Hubtel) before accepting online payments.
6. Keep order creation and payment verification on the server.

The checkout currently sends the customer's order details to the store's WhatsApp. To activate it, sign in to Admin → Store Settings. The default order number is +233537054807 and can be changed any time.

## Product photos
The starter catalogue uses remote Unsplash image URLs as sample visuals. Replace them with the seller's own product photo URLs in the admin dashboard.
