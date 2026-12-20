# AURA Wear — Clothing store

Static website (HTML/CSS/JS). Cloudflare Pages / Workers par pehle jaise hi deploy hoti hai (`wrangler.toml` included).

## Kya change karna hai
1. `config.js` — brand name, email, WhatsApp number, shipping rules, aur saare products.
2. Product photos: `images/` folder banao, product mein `image: "images/tee1.jpg"` add karo. Photo na ho to illustration dikhta hai.
3. Orders: Supabase mein `supabase.sql` run karo, phir `supabaseUrl` aur `supabaseKey` config.js mein daalo.
4. Online payment: `razorpayKey` daalo. Khali rakhoge to sirf COD chalega.

## Zaroori note
Razorpay abhi browser se chalta hai. Real paise lene se pehle server-side order creation + signature verification add karo (Cloudflare Worker se).
