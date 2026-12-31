# Backend Setup Guide — Maison Amour by Rahmat (Supabase, ₹0 / month)

This connects your website to a **real free PostgreSQL database, secure owner login, photo upload storage, and live customer order log** — with zero credit card and zero build tools required.

---

## Step 1 — Create Your Free Supabase Project (2 min)
1. Go to [https://supabase.com](https://supabase.com) and click **Start your project** (free plan — no credit card required).
2. Click **New Project**:
   - Name: `maison-amour`
   - Choose a strong database password (save it somewhere safe)
   - Region: choose **Mumbai (`ap-south-1`)** for fastest speed across India
3. Wait ~60 seconds for the project to finish setting up.

---

## Step 2 — Run the Database & Security Script (1 min)
1. In your Supabase sidebar, click **SQL Editor** → **New query**.
2. Open **`supabase/schema.sql`** from this folder, copy everything, and paste it in.
3. Find line ~186:
   ```sql
   values ('owner@your-domain.example', 'Maison Amour by Rahmat Owner')
   ```
   Replace `owner@your-domain.example` with **your real email address**.
4. Click **Run**. You should see `Success. No rows returned`.

This automatically creates:
- `products` table (seeded with all 9 current Maison Amour pieces)
- `site_settings` table (announcements, WhatsApp, Instagram, FAQs, policies)
- `orders` table (logs every WhatsApp inquiry automatically)
- `admin_users` allowlist + strict Row Level Security (only **your** email can edit!)
- `product-images` Storage bucket (public view, admin-only upload)

---

## Step 3 — Create Your Owner Admin Login (1 min)
1. In Supabase sidebar, click **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter **the exact same email** you put in `admin_users` and pick a strong password.
3. Toggle **Auto Confirm User** ON and click **Create user**.

---

## Step 4 — Connect Your Website (1 min)
1. In Supabase sidebar, click **Project Settings** → **API** (or **Data API**).
2. Copy:
   - **Project URL** (looks like `https://xxxxxx.supabase.co`)
   - **`anon` / `public` key** (starts with `eyJ...`) — **NEVER copy `service_role`!**
3. Open **`js/data/supabaseConfig.js`** in Notepad/VS Code and paste both values:
   ```js
   window.SUPABASE_CONFIG = {
     SUPABASE_URL: "https://xxxxxx.supabase.co",
     SUPABASE_ANON_KEY: "eyJ...",
     STORAGE_BUCKET: "product-images",
   };
   ```

---

## Step 5 — Deploy & Log Into Your Admin Panel!
1. Re-upload the updated **`maison-amour`** folder to [https://app.netlify.com/drop](https://app.netlify.com/drop) (or update your existing Netlify site).
2. Open **`https://YOUR-SITE.netlify.app/admin.html`** (also linked quietly as **Atelier Admin →** in your footer).
3. Sign in with your email and password!

From your phone or laptop you can now:
- **Add, edit, or delete jewellery pieces & prices**
- **Upload real product photos directly**
- **Mark items In Stock / Sold Out (with optional stock qty)**
- **View & manage every WhatsApp order inquiry** (`New → Confirmed → Paid → Shipped → Delivered`)
- **Update announcements, WhatsApp number, Instagram handle, FAQs & policies live**

*(Changes appear immediately on your storefront on refresh — zero code edits ever again!)*
