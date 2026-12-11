# Al-Rayes — Car Rental & Modification

Al-Rayes is a black and red automotive website with a car-rental enquiry section, an editable modification-parts catalogue, and WhatsApp contact at **+94 743 591 001**. Customers can place parts order requests; there is no checkout payment or delivery booking.

## Run it in VS Code

1. Install Node.js 18 or newer.
2. Open this folder in VS Code.
3. In the VS Code terminal, run `npm install` and then `npm start`.
4. Open [http://localhost:3000](http://localhost:3000).
5. Choose **Admin Access** at the bottom to set your private admin password.

The administrator can add, edit and remove parts, manage order requests, and update the store name, logo, currency and storefront copy. The supplied Al-Rayes logo is in `assets/al-rayes-logo.jpeg`. To replace it manually, put your logo in `assets/` and update the logo image path in **Admin Access → Store details**.

## Database

For local preview, the site uses JSON files in `data/`. When `DATABASE_URL` is set, it automatically creates its PostgreSQL tables and stores products, settings, the admin password hash and customer order requests in the database. Existing local JSON data is copied into a fresh database on its first start. PostgreSQL is provided by your hosting service or database provider; set its connection URL as a private environment variable named `DATABASE_URL`.

For a hosted site, use a Node.js host with a PostgreSQL database. Set the start command to `npm start`, set `NODE_ENV=production`, set `COOKIE_SECURE=true` when the site uses HTTPS, and add `DATABASE_URL` in the host's private environment settings. The server will refuse to start in production without `DATABASE_URL` so customer requests cannot silently be saved to temporary local files. See `.env.example` for the expected setting format. Never put a real database URL or password in GitHub.

After deployment, open the site's `/` address and choose **Admin Access** to create the admin account. Keep that password private. Back up the database through its provider.

## Customer requests

The site does not take payment, collect a delivery address or book a courier. Customers send a parts request; you confirm availability and details directly, including by WhatsApp.
