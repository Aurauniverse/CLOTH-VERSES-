/* ===== Store settings — yahin se sab kuch change karo ===== */
const STORE = {
  brand: "AURA Wear",
  tagline: "Everyday clothing, cut to last.",
  email: "hello@yourstore.com",
  whatsapp: "",            // e.g. "919876543210" (country code ke saath, + ke bina)
  instagram: "https://instagram.com/auraindiananime",
  freeShippingAbove: 999,  // ₹
  shippingFee: 79,         // ₹
  supabaseUrl: "",         // https://xxxx.supabase.co  (khali = orders WhatsApp par jayenge)
  supabaseKey: "",         // publishable / anon key
  razorpayKey: ""          // rzp_live_xxx  (khali = sirf COD)
};

/* ===== Products — image: "images/tee1.jpg" daalo to real photo dikhegi, warna illustration ===== */
const C = (n, h) => ({ name: n, hex: h });
const PRODUCTS = [
  { id: "oversized-heavy-tee", name: "Oversized Heavyweight Tee", cat: "T-Shirts", type: "tee", price: 799, mrp: 1199, tag: "Bestseller",
    colors: [C("Jet Black","#1b1c1f"), C("Off White","#e9e6dd"), C("Indigo","#2d3a73")], sizes: ["S","M","L","XL","XXL"],
    desc: "240 GSM combed cotton with a boxy, dropped-shoulder fit. Thick enough to hold its shape wash after wash.",
    details: ["240 GSM 100% combed cotton","Oversized, dropped shoulder","Pre-shrunk and bio-washed","Machine wash cold, wash inside out"] },
  { id: "essential-crew-tee", name: "Essential Crew Neck Tee", cat: "T-Shirts", type: "tee", price: 499, mrp: 799,
    colors: [C("White","#f4f4f2"), C("Charcoal","#3a3d42"), C("Olive","#5c6144")], sizes: ["S","M","L","XL"],
    desc: "A clean regular-fit tee in soft 180 GSM jersey. The one you reach for every morning.",
    details: ["180 GSM 100% cotton jersey","Regular fit","Ribbed crew neck","Machine wash cold"] },
  { id: "boxy-pocket-tee", name: "Boxy Pocket Tee", cat: "T-Shirts", type: "tee", price: 649, mrp: 999, tag: "New",
    colors: [C("Sand","#cfc4ad"), C("Rust","#9a4a32"), C("Navy","#1f2b4a")], sizes: ["S","M","L","XL"],
    desc: "Cropped boxy cut with a chest pocket. Pairs with cargos, denim, anything.",
    details: ["200 GSM cotton","Boxy, slightly cropped","Chest patch pocket","Machine wash cold"] },
  { id: "pullover-hoodie", name: "Fleece Pullover Hoodie", cat: "Hoodies", type: "hoodie", price: 1499, mrp: 2199, tag: "Bestseller",
    colors: [C("Black","#18191c"), C("Heather Grey","#9a9da3"), C("Forest","#2f4a3c")], sizes: ["S","M","L","XL","XXL"],
    desc: "Brushed-fleece inside, structured outside. Double-layer hood and a roomy kangaroo pocket.",
    details: ["320 GSM cotton-poly fleece","Double-layer hood","Kangaroo pocket","Ribbed cuffs and hem"] },
  { id: "zip-hoodie", name: "Everyday Zip Hoodie", cat: "Hoodies", type: "hoodie", price: 1699, mrp: 2499,
    colors: [C("Stone","#b9b5aa"), C("Midnight","#1d2540")], sizes: ["S","M","L","XL"],
    desc: "Full-zip layer with metal zipper and side pockets. Light enough for Delhi winters, easy to carry in summer AC.",
    details: ["300 GSM cotton fleece","Metal YKK-style zipper","Side seam pockets","Machine wash cold"] },
  { id: "linen-blend-shirt", name: "Linen Blend Shirt", cat: "Shirts", type: "shirt", price: 1299, mrp: 1899, tag: "New",
    colors: [C("Ivory","#ece7da"), C("Sage","#8d9a82"), C("Sky","#9db4c8")], sizes: ["S","M","L","XL"],
    desc: "Breathable cotton-linen weave with a relaxed collar. Wear it open over a tee or buttoned up.",
    details: ["55% linen, 45% cotton","Relaxed fit, camp collar","Corozo-style buttons","Gentle wash, iron on medium"] },
  { id: "oxford-shirt", name: "Classic Oxford Shirt", cat: "Shirts", type: "shirt", price: 1199, mrp: 1799,
    colors: [C("Blue","#a9c1dd"), C("White","#f3f3f0"), C("Black","#1c1d20")], sizes: ["S","M","L","XL","XXL"],
    desc: "Textured oxford cotton, button-down collar, true-to-size. Works at office and at dinner.",
    details: ["100% oxford cotton","Regular fit","Button-down collar","Machine wash warm"] },
  { id: "utility-cargo", name: "Utility Cargo Pants", cat: "Bottoms", type: "pants", price: 1599, mrp: 2299, tag: "Bestseller",
    colors: [C("Olive","#566045"), C("Black","#1a1b1d"), C("Khaki","#b3a07c")], sizes: ["28","30","32","34","36"],
    desc: "Relaxed-straight cargos in cotton twill with six pockets and an adjustable hem.",
    details: ["Cotton twill, 260 GSM","Relaxed straight fit","Six pockets","Drawcord hem"] },
  { id: "relaxed-jogger", name: "Relaxed Fit Joggers", cat: "Bottoms", type: "pants", price: 999, mrp: 1499,
    colors: [C("Grey Melange","#8e9095"), C("Black","#17181a")], sizes: ["S","M","L","XL"],
    desc: "Soft terry joggers with a drawstring waist and zip pockets. Built for travel and weekends.",
    details: ["280 GSM cotton terry","Elastic drawstring waist","Zip side pockets","Ribbed ankle cuffs"] },
  { id: "straight-chinos", name: "Straight Fit Chinos", cat: "Bottoms", type: "pants", price: 1399, mrp: 1999,
    colors: [C("Beige","#c6b79b"), C("Navy","#202a45"), C("Charcoal","#3b3e43")], sizes: ["28","30","32","34","36"],
    desc: "Stretch cotton chinos with a clean straight leg. Smart enough for work, easy enough for everything else.",
    details: ["98% cotton, 2% elastane","Straight fit","Mid rise","Machine wash cold"] }
];
