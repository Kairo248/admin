# Nathi Salon – Admin Dashboard

Production-ready admin dashboard for managing the salon product catalog. Built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS**, **Shadcn/UI**, and **Supabase**.

## Features

- **Auth**: Supabase Auth; login page and protected product routes
- **Add Product**: React Hook Form + Zod, category select, toggles (New / Special / Promotion), image dropzone → Supabase Storage
- **Inventory**: Shadcn-style data table with image, name, category, price, status badges; Edit and Delete (server actions)
- **UX**: Sonner toasts, loading states on submit and delete

## Setup

1. **Environment**

   Copy `.env.local.example` to `.env.local` and set:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. **Database**

   Run the SQL in `../supabase/migrations/001_create_products_table.sql` in the Supabase SQL Editor (and optionally `002_storage_bucket_products.sql` for storage).  
   Create a **Storage** bucket named `products` (public) in the Supabase Dashboard if you use image uploads.

3. **Auth**

   In Supabase Dashboard → Authentication → Providers, enable Email (or desired provider). Create a user for admin login.

4. **Install and run**

   ```bash
   npm install
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Sign in, then use **Products** and **Add Product**.

## Scripts

- `npm run dev` – development
- `npm run build` – production build
- `npm run start` – run production build
