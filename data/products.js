// ============================================================
//  EDIT YOUR AFFILIATE PRODUCTS HERE
//  link: paste your AliExpress / Amazon affiliate link
//  price / oldPrice: in USD   sold: number sold (for ranking)
// ============================================================
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const categories = [
  { id: 'all', label: 'All Deals', icon: '✦' },
  { id: 'electronics', label: 'Electronics', icon: '🎧' },
  { id: 'accessories', label: 'Accessories', icon: '⌚' },
  { id: 'fashion', label: 'Fashion', icon: '👟' },
  { id: 'home', label: 'Home & Living', icon: '🏠' },
  { id: 'gaming', label: 'Gaming', icon: '🎮' },
  { id: 'digital', label: 'Digital Products', icon: '💾' },
];

export const products = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones Pro', cat: 'electronics', store: 'AliExpress', price: 24.99, oldPrice: 59.99, rating: 4.8, sold: 12400, badge: 'Top Selling', img: img('1505740420928-5e560c06d30e'), desc: 'Bluetooth 5.3, 60-hour battery, deep bass and crystal-clear calls.', link: '#' },
  { id: 2, name: 'Smart Watch Series 9 — AMOLED, Calls & Fitness', cat: 'accessories', store: 'AliExpress', price: 19.89, oldPrice: 49.99, rating: 4.7, sold: 9800, badge: 'Hot Deal', img: img('1546868871-7041f2a55e12'), desc: 'Heart-rate, SpO2, sleep tracking, 120+ sport modes, IP68 waterproof.', link: '#' },
  { id: 3, name: 'True Wireless Earbuds with Charging Case', cat: 'electronics', store: 'Amazon', price: 16.99, oldPrice: 39.99, rating: 4.6, sold: 15200, badge: 'Top Selling', img: img('1590658268037-6bf12165a8df'), desc: 'ENC clear calls, 36-hour playtime, touch controls, fast pairing.', link: '#' },
  { id: 4, name: 'Minimalist Leather Strap Watch', cat: 'accessories', store: 'Amazon', price: 29.95, oldPrice: 79.95, rating: 4.9, sold: 4300, badge: 'Premium', img: img('1523275335684-37898b6baf30'), desc: 'Sapphire-coated glass, genuine leather strap, timeless design.', link: '#' },
  { id: 5, name: 'AirFlex Running Sneakers — Lightweight Mesh', cat: 'fashion', store: 'AliExpress', price: 21.49, oldPrice: 54.99, rating: 4.7, sold: 8600, badge: 'Trending', img: img('1542291026-7eec264c27ff'), desc: 'Breathable knit, soft foam sole, all-day comfort for daily runs.', link: '#' },
  { id: 6, name: 'Polarized UV400 Sunglasses', cat: 'fashion', store: 'AliExpress', price: 7.99, oldPrice: 24.99, rating: 4.5, sold: 6100, badge: '-68%', img: img('1572635196237-14b3f281503f'), desc: 'Polarized lenses, ultra-light frame, hard case included.', link: '#' },
  { id: 7, name: 'RGB Mechanical Gaming Keyboard', cat: 'gaming', store: 'Amazon', price: 34.99, oldPrice: 69.99, rating: 4.8, sold: 7200, badge: 'Gamer Pick', img: img('1587829741301-dc798b83add3'), desc: 'Hot-swappable switches, per-key RGB, aluminium frame.', link: '#' },
  { id: 8, name: 'Pro Wireless Game Controller', cat: 'gaming', store: 'AliExpress', price: 22.99, oldPrice: 45.99, rating: 4.7, sold: 5400, badge: 'Hot Deal', img: img('1606813907291-d86efa9b94db'), desc: 'Hall-effect sticks (no drift), 40-hour battery, PC & mobile.', link: '#' },
  { id: 9, name: '4K Mirrorless Camera Creator Kit', cat: 'electronics', store: 'Amazon', price: 449.0, oldPrice: 649.0, rating: 4.9, sold: 1900, badge: 'Creator Pick', img: img('1526170375885-4d8ecf77b99f'), desc: '24MP, 4K60 video, flip screen — perfect for YouTube & Reels.', link: '#' },
  { id: 10, name: 'Anti-Theft Travel Backpack with USB Port', cat: 'accessories', store: 'AliExpress', price: 18.79, oldPrice: 42.99, rating: 4.6, sold: 7900, badge: 'Trending', img: img('1553062407-98eeb64c6a62'), desc: '15.6" laptop pocket, water-repellent, hidden zips, USB charging.', link: '#' },
  { id: 11, name: 'Vitamin C Glow Serum — Skincare Essential', cat: 'home', store: 'Amazon', price: 12.99, oldPrice: 27.99, rating: 4.6, sold: 11200, badge: 'Top Selling', img: img('1620916566398-39f1143ab7be'), desc: 'Brightening vitamin C + hyaluronic acid, all skin types.', link: '#' },
  { id: 12, name: 'UltraBook Laptop 14" — 16GB RAM, 512GB SSD', cat: 'electronics', store: 'Amazon', price: 549.0, oldPrice: 799.0, rating: 4.8, sold: 2600, badge: 'Big Save', img: img('1496181133206-80ce9b88a853'), desc: '2.8K display, backlit keyboard, all-day battery, 1.3kg light.', link: '#' },
  { id: 13, name: 'AI Tools Mega Bundle — Lifetime Access', cat: 'digital', store: 'Digital', price: 39.0, oldPrice: 199.0, rating: 4.9, sold: 8800, badge: 'Digital', img: img('1677442136019-21780ecad995'), desc: 'AI writer, image generator, video tools & prompts library.', link: '#' },
  { id: 14, name: 'Complete Web Development Course 2026', cat: 'digital', store: 'Digital', price: 14.99, oldPrice: 129.99, rating: 4.8, sold: 13400, badge: 'Digital', img: img('1555066931-4365d14bab8c'), desc: 'HTML to Next.js, 60+ hours, projects + certificate included.', link: '#' },
  { id: 15, name: 'Premium Cloud Hosting — 1 Year Plan', cat: 'digital', store: 'Digital', price: 35.88, oldPrice: 143.88, rating: 4.7, sold: 4700, badge: 'Digital', img: img('1558494949-ef010cbdcc31'), desc: 'Free domain, SSL, 100GB NVMe storage, 24/7 support.', link: '#' },
  { id: 16, name: 'E-Book Library — 10,000+ Bestsellers Pack', cat: 'digital', store: 'Digital', price: 9.99, oldPrice: 79.99, rating: 4.6, sold: 6900, badge: 'Digital', img: img('1481627834876-b7833e8f5570'), desc: 'Business, self-growth, marketing & tech e-books, instant delivery.', link: '#' },
];
