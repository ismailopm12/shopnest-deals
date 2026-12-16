'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { products, categories } from '../data/products';
import { getSession } from '../lib/auth';

const money = (n) => '$' + n.toFixed(2);
const off = (p) => Math.round((1 - p.price / p.oldPrice) * 100);
const soldFmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : n);
const HERO_WORDS = ['Electronics', 'Accessories', 'Digital Tools', 'Gaming Gear', 'Fashion Finds'];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Stars({ rating }) {
  return (
    <span className="stars" aria-label={`Rated ${rating} of 5`}>
      {'★'.repeat(Math.round(rating))}
      <span className="stars-dim">{'★'.repeat(5 - Math.round(rating))}</span>
      <b>{rating.toFixed(1)}</b>
    </span>
  );
}

function ProductCard({ p, wished, onWish, onQuick, rank }) {
  return (
    <article className="card reveal">
      <button className="card-img" onClick={() => onQuick(p)} aria-label={`Quick view ${p.name}`}>
        <Image src={p.img} alt={p.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" />
        <span className="badge">{p.badge}</span>
        <span className="off">-{off(p)}%</span>
        {rank ? <span className="rank">#{rank}</span> : null}
      </button>
      <button className={`wish ${wished ? 'on' : ''}`} onClick={() => onWish(p)} aria-label="Save to wishlist">
        {wished ? '♥' : '♡'}
      </button>
      <div className="card-body">
        <div className="store-row">
          <span className={`store store-${p.store.toLowerCase()}`}>{p.store}</span>
          <span className="sold">{soldFmt(p.sold)} sold</span>
        </div>
        <h3 onClick={() => onQuick(p)}>{p.name}</h3>
        <Stars rating={p.rating} />
        <div className="price-row">
          <span className="price">{money(p.price)}</span>
          <span className="old">{money(p.oldPrice)}</span>
        </div>
        <a className="deal-btn" href={p.link} target="_blank" rel="nofollow sponsored noopener">
          View Deal <span>→</span>
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [wishlist, setWishlist] = useState(() => new Set());
  const [quick, setQuick] = useState(null);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState('');
  const [word, setWord] = useState(0);
  const [countdown, setCountdown] = useState('--:--:--');
  const [email, setEmail] = useState('');
  const [dark, setDark] = useState(true);
  const [user, setUser] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    const s = getSession();
    if (s) setUser(s.user);
    const ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) localStorage.setItem('shopnest-ref', ref);
  }, []);

  useReveal();

  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % HERO_WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now); end.setHours(23, 59, 59, 999);
      let s = Math.max(0, Math.floor((end - now) / 1000));
      const h = String(Math.floor(s / 3600)).padStart(2, '0');
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      setCountdown(`${h}:${m}:${sec}`);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  };

  const toggleWish = (p) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(p.id)) { next.delete(p.id); showToast('Removed from wishlist'); }
      else { next.add(p.id); showToast('♥ Saved to your wishlist'); }
      return next;
    });
  };

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) => (cat === 'all' || p.cat === cat) &&
        (p.name + p.store + p.cat).toLowerCase().includes(query.toLowerCase())
    );
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'discount') list = [...list].sort((a, b) => off(b) - off(a));
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === 'popular') list = [...list].sort((a, b) => b.sold - a.sold);
    return list;
  }, [cat, query, sort]);

  const topSelling = useMemo(() => [...products].sort((a, b) => b.sold - a.sold).slice(0, 8), []);
  const digital = useMemo(() => products.filter((p) => p.cat === 'digital'), []);
  const goCat = (id) => {
    setCat(id); setMenu(false);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site">
      {/* ---------- HEADER ---------- */}
      <div className="topbar">
        <div className="marquee">
          <span>🔥 Flash deals refresh daily</span><span>•</span>
          <span>Up to 88% OFF today</span><span>•</span>
          <span>AliExpress • Amazon • Digital stores</span><span>•</span>
          <span>Hand-picked, top-rated only</span><span>•</span>
          <span>🔥 Flash deals refresh daily</span><span>•</span>
          <span>Up to 88% OFF today</span><span>•</span>
          <span>AliExpress • Amazon • Digital stores</span><span>•</span>
          <span>Hand-picked, top-rated only</span><span>•</span>
        </div>
      </div>

      <header className="header">
        <a className="logo" href="#top">
          <span className="logo-mark">S</span>
          <span>Shop<em>Nest</em><small>DEALS</small></span>
        </a>
        <nav className="nav">
          <a href="#top-selling">Top Selling</a>
          <a href="#categories">Categories</a>
          <a href="#products">All Deals</a>
          <a href="#digital">Digital</a>
          <a href="#refer">Refer & Earn</a>
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☀' : '☾'}</button>
          <button className="icon-btn wish-btn" onClick={() => showToast(wishlist.size ? `♥ ${wishlist.size} item(s) in your wishlist` : 'Tap ♡ on any product to save it')} aria-label="Wishlist">
            ♥{wishlist.size > 0 && <span className="count">{wishlist.size}</span>}
          </button>
          {user ? (
            <a className="btn-primary small" href="/account">
              {(user.user_metadata?.name || user.email).slice(0, 1).toUpperCase()} · Account
            </a>
          ) : (
            <>
              <a className="btn-ghost small auth-link" href="/login">Log In</a>
              <a className="btn-primary small auth-link" href="/register">Register</a>
            </>
          )}
          <button className="icon-btn burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        </div>
      </header>

      {menu && (
        <div className="drawer">
          {categories.map((c) => (
            <button key={c.id} onClick={() => goCat(c.id)}>{c.icon} {c.label}</button>
          ))}
        </div>
      )}

      {/* ---------- HERO ---------- */}
      <section className="hero" id="top">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="grid-bg" />
        <div className="hero-inner">
          <p className="eyebrow reveal in">✦ Curated affiliate deals · Updated daily</p>
          <h1>
            Best deals on<br />
            <span className="rotator" key={word}>{HERO_WORDS[word]}</span><br />
            <span className="grad">without the hunt.</span>
          </h1>
          <p className="hero-sub">
            We track top-selling products across AliExpress, Amazon and trusted digital
            stores — so you only see the deals actually worth your money.
          </p>
          <div className="hero-search">
            <span>⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              placeholder="Search headphones, smart watch, AI tools…"
            />
            <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Search</button>
          </div>
          <div className="hero-cta">
            <a className="btn-primary" href="#top-selling">🔥 Today's Top Selling</a>
            <a className="btn-ghost" href="#digital">💾 Digital Products</a>
          </div>
          <div className="stats">
            <div><b>16+</b><span>Curated deals</span></div>
            <div><b>4.7★</b><span>Average rating</span></div>
            <div><b>88%</b><span>Max discount</span></div>
            <div><b>Daily</b><span>Price refresh</span></div>
          </div>
        </div>
        <div className="hero-cards" aria-hidden="true">
          {topSelling.slice(0, 3).map((p, i) => (
            <div className={`float-card fc-${i}`} key={p.id}>
              <div className="fc-img"><Image src={p.img} alt="" fill sizes="220px" /></div>
              <div><b>{money(p.price)}</b><s>{money(p.oldPrice)}</s><span>-{off(p)}% today</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- HIGHLIGHTS ---------- */}
      <section className="highlights">
        {[
          ['🛡️', 'Buyer Protection', 'Every deal links to the official store checkout'],
          ['⚡', 'Fast & Light', 'Mobile-first pages that load in a blink'],
          ['🏆', 'Top Rated Only', 'Products with 4.5★+ and real sales volume'],
          ['💸', 'Honest Prices', 'Old price vs deal price, always shown'],
        ].map(([icon, title, text]) => (
          <div className="highlight reveal" key={title}>
            <span>{icon}</span><div><b>{title}</b><p>{text}</p></div>
          </div>
        ))}
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <section className="section" id="categories">
        <div className="section-head reveal">
          <p className="eyebrow">Browse</p>
          <h2>Shop by <span className="grad">Category</span></h2>
        </div>
        <div className="cat-grid">
          {categories.filter((c) => c.id !== 'all').map((c) => (
            <button key={c.id} className={`cat-card reveal ${cat === c.id ? 'active' : ''}`} onClick={() => goCat(c.id)}>
              <span className="cat-icon">{c.icon}</span>
              <b>{c.label}</b>
              <small>{products.filter((p) => p.cat === c.id).length} deals</small>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- TOP SELLING ---------- */}
      <section className="section" id="top-selling">
        <div className="section-head row reveal">
          <div>
            <p className="eyebrow">🔥 Trending now</p>
            <h2>Top <span className="grad">Selling</span></h2>
          </div>
          <div className="countdown">
            <small>Deals refresh in</small><b>{countdown}</b>
          </div>
        </div>
        <div className="rail">
          {topSelling.map((p, i) => (
            <ProductCard key={p.id} p={p} rank={i + 1} wished={wishlist.has(p.id)} onWish={toggleWish} onQuick={setQuick} />
          ))}
        </div>
      </section>

      {/* ---------- ALL PRODUCTS ---------- */}
      <section className="section" id="products">
        <div className="section-head reveal">
          <p className="eyebrow">Full catalogue</p>
          <h2>All <span className="grad">Deals</span></h2>
        </div>
        <div className="toolbar">
          <div className="pills">
            {categories.map((c) => (
              <button key={c.id} className={cat === c.id ? 'active' : ''} onClick={() => setCat(c.id)}>
                {c.icon} {c.label}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="popular">Most popular</option>
            <option value="discount">Biggest discount</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <span>🔍</span>
            <p>No deals match “{query}” yet.</p>
            <button onClick={() => { setQuery(''); setCat('all'); }}>Show all deals</button>
          </div>
        ) : (
          <div className="grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} wished={wishlist.has(p.id)} onWish={toggleWish} onQuick={setQuick} />
            ))}
          </div>
        )}
      </section>

      {/* ---------- DIGITAL BANNER ---------- */}
      <section className="digital-banner reveal" id="digital">
        <div>
          <p className="eyebrow light">💾 Instant delivery</p>
          <h2>Digital products,<br />zero shipping wait.</h2>
          <p>AI tools, courses, hosting and e-book bundles — delivered to your inbox in minutes.</p>
          <button className="btn-primary" onClick={() => goCat('digital')}>Browse {digital.length} digital deals →</button>
        </div>
        <div className="digital-art" aria-hidden="true"><span>AI</span><span>▶</span><span>☁</span><span>📚</span></div>
      </section>

      {/* ---------- DIGITAL SPOTLIGHT ---------- */}
      <section className="section">
        <div className="section-head reveal">
          <p className="eyebrow">💾 Digital spotlight</p>
          <h2>Domains, Hosting, Software <span className="grad">& Tools</span></h2>
        </div>
        <div className="spot-grid">
          {[
            ['🌐', 'Domains', '.COM from $6.99/yr with free WHOIS privacy'],
            ['🖥️', 'Web Hosting', 'NVMe SSD hosting with free SSL & domain'],
            ['🛡️', 'VPN & Security', 'Premium VPN, antivirus & password managers'],
            ['🤖', 'AI & Software Tools', 'AI writers, SEO toolkits, website builders'],
            ['📈', 'Marketing Tools', 'Email marketing, analytics & automation'],
            ['🎓', 'Courses & E-books', 'Learn web dev, marketing & business online'],
          ].map(([icon, title, text]) => (
            <button key={title} className="spot-card reveal" onClick={() => goCat('digital')}>
              <span>{icon}</span><b>{title}</b><p>{text}</p><em>See deals →</em>
            </button>
          ))}
        </div>
        <div className="grid digital-grid">
          {digital.slice(4, 12).map((p) => (
            <ProductCard key={p.id} p={p} wished={wishlist.has(p.id)} onWish={toggleWish} onQuick={setQuick} />
          ))}
        </div>
      </section>

      {/* ---------- REFER & EARN ---------- */}
      <section className="refer reveal" id="refer">
        <p className="eyebrow">🤝 Refer & Earn</p>
        <h2>Share deals. <span className="grad">Earn rewards.</span></h2>
        <p className="refer-sub">Create a free account, get your personal referral link, and share it anywhere — WhatsApp, Facebook, Telegram or your own blog.</p>
        <div className="refer-steps">
          <div><span>1</span><b>Register free</b><p>Sign up in 30 seconds with your email.</p></div>
          <div><span>2</span><b>Share your link</b><p>Copy your referral link from your account page.</p></div>
          <div><span>3</span><b>Earn rewards</b><p>Friends register & shop — you collect rewards.</p></div>
        </div>
        <a className="btn-primary" href={user ? '/account' : '/register'}>
          {user ? '🔗 Get My Referral Link' : '🎉 Create Free Account'}
        </a>
      </section>

      {/* ---------- NEWSLETTER ---------- */}
      <section className="newsletter reveal">
        <h2>Never miss a <span className="grad">price drop</span> 📬</h2>
        <p>One short email when a top-selling deal gets cheaper. No spam, ever.</p>
        <form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) { showToast('🎉 Subscribed! Deals coming to your inbox.'); setEmail(''); } else showToast('Please enter a valid email'); }}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          <button type="submit">Get Deals</button>
        </form>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top"><span className="logo-mark">S</span><span>Shop<em>Nest</em><small>DEALS</small></span></a>
            <p>Hand-picked deals from AliExpress, Amazon and trusted digital stores. Prices checked daily.</p>
          </div>
          <div>
            <h4>Categories</h4>
            {categories.filter((c) => c.id !== 'all').map((c) => (
              <button key={c.id} onClick={() => goCat(c.id)}>{c.label}</button>
            ))}
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#top-selling">Top Selling</a>
            <a href="#products">All Deals</a>
            <a href="#digital">Digital Products</a>
            <a href="#refer">Refer & Earn</a>
            <a href="/login">Log In</a>
            <a href="/register">Register</a>
          </div>
          <div>
            <h4>Good to know</h4>
            <p>Checkout, shipping and returns are handled by the store you buy from (AliExpress / Amazon / digital seller).</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShopNest Deals. All rights reserved.</span>
          <span>Affiliate disclosure: we may earn a commission on qualifying purchases — at no extra cost to you.</span>
        </div>
      </footer>

      {/* ---------- MOBILE BOTTOM NAV ---------- */}
      <nav className="bottom-nav">
        <a href="#top">⌂<span>Home</span></a>
        <a href="#categories">▦<span>Category</span></a>
        <a className="center" href="#top-selling">🔥<span>Top</span></a>
        <a href="#digital">💾<span>Digital</span></a>
        <button onClick={() => showToast(wishlist.size ? `♥ ${wishlist.size} item(s) saved` : 'Wishlist is empty — tap ♡ to save')}>♥<span>Saved</span></button>
      </nav>

      {/* ---------- QUICK VIEW ---------- */}
      {quick && (
        <div className="modal-wrap" onClick={() => setQuick(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setQuick(null)}>✕</button>
            <div className="modal-img">
              <Image src={quick.img} alt={quick.name} fill sizes="(max-width:640px) 100vw, 480px" />
              <span className="off">-{off(quick)}%</span>
            </div>
            <div className="modal-body">
              <span className={`store store-${quick.store.toLowerCase()}`}>{quick.store}</span>
              <h3>{quick.name}</h3>
              <Stars rating={quick.rating} />
              <p>{quick.desc}</p>
              <div className="price-row big">
                <span className="price">{money(quick.price)}</span>
                <span className="old">{money(quick.oldPrice)}</span>
                <span className="save">Save {money(quick.oldPrice - quick.price)}</span>
              </div>
              <p className="sold-note">{soldFmt(quick.sold)} sold · Price checked today · Ships from {quick.store}</p>
              <a className="deal-btn big" href={quick.link} target="_blank" rel="nofollow sponsored noopener">
                Get This Deal on {quick.store} →
              </a>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
