# Backend integration (pending credentials)

GitHub Pages is static-only. The live site works without a backend:
enquiries/reviews go via WhatsApp; ASH AI is a labelled guided assistant.

To activate admin + stored reviews/enquiries + live ASH AI, provide:
1. Supabase (preferred) or Firebase project: project URL + anon/public key
   (browser-safe, with Row Level Security enabled). Service-role key stays
   server-side only — never commit it.
2. Admin user email to invite (authenticated admin, never public).
3. Storage bucket `site-images` (public read, admin write).
4. AI provider API key, stored as an edge-function secret only.

Then: run schema.sql, deploy ash-ai-edge-function.ts with the secret,
set window.ASH_BACKEND = {url, anonKey} in a new assets/config.js,
and update the privacy policy before collecting stored enquiries.
