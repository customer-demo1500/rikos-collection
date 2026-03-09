"use client";

import { useMemo, useState } from "react";

type Category = "shoes" | "skirts" | "clothing";

type Product = {
  id: number;
  name: string;
  price: string;
  category: Category;
  image: string;
  video: string;
  isNew: boolean;
  stock: string;
  tag: string;
  description: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Korean Girl Outfit",
    price: "32,000 MMK",
    category: "clothing",
    image: "/outfit-1.png",
    video: "/video1.mp4",
    isNew: true,
    stock: "In Stock",
    tag: "Best Seller",
    description: "Soft premium Korean style outfit for cute daily fashion.",
  },
  {
    id: 2,
    name: "Cute Daily Outfit",
    price: "30,000 MMK",
    category: "clothing",
    image: "/outfit-2.jpg",
    video: "",
    isNew: true,
    stock: "In Stock",
    tag: "New",
    description: "Simple and stylish daily look with soft pink fashion tone.",
  },
  {
    id: 3,
    name: "Brown Pleated Skirt",
    price: "28,000 MMK",
    category: "skirts",
    image: "/skirt.jpg",
    video: "",
    isNew: false,
    stock: "Low Stock",
    tag: "Trending",
    description: "Elegant pleated skirt style for modern Korean outfit matching.",
  },
  {
    id: 4,
    name: "Pink Sneakers",
    price: "35,000 MMK",
    category: "shoes",
    image: "/shoes.jpg",
    video: "/video2.mp4",
    isNew: true,
    stock: "In Stock",
    tag: "Popular",
    description: "Cute sneakers for sweet and stylish daily wear.",
  },
];

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>("clothing");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");
  const [tag, setTag] = useState("");
  const [stock, setStock] = useState("In Stock");
  const [description, setDescription] = useState("");
  const [isNew, setIsNew] = useState(false);

  const totalProducts = useMemo(() => products.length, [products]);
  const totalNewArrivals = useMemo(
    () => products.filter((item) => item.isNew).length,
    [products]
  );
  const totalVideos = useMemo(
    () => products.filter((item) => item.video.trim() !== "").length,
    [products]
  );
  const totalShoes = useMemo(
    () => products.filter((item) => item.category === "shoes").length,
    [products]
  );
  const totalSkirts = useMemo(
    () => products.filter((item) => item.category === "skirts").length,
    [products]
  );
  const totalClothing = useMemo(
    () => products.filter((item) => item.category === "clothing").length,
    [products]
  );

  function resetForm() {
    setName("");
    setPrice("");
    setCategory("clothing");
    setImage("");
    setVideo("");
    setTag("");
    setStock("In Stock");
    setDescription("");
    setIsNew(false);
  }

  function handleAddProduct() {
    if (!name.trim() || !price.trim() || !image.trim()) {
      alert("Please fill Product Name, Price and Image.");
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      price: price.trim(),
      category,
      image: image.trim(),
      video: video.trim(),
      isNew,
      stock: stock.trim(),
      tag: tag.trim(),
      description: description.trim(),
    };

    setProducts((prev) => [newProduct, ...prev]);
    resetForm();
  }

  function handleDelete(id: number) {
    const ok = window.confirm("Are you sure you want to delete this product?");
    if (!ok) return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <main className="adminPage">
      <div className="adminShell">
        <aside className="adminSidebar">
          <div className="adminBrand">
            <img src="/logo.png" alt="Riko Logo" className="adminLogo" />
            <div>
              <h2>Riko&apos;s Collection</h2>
              <p>Fashion Store Admin</p>
            </div>
          </div>

          <nav className="adminMenu">
            <a href="/admin" className="adminMenuItem active">
              Dashboard
            </a>
            <a href="#overview" className="adminMenuItem">
              Overview
            </a>
            <a href="#add-product" className="adminMenuItem">
              Add Product
            </a>
            <a href="#product-list" className="adminMenuItem">
              Product List
            </a>
            <a href="/" className="adminMenuItem">
              View Website
            </a>
          </nav>

          <div className="adminSidebarCard">
            <span className="adminMiniBadge">Quick Note</span>
            <p>
              This is a simple admin dashboard. You can manage product preview,
              price, image path and video path from here.
            </p>
          </div>
        </aside>

        <section className="adminContent">
          <header className="adminTopbar">
            <div>
              <span className="adminBadge">STORE CONTROL</span>
              <h1>Admin Dashboard</h1>
              <p className="adminTopText">
                Manage products, update prices, add image paths and video paths
                for your fashion collection.
              </p>
            </div>

            <div className="adminTopbarActions">
              <a href="/" className="adminViewSiteBtn">
                Open Shop
              </a>
              <a href="#add-product" className="adminGhostBtn">
                Add New Item
              </a>
            </div>
          </header>

          <section className="adminOverview" id="overview">
            <div className="adminStats">
              <div className="statCard">
                <span>Total Products</span>
                <h3>{totalProducts}</h3>
              </div>

              <div className="statCard">
                <span>New Arrivals</span>
                <h3>{totalNewArrivals}</h3>
              </div>

              <div className="statCard">
                <span>Products with Video</span>
                <h3>{totalVideos}</h3>
              </div>

              <div className="statCard">
                <span>Shoes</span>
                <h3>{totalShoes}</h3>
              </div>

              <div className="statCard">
                <span>Skirts</span>
                <h3>{totalSkirts}</h3>
              </div>

              <div className="statCard">
                <span>Clothing</span>
                <h3>{totalClothing}</h3>
              </div>
            </div>

            <div className="adminQuickGrid">
              <div className="adminQuickCard">
                <h3>Update Main Shop</h3>
                <p>
                  Add new products and make your homepage look fresh with new arrivals.
                </p>
              </div>

              <div className="adminQuickCard">
                <h3>Video Preview Area</h3>
                <p>
                  Add video path for products you want to highlight in your collection.
                </p>
              </div>

              <div className="adminQuickCard">
                <h3>Category Management</h3>
                <p>
                  Separate your items into shoes, skirts and clothing for cleaner display.
                </p>
              </div>
            </div>
          </section>

          <section className="adminCard" id="add-product">
            <div className="adminSectionHead">
              <h2>Add New Product</h2>
              <p>Fill the form below to add a new fashion item to the admin preview list.</p>
            </div>

            <div className="adminFormGrid">
              <div className="field">
                <label>Product Name</label>
                <input
                  type="text"
                  placeholder="Cute Pink Outfit"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Price</label>
                <input
                  type="text"
                  placeholder="35,000 MMK"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                >
                  <option value="clothing">Clothing</option>
                  <option value="skirts">Skirts</option>
                  <option value="shoes">Shoes</option>
                </select>
              </div>

              <div className="field">
                <label>Stock Status</label>
                <select
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>

              <div className="field">
                <label>Image Path / URL</label>
                <input
                  type="text"
                  placeholder="/outfit-1.png or https://..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Video Path / URL</label>
                <input
                  type="text"
                  placeholder="/video1.mp4 or https://..."
                  value={video}
                  onChange={(e) => setVideo(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Tag Label</label>
                <input
                  type="text"
                  placeholder="Best Seller / Trending / Popular"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
              </div>

              <div className="field checkboxField">
                <label className="checkRow">
                  <input
                    type="checkbox"
                    checked={isNew}
                    onChange={(e) => setIsNew(e.target.checked)}
                  />
                  <span>Mark as New Arrival</span>
                </label>
              </div>

              <div className="field fieldFull">
                <label>Description</label>
                <textarea
                  placeholder="Short product description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>
            </div>

            <div className="adminActionRow">
              <button onClick={handleAddProduct} className="adminPrimaryBtn">
                Add Product
              </button>
              <button onClick={resetForm} className="adminSecondaryBtn" type="button">
                Reset Form
              </button>
            </div>
          </section>

          <section className="adminCard" id="product-list">
            <div className="adminSectionHead">
              <h2>Product List Preview</h2>
              <p>All products currently added in this admin dashboard preview.</p>
            </div>

            <div className="adminProductGrid">
              {products.map((product) => (
                <div className="adminProductCard" key={product.id}>
                  <div className="adminProductImageWrap">
                    {product.isNew && <span className="miniTag">NEW</span>}
                    {product.tag && <span className="miniTag rightTag">{product.tag}</span>}
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="adminProductBody">
                    <h3>{product.name}</h3>
                    <p className="adminCategory">{product.category}</p>
                    <p className="adminPrice">{product.price}</p>
                    <p className={`stockBadge stock-${product.stock.replace(/\s+/g, "-").toLowerCase()}`}>
                      {product.stock}
                    </p>

                    {product.description && (
                      <p className="adminDescription">{product.description}</p>
                    )}

                    {product.video ? (
                      <div className="videoStatus">Video linked</div>
                    ) : (
                      <div className="videoStatus muted">No video</div>
                    )}

                    <div className="adminCardActions">
                      <button className="smallActionBtn">Edit Later</button>
                      <button
                        className="deleteBtn"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}