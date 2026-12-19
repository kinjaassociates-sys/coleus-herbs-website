# ============================================================
# COLEUS HERBS — Supabase + Razorpay Setup Guide
# ============================================================

## REQUIRED External Accounts
You must create accounts at these services before the site can go live:

1. Supabase (https://supabase.com)
   - Create a new project.
   - Run the SQL in supabase/migrations/001_initial_schema.sql
   - Run the SQL in supabase/migrations/002_rls_policies.sql
   - Enable RLS on all tables.
   - Copy your project URL + anon key + service_role key.

2. Razorpay (https://razorpay.com)
   - Create an account.
   - Use Razorpay Dashboard → Settings → API Keys to generate Test mode keys.
   - Create a webhook pointing to https://your-site.vercel.app/api/razorpay/webhook
   - Events: payment.captured, payment.failed.
   - Copy the webhook secret.

## Environment Variables
After account setup, create .env.local with real values:

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your-razorpay-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret
ADMIN_PASSWORD=change-me-in-production

## First Admin User
After Supabase is set up:
1. Visit /auth/callback?type=signup with the confirmation email link.
2. Manually set role = 'admin' for the first user in Supabase Table Editor.
3. The admin dashboard is at /admin.

## COD and Shipping Settings
After deployment:
1. Log into /admin as admin.
2. Go to Settings tab.
3. Configure:
   - cod_enabled: true/false
   - cod_min_amount: 0
   - cod_max_amount: 5000
   - cod_charge: 0 or 49
   - free_shipping_threshold: 999
   - shipping_charge: 0 or 49

## Razorpay Test Cards
Use these Razorpay test card numbers:
- Success: 4111 1111 1111 1111
- Failure: 4000 0000 0000 0002
- CVV: any 3 digits
- Expiry: any future date

## Deployment
Push the feature/supabase-backend branch, create a PR, then merge to main.
Vercel will auto-deploy. Add all environment variables in Vercel Dashboard.
Do NOT enable live payments without approval.
