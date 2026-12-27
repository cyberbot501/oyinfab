This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# oyinfab
# Supabase backend setup

The app uses Next.js Route Handler/Node.js server capabilities and Supabase Auth + Postgres. The browser uses Supabase's publishable (anon) key with row-level security; never put a service-role key in a `NEXT_PUBLIC_*` variable.

1. Create a Supabase project.
2. In Supabase **SQL Editor**, paste and run the complete [`src/lib/supabase/schema.sql`](src/lib/supabase/schema.sql) file. It creates profiles, categories, products, saved studio outfits, orders, order items, wallet transactions, security policies, a profile trigger, and the `create_pending_order` checkout function.
3. Copy `.env.example` to `.env.local` and fill in the Project URL and anon/publishable key from **Project Settings → API**.
4. Register a store-owner account in the app. In SQL Editor, promote it with `update public.profiles set role = 'admin' where email = 'your-email@example.com';`.
5. Add categories and products in the admin area. RLS allows public catalog reads and admin-only catalog changes.

The same SQL creates a public-read Storage bucket named `product-images` with an 8 MB image limit. Admin uploads and deletes are protected by the admin profile role. Each file is stored under `<product-id>/<unique-file-name>`; the resulting public URL is saved in that product row's `image` column. Existing remote image URLs can still be entered directly.

All prices are stored and displayed in NGN. The schema includes a one-time migration for older USD rows at the rounded reference rate of ₦1,400 per $1; rows already marked NGN are not converted again. The sample catalog, local demo data, order fees, and free-shipping threshold use the same conversion.

After checkout, the API stores the complete order in Supabase and sends separate order summaries to the admin and customer by email. WhatsApp click-to-chat opens the admin number in `NEXT_PUBLIC_WHATSAPP_ORDER_TO` with the order summary, items, totals, and delivery address prefilled; the customer reviews the message and taps Send. Resend is attempted first; SMTP is the fallback. Add provider credentials in `.env.local`. Admins can update fulfillment stages and tracking details from the order page; customers see their status, tracking number, and carrier link in Account.

Orders are created as pending order requests and server-priced by the SQL function. Checkout has no payment-method selector and does not charge a payment provider; the admin contacts the customer to arrange payment. Supabase Auth email confirmation settings also control whether signup returns an immediate session.
