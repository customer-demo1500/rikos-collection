const telegramUsername = "zinyatioo";
const telegramLink = `https://t.me/${telegramUsername}`;

const products = [
  {
    name: "Korean Girl Outfit",
    price: "32,000 MMK",
    image: "/outfit-1.png",
    category: "clothing",
    isNew: true,
  },
  {
    name: "Cute Daily Outfit",
    price: "30,000 MMK",
    image: "/outfit-2.jpg",
    category: "clothing",
    isNew: true,
  },
  {
    name: "Brown Pleated Skirt",
    price: "28,000 MMK",
    image: "/skirt.jpg",
    category: "skirts",
    isNew: false,
  },
  {
    name: "Pink Sneakers",
    price: "35,000 MMK",
    image: "/shoes.jpg",
    category: "shoes",
    isNew: true,
  },
  {
    name: "Mini Skirt Style",
    price: "27,000 MMK",
    image: "/skirt.jpg",
    category: "skirts",
    isNew: false,
  },
  {
    name: "Soft Pink Shoes",
    price: "36,000 MMK",
    image: "/shoes.jpg",
    category: "shoes",
    isNew: false,
  },
];

const newArrivals = products.filter((item) => item.isNew);
const shoes = products.filter((item) => item.category === "shoes");
const skirts = products.filter((item) => item.category === "skirts");
const clothing = products.filter((item) => item.category === "clothing");

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <div className="logoWrap">
          <a href="#home">
            <img src="/logo.png" alt="Riko's Collection Logo" className="logoImg" />
          </a>
        </div>

        <nav className="nav">
          <a href="#home" className="active">
            Home
          </a>
          <a href="#new-arrivals">New</a>
          <a href="#shoes">Shoes</a>
          <a href="#skirts">Skirts</a>
          <a href="#clothing">Clothing</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="headerRight">
          <div className="searchBox">
            <span>🔍</span>
            <input type="text" placeholder="Search collection..." />
          </div>

          <a
            href={telegramLink}
            target="_blank"
            rel="noreferrer"
            className="iconBtn"
            title="Telegram"
          >
            ✈
          </a>

          <a href="/admin" className="iconBtn adminBtn" title="Admin Dashboard">
            ⚙
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="heroLeft">
          <p className="eyebrow">PREMIUM • CUTE • KOREAN STYLE</p>

          <h1>
            <span className="pinkText">Riko&apos;s</span>
            <br />
            Collection
          </h1>

          <p className="heroDesc">
            Elegant Korean fashion for girls who love soft, stylish and confident looks.
          </p>

          <div className="heroButtons">
            <a href="#shop" className="primaryBtn">
              Shop Collection
            </a>
            <a href="#new-arrivals" className="secondaryBtn">
              New Arrivals
            </a>
          </div>

          <div className="heroFeatures">
            <div className="featureCard">Fast Delivery Across Myanmar</div>
            <div className="featureCard">Cute Korean Fashion Picks</div>
            <div className="featureCard">Direct Order via Telegram</div>
          </div>
        </div>

        <div className="heroRight">
          <div className="heroImageBox">
            <img src="/model.png" alt="Riko Fashion Model" className="heroModel" />
          </div>
        </div>
      </section>

      <section className="categorySection">
        <div className="sectionHeader">
          <h2>Shop By Category</h2>
          <p className="sectionSubText">
            Explore our featured selections curated for a cute and polished Korean-style wardrobe.
          </p>
        </div>

        <div className="categoryGrid">
          <a href="#shoes" className="categoryCard">
            <span className="categoryEmoji">👟</span>
            <h3>Shoes</h3>
            <p>Soft pink sneakers and trendy everyday footwear styles.</p>
          </a>

          <a href="#skirts" className="categoryCard">
            <span className="categoryEmoji">🩷</span>
            <h3>Skirts</h3>
            <p>Pleated skirts and mini skirt looks for daily fashion outfits.</p>
          </a>

          <a href="#clothing" className="categoryCard">
            <span className="categoryEmoji">👗</span>
            <h3>Clothing</h3>
            <p>Korean outfit collections designed for sweet and stylish looks.</p>
          </a>
        </div>
      </section>

      <section className="featured" id="new-arrivals">
        <div className="sectionHeader">
          <h2>New Arrivals</h2>
          <p className="sectionSubText">
            Fresh styles just added to the collection.
          </p>
        </div>

        <div className="productGrid">
          {newArrivals.map((product, index) => (
            <div className="productCard" key={`new-${index}`}>
              <div className="productImageWrap">
                <span className="tagBadge">NEW</span>
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="productType">{product.category}</p>
              <p className="price">{product.price}</p>
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="buyBtn"
              >
                Buy Now
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="featured" id="shop">
        <div className="sectionHeader">
          <h2>Featured Collection</h2>
          <p className="sectionSubText">
            Discover the most loved styles from Riko&apos;s Collection.
          </p>
        </div>

        <div className="productGrid">
          {products.map((product, index) => (
            <div className="productCard" key={`all-${index}`}>
              <div className="productImageWrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="productType">{product.category}</p>
              <p className="price">{product.price}</p>
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="buyBtn"
              >
                Buy via Telegram
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="featured" id="shoes">
        <div className="sectionHeader">
          <h2>Shoes</h2>
          <p className="sectionSubText">
            Stylish shoes designed to complete your soft fashion look.
          </p>
        </div>

        <div className="productGrid">
          {shoes.map((product, index) => (
            <div className="productCard" key={`shoes-${index}`}>
              <div className="productImageWrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="productType">shoes</p>
              <p className="price">{product.price}</p>
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="buyBtn"
              >
                Buy via Telegram
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="featured" id="skirts">
        <div className="sectionHeader">
          <h2>Skirts</h2>
          <p className="sectionSubText">
            Elegant skirt styles for trendy daily wear.
          </p>
        </div>

        <div className="productGrid">
          {skirts.map((product, index) => (
            <div className="productCard" key={`skirts-${index}`}>
              <div className="productImageWrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="productType">skirts</p>
              <p className="price">{product.price}</p>
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="buyBtn"
              >
                Buy via Telegram
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="featured" id="clothing">
        <div className="sectionHeader">
          <h2>Clothing</h2>
          <p className="sectionSubText">
            Signature outfit styles from our Korean-inspired collection.
          </p>
        </div>

        <div className="productGrid">
          {clothing.map((product, index) => (
            <div className="productCard" key={`clothing-${index}`}>
              <div className="productImageWrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p className="productType">clothing</p>
              <p className="price">{product.price}</p>
              <a
                href={telegramLink}
                target="_blank"
                rel="noreferrer"
                className="buyBtn"
              >
                Buy via Telegram
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="videoSection">
        <div className="sectionHeader">
          <h2>Style Videos</h2>
          <p className="sectionSubText">
            Short fashion previews for featured products and new arrivals.
          </p>
        </div>

        <div className="videoGrid">
          <div className="videoCard">
            <video controls className="shopVideo">
              <source src="/video1.mp4" type="video/mp4" />
            </video>
            <p>Fashion Preview Video 1</p>
          </div>

          <div className="videoCard">
            <video controls className="shopVideo">
              <source src="/video2.mp4" type="video/mp4" />
            </video>
            <p>Fashion Preview Video 2</p>
          </div>
        </div>
      </section>

      <section className="adminPreviewSection">
        <div className="adminPreviewCard">
          <div>
            <span className="contactBadge">STORE CONTROL</span>
            <h2>Simple Admin Dashboard</h2>
            <p className="adminText">
              Manage product names, prices, images and video links from a separate
              admin page for easier store updates.
            </p>
          </div>

          <a href="/admin" className="primaryBtn">
            Open Admin Dashboard
          </a>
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
            <p className="contactLine">
              Telegram:{" "}
              <a href={telegramLink} target="_blank" rel="noreferrer">
                @{telegramUsername}
              </a>
            </p>
            <p className="contactLine">Phone: 09-780 772 971</p>
            <p className="contactLine">Address: Mawlamyine, Mon State, Myanmar</p>
            <a
              href={telegramLink}
              target="_blank"
              rel="noreferrer"
              className="telegramLink"
            >
              Order on Telegram
            </a>
          </div>

          <div className="contactRight">
            <img src="/logo.png" alt="Riko Logo Preview" className="bunnyPreview" />
          </div>
        </div>
      </section>
    </main>
  );
}