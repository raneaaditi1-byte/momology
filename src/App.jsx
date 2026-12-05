
import { useState, useEffect } from "react";
import "./App.css";
import MenuCard from "./components/MenuCard";
import { menu, categories, momoStyles, combos } from "./data/menuData";


const SHOP = {
  name: "Momology",
  whatsapp: "918433777470", 
  phone: "+91 84337 77470",
  address: "Khedgalli, Dadar, Mumbai-25",
  hours: "2:00 PM - 11:00 PM, all days",
  lat: 19.0137916,
  lng: 72.8332687,
};

function App() {
  // ---- state ----
  const [category, setCategory] = useState("Momos");
  const [diet, setDiet] = useState("all");
  const [style, setStyle] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);

  // ---- hooks + DOM ----
  useEffect(() => {
    document.title = `${SHOP.name} | Momos in Dadar`; // DOM: changes page title
    const onScroll = () => setScrolled(window.scrollY > 40); // DOM: scroll event
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "auto";
  }, [cartOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200); 
    return () => clearTimeout(t);
  }, [toast]);

  // ---- add to cart ----
  const addToCart = (item) => {
    setToast({ text: `${item.name} added`, id: Date.now() });
    const found = cart.find((c) => c.id === item.id);
    if (found) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { id: item.id, name: item.name, price: item.price, qty: 1 }]);
    }
  };

  const changeQty = (id, change) => {
    setCart(
      cart
        .map((c) => (c.id === id ? { ...c, qty: c.qty + change } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const count = cart.reduce((sum, c) => sum + c.qty, 0);

  const sendOrder = () => {
    const lines = cart.map((c) => `${c.qty} x ${c.name} (₹${c.price * c.qty})`).join("\n");
    const msg = encodeURIComponent(`Hi ${SHOP.name}! I'd like to order:\n${lines}\nTotal: ₹${total}`);
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${msg}`, "_blank");
  };

  // ---- filtering ----
  const shown = menu
    .filter(
      (g) =>
        g.category === category &&
        (category !== "Momos" || style === "All" || g.style === style)
    )
    .map((g) => ({ ...g, options: g.options.filter((o) => diet === "all" || o.diet === diet) }))
    .filter((g) => g.options.length > 0);
  const bestSellers = menu.filter((m) => m.best);

  return (
    <>
      {/* NAVBAR */}
      <header className={scrolled ? "nav scrolled" : "nav"}>
        <a href="#top" className="brand">
          <img src="images/logo.jpg" alt="Momology logo" />
          <span>{SHOP.name}</span>
        </a>
        <nav className={menuOpen ? "links show" : "links"}>
          <a href="#best" onClick={() => setMenuOpen(false)}>Best sellers</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#combos" onClick={() => setMenuOpen(false)}>Combos</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Find us</a>
        </nav>
        <div className="nav-right">
          <button className="btn yellow" onClick={() => setCartOpen(true)}>
            Basket {count > 0 && <span className="badge">{count}</span>}
          </button>
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="hero">
        <div className="hero-text">
          <p className="place">Khedgalli, Dadar</p>
          <h1>Gravy. Kurkure. Corndog.</h1>
          <p className="sub">
            Steamed, fried, crunchy and saucy momos, plus platters that are easy on the pocket.
          </p>
          <div className="hero-btns">
            <a href="#menu" className="btn red">See the menu</a>
            <a href="#combos" className="btn ghost">Platters and combos</a>
          </div>
        </div>
        <img className="hero-img" src="images/hero.jpeg" alt="Momos at Momology" />
      </section>

      {/* BESTSELLERS */}
      <section id="best" className="section">
        <h2>What everyone orders</h2>
        <div className="grid">
          {bestSellers.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="section tint">
        <h2>The menu</h2>

        <div className="tabs">
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? "tab active" : "tab"}
              onClick={() => { setCategory(c); setStyle("All"); }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="filters">
          <div className="seg">
            <button className={diet === "all" ? "on" : ""} onClick={() => setDiet("all")}>All</button>
            <button className={diet === "veg" ? "on" : ""} onClick={() => setDiet("veg")}>Veg</button>
            <button className={diet === "nonveg" ? "on" : ""} onClick={() => setDiet("nonveg")}>Non-veg</button>
          </div>

          {category === "Momos" && (
            <div className="chips">
              {momoStyles.map((s) => (
                <button key={s} className={style === s ? "chip on" : "chip"} onClick={() => setStyle(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="muted">Nothing here with these filters. Try "All".</p>
        ) : (
          <div className="grid">
            {shown.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={addToCart} />
            ))}
          </div>
        )}
      </section>

      {/* COMBOS */}
      <section id="combos" className="section">
        <h2>Platters and combos</h2>
        <div className="grid">
          {combos.map((c) => (
            <article key={c.id} className="card">
              {c.best && <span className="tag">Must Try</span>}
              <img className="card-img" src={c.image} alt={c.name} loading="lazy" />
              <div className="card-body">
                <h3><span className={`dot ${c.diet}`}></span> {c.name}</h3>
                <ul className="muted">
                  {c.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <div className="card-row">
                  <strong>₹{c.price}</strong>
                  <button className="btn small" onClick={() => addToCart(c)}>Add</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section tint">
        <h2>Find us</h2>
        <div className="contact">
          <div className="info">
            <p><strong>Address</strong><br />{SHOP.address}</p>
            <p><strong>Open</strong><br />{SHOP.hours}</p>
            <p><strong>Call</strong><br /><a href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>{SHOP.phone}</a></p>
            <a className="btn red" target="_blank" rel="noreferrer"
               href={`https://www.google.com/maps/search/?api=1&query=${SHOP.lat},${SHOP.lng}`}>
              Get directions
            </a>
          </div>
          <iframe
            title="Momology location"
            loading="lazy"
            src={`https://www.google.com/maps?q=${SHOP.lat},${SHOP.lng}&z=17&output=embed`}
          ></iframe>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <strong>{SHOP.name}</strong>
        <span>{SHOP.address}</span>
        <small>© {new Date().getFullYear()} {SHOP.name}</small>
      </footer>

      {/* TOAST */}
      {toast && (
        <div className="toast" key={toast.id}>
          <span>{toast.text}</span>
          <button onClick={() => { setCartOpen(true); setToast(null); }}>View basket</button>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}></div>}
      <aside className={cartOpen ? "cart open" : "cart"}>
        <div className="cart-head">
          <h3>Your basket</h3>
          <button className="x" onClick={() => setCartOpen(false)}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p className="muted">Basket is empty. Add something from the menu.</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((c) => (
                <li key={c.id}>
                  <span>{c.name}</span>
                  <span className="qty">
                    <button onClick={() => changeQty(c.id, -1)}>−</button>
                    {c.qty}
                    <button onClick={() => changeQty(c.id, 1)}>+</button>
                  </span>
                  <strong>₹{c.price * c.qty}</strong>
                </li>
              ))}
            </ul>
            <div className="total"><span>Total</span><strong>₹{total}</strong></div>
            <button className="btn red full" onClick={sendOrder}>Send order on WhatsApp</button>
            <button className="linkbtn" onClick={() => setCart([])}>Clear basket</button>
          </>
        )}
      </aside>
    </>
  );
}

export default App;