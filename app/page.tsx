const products = [
  { name: "Korean Girl Outfit", price: "32,000 MMK", image: "/outfit-1.png" },
  { name: "Cute Daily Outfit", price: "30,000 MMK", image: "/outfit-2.jpg" },
  { name: "Brown Pleated Skirt", price: "28,000 MMK", image: "/skirt.jpg" },
  { name: "Pink Sneakers", price: "35,000 MMK", image: "/shoes.jpg" },
  { name: "Mini Skirt Style", price: "27,000 MMK", image: "/skirt.jpg" },
  { name: "Soft Pink Shoes", price: "36,000 MMK", image: "/shoes.jpg" },
];

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <div className="logoWrap">
          <img src="/logo.png" alt="Riko's Collection Logo" className="logoImg" />
        </div>

        <nav className="nav">
          <a href="#" className="active">Home</a>
          <a href="#products">Shop</a>
          <a href="#products">New Arrivals</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="headerRight">
          <div className="searchBox">
            <span>🔍</span>
            <input type="text" placeholder="Search products..." />
          </div>
          <div className="iconBtn">👤</div>
          <div className="iconBtn">🛍️</div>
          <div className="iconBtn">☰</div>
        </div>
      </header>

      <section className="hero">
        <div className="heroLeft">
          <p className="eyebrow">TRENDY • CUTE • KOREAN STYLE</p>

          <h1>
            <span className="pinkText">Riko&apos;s</span>
            <br />
            Collection
          </h1>

          <p className="heroDesc">Fashion For Cute &amp; Confident Girls</p>

          <div className="heroButtons">
            <button className="primaryBtn">Shop Now</button>
            <button className="secondaryBtn">New Arrivals</button>
          </div>

          <div className="heroFeatures">
            <div className="featureCard">Fast Delivery Across Myanmar</div>
            <div className="featureCard">Original Korean Style</div>
            <div className="featureCard">Best Quality</div>
          </div>
        </div>

        <div className="heroRight">
          <div className="heroImageBox">
            <img src="/model.png" alt="Model" className="heroModel" />
          </div>
        </div>
      </section>

      <section className="featured" id="products">
        <div className="sectionHeader">
          <h2>Featured Products</h2>
        </div>

        <div className="productGrid">
          {products.map((product, index) => (
            <div className="productCard" key={index}>
              <div className="productImageWrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <button className="buyBtn">Buy Now</button>
            </div>
          ))}
        </div>
      </section>

      <section className="contactSection" id="contact">
        <div className="contactCard">
          <div className="contactLeft">
            <img src="/qr.png" alt="Telegram QR" className="qrImg" />
          </div>

          <div className="contactCenter">
            <span className="contactBadge">LET&apos;S CONNECT</span>
            <h2>Riko&apos;s Collection</h2>
            <p className="contactLine">Telegram: @zinyatioo</p>
            <p className="contactLine">Phone: 09-780 772 971</p>
            <p className="contactLine">Address: Mawlamyine, Mon State, Myanmar</p>
            <a
              href="https://t.me/zinyatioo"
              target="_blank"
              rel="noreferrer"
              className="telegramLink"
            >
              Open Telegram Link
            </a>
          </div>

          <div className="contactRight">
            <img src="/logo.png" alt="Riko Bunny" className="bunnyPreview" />
          </div>
        </div>
      </section>
    </main>
  );
}