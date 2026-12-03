import { useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import { products, getProductById } from "../data/products";
import { useCart } from "../context/UseCart";
import "../styles/store-pages.css";
const money = (n) => `$${n.toFixed(2)}`;
const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, "");
const readOrders = () => {
  try {
    return JSON.parse(localStorage.getItem("cc-demo-orders") || "[]");
  } catch {
    return [];
  }
};
function Heading({ kicker = "CAMPUS CULTURE", title, children }) {
  return (
    <header className="cc-heading">
      <p className="section-kicker">{kicker}</p>
      <h1>{title}</h1>
      {children}
    </header>
  );
}
function Card({ p }) {
  return (
    <Link className="drop-card" to={`/products/${p.id}`}>
      <div className="drop-image">
        <img src={asset(p.images[0])} alt={p.name} />
      </div>
      <h3>{p.name}</h3>
      <p>{money(p.price)}</p>
    </Link>
  );
}

export function Shop() {
  const [params, setParams] = useSearchParams();
  const view = params.get("view");
  const collection = params.get("collection") || "All";

  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");

  const collections = [
    { name: "Vintage", image: "/assets/products/vintage.jpg" },
    { name: "Streetwear", image: "/assets/products/streetwear.jpg" },
    { name: "Campus Classics", image: "/assets/products/classics.jpg" },
    { name: "Accessories", image: "/assets/products/accessories.jpg" },
  ];

  const isNewDrops = view === "new-drops";

  const list = products
    .filter(
      (p) =>
        (!isNewDrops || p.featured) &&
        (collection === "All" || p.collection === collection) &&
        `${p.name} ${p.category}`
          .toLowerCase()
          .includes(q.toLowerCase())
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
        ? b.price - a.price
        : 0
    );

  function selectCollection(name) {
    const next = new URLSearchParams();

    if (isNewDrops) next.set("view", "new-drops");
    if (name !== "All") next.set("collection", name);

    setParams(next);
  }

  // Collections View
  if (view === "collections") {
    return (
      <main className="container cc-page">
        <Heading
          kicker="FIND YOUR IDENTITY"
          title="THE COLLECTIONS."
        >
          Four collections. Endless ways to express yourself.
        </Heading>

        <div className="collection-grid">
          {collections.map((c) => (
            <Link
              key={c.name}
              to={`/shop?collection=${encodeURIComponent(c.name)}`}
              className="collection-card"
            >
              <div className="collection-image">
                <img
                  src={asset(c.image)}
                  alt={c.name}
                  loading="lazy"
                />
                <span className="collection-overlay">
                  EXPLORE COLLECTION ↗
                </span>
              </div>

              <h3>{c.name}</h3>
            </Link>
          ))}
        </div>
      </main>
    );
  }

  // Shop and New Drops Views
  return (
    <main className="container cc-page">
      <Heading
        kicker={isNewDrops ? "FRESH ON CAMPUS" : "FIND YOUR STYLE"}
        title={
          isNewDrops
            ? "LATEST DROPS."
            : collection !== "All"
            ? collection
            : "SHOP ALL."
        }
      >
        {isNewDrops
          ? "New season. New energy. Same culture."
          : "Campus classics. Reimagined."}
      </Heading>

      <div className="cc-toolbar">
        <div className="cc-options">
          {["All", ...collections.map((c) => c.name)].map((c) => (
            <button
              key={c}
              aria-pressed={collection === c}
              onClick={() => selectCollection(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          aria-label="Search products"
          placeholder="Search products"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <p className="cc-product-count">
        {list.length} products
      </p>

      <div className="drop-grid">
        {list.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>

      {!list.length && <p>No matching products.</p>}
    </main>
  );
}

export function Product() {
  const { id } = useParams();
  const p = getProductById(id);
  return p ? (
    <ProductForm key={id} p={p} />
  ) : (
    <main className="container cc-page">
      <Heading title="PRODUCT NOT FOUND" />
      <Link to="/shop">Back to shop</Link>
    </main>
  );
}
function ProductForm({ p }) {
  const [size, setSize] = useState(p.sizes[0]);
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const nav = useNavigate();
  return (
    <main className="container cc-page">
      <Link to="/shop">← Back to shop</Link>
      <div className="cc-split cc-product">
        <img
          className="cc-product-photo"
          src={asset(p.images[0])}
          alt={p.name}
        />
        <div>
          <Heading kicker={p.collection} title={p.name} />
          <h2>{money(p.price)}</h2>
          <p>{p.description}</p>
          <p>SIZE</p>
          <div className="cc-options">
            {p.sizes.map((s) => (
              <button
                key={s}
                aria-pressed={s === size}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <p>COLOR</p>
          <div className="cc-options">
            {p.colors.map((c) => (
              <button
                key={c}
                aria-pressed={c === color}
                onClick={() => setColor(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label>
            Quantity{" "}
            <input
              type="number"
              min="1"
              max="99"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </label>
          <button
            className="cc-button"
            disabled={!Number.isInteger(qty) || qty < 1 || qty > 99}
            onClick={() => {
              addToCart(p, qty, { size, color });
              nav("/cart");
            }}
          >
            ADD TO BAG →
          </button>
          <p className="cc-muted">Academic prototype • No real purchases</p>
        </div>
      </div>
      <h2>YOU MAY ALSO LIKE</h2>
      <div className="drop-grid">
        {products
          .filter((x) => x.id !== p.id)
          .map((x) => (
            <Card key={x.id} p={x} />
          ))}
      </div>
    </main>
  );
}
function Summary({ subtotal, children }) {
  const shipping = subtotal ? 8 : 0;
  return (
    <aside className="cc-panel">
      <h2>ORDER SUMMARY</h2>
      <p className="cc-line">
        Subtotal <span>{money(subtotal)}</span>
      </p>
      <p className="cc-line">
        Demo shipping <span>{money(shipping)}</span>
      </p>
      <p className="cc-line">
        Tax (not simulated) <span>$0.00</span>
      </p>
      <hr />
      <strong className="cc-line">
        Total <span>{money(subtotal + shipping)}</span>
      </strong>
      {children}
    </aside>
  );
}
export function Cart() {
  const { cartItems, subtotal, updateQuantity, removeFromCart } = useCart();
  return (
    <main className="container cc-page">
      <Heading title="YOUR BAG" />
      <div className="cc-split">
        <section>
          {cartItems.length ? (
            cartItems.map((i) => (
              <article className="cc-cart-row" key={i.key}>
                <img src={asset(i.image)} alt={i.name} />
                <div>
                  <h3>{i.name}</h3>
                  <p>
                    {i.size} / {i.color}
                  </p>
                  <div className="cc-options">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(i.key, i.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{i.quantity}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(i.key, i.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="cc-textbutton"
                    onClick={() => removeFromCart(i.key)}
                  >
                    Remove
                  </button>
                </div>
                <strong>{money(i.price * i.quantity)}</strong>
              </article>
            ))
          ) : (
            <p>
              Your bag is empty.{" "}
              <Link to="/shop">Explore the collection →</Link>
            </p>
          )}
        </section>
        <Summary subtotal={subtotal}>
          {!!cartItems.length && (
            <Link className="cc-button" to="/checkout">
              CHECKOUT →
            </Link>
          )}
          <Link className="cc-secondary" to="/shop">
            CONTINUE SHOPPING
          </Link>
        </Summary>
      </div>
    </main>
  );
}
export function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  function place() {
    const record = {
      id: "CC-" + Date.now().toString(36).toUpperCase(),
      date: new Date().toLocaleDateString(),
      items: cartItems.map(({ name, size, color, quantity, price }) => ({
        name,
        size,
        color,
        quantity,
        price,
      })),
      total: subtotal + 8,
    };
    try {
      localStorage.setItem(
        "cc-demo-orders",
        JSON.stringify([record, ...readOrders()]),
      );
    } catch {
      setError("Unable to save demo order. Please try again.");
      return;
    }
    setOrder(record);
    clearCart();
    setStep(3);
  }
  return (
    <main className="container cc-page">
      <Heading
        kicker="SECURE DEMO CHECKOUT"
        title={step === 3 ? "ORDER CONFIRMED" : "CHECKOUT"}
      />
      <div className="cc-steps">
        {["Shipping", "Payment", "Review", "Confirmation"].map((s, i) => (
          <span key={s} className={step === i ? "current" : ""}>
            {i + 1}. {s}
          </span>
        ))}
      </div>
      {step === 3 ? (
        <div className="cc-panel">
          <h2>THANK YOU.</h2>
          <p>
            Demo order {order.id} placed successfully. No payment was processed.
          </p>
          <Link className="cc-button" to="/account">
            VIEW DEMO ORDERS
          </Link>
          <Link className="cc-secondary" to="/shop">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : !cartItems.length ? (
        <p>
          Your bag is empty. <Link to="/shop">Shop now</Link>
        </p>
      ) : (
        <div className="cc-split">
          <section className="cc-panel">
            {step === 0 ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(1);
                }}
              >
                <h2>SHIPPING INFORMATION</h2>
                <p className="cc-muted">Use fictional information only.</p>
                {Object.entries({
                  name: "Full name",
                  email: "Email",
                  address: "Street address",
                  city: "City",
                  state: "State",
                  zip: "ZIP code",
                }).map(([k, label]) => (
                  <label key={k}>
                    {label}
                    <input
                      required
                      type={k === "email" ? "email" : "text"}
                      value={shipping[k]}
                      onChange={(e) =>
                        setShipping({ ...shipping, [k]: e.target.value })
                      }
                    />
                  </label>
                ))}
                <button
                  type="button"
                  className="cc-secondary"
                  onClick={() =>
                    setShipping({
                      name: "Demo Student",
                      email: "student@example.com",
                      address: "123 Example Street",
                      city: "Denton",
                      state: "TX",
                      zip: "76201",
                    })
                  }
                >
                  FILL DEMO DETAILS
                </button>
                <button className="cc-button">CONTINUE TO PAYMENT</button>
              </form>
            ) : step === 1 ? (
              <>
                <h2>SIMULATED PAYMENT</h2>
                <p>Demo card •••• 4242</p>
                <p>No real card details are required or collected.</p>
                <button className="cc-button" onClick={() => setStep(2)}>
                  CONTINUE TO REVIEW
                </button>
              </>
            ) : (
              <>
                <h2>REVIEW YOUR ORDER</h2>
                <p>
                  {shipping.name} · {shipping.city}, {shipping.state}
                </p>
                {cartItems.map((i) => (
                  <p className="cc-line" key={i.key}>
                    {i.name} × {i.quantity}
                    <span>{money(i.price * i.quantity)}</span>
                  </p>
                ))}
                <p>Payment: simulated card</p>
                {error && <p role="alert">{error}</p>}
                <button className="cc-button" onClick={place}>
                  PLACE DEMO ORDER
                </button>
              </>
            )}
            {step > 0 && (
              <button
                className="cc-secondary"
                onClick={() => setStep(step - 1)}
              >
                ← BACK
              </button>
            )}
          </section>
          <Summary subtotal={subtotal} />
        </div>
      )}
    </main>
  );
}
export function Account() {
  const orders = readOrders();
  return (
    <main className="container cc-page">
      <Heading title="MY ACCOUNT">
        Demo customer profile • No authentication
      </Heading>
      <div className="cc-panel">
        <h2>ORDER HISTORY</h2>
        {orders.length ? (
          orders.map((o) => (
            <p className="cc-line" key={o.id}>
              {o.id} · {o.date}
              <strong>{money(o.total)}</strong>
            </p>
          ))
        ) : (
          <p>No demo orders yet.</p>
        )}
        <Link className="cc-secondary" to="/shop">
          SHOP THE COLLECTION
        </Link>
      </div>
      <p>
        <Link to="/admin">Admin demo →</Link> ·{" "}
        <Link to="/designs">Student design concept →</Link>
      </p>
    </main>
  );
}
export function Admin() {
  const orders = readOrders();
  return (
    <main className="container cc-page">
      <Heading title="ADMIN DASHBOARD">
        Read-only demonstration • No access control
      </Heading>
      <div className="cc-metrics">
        <div>
          PRODUCTS<strong>{products.length}</strong>
        </div>
        <div>
          DEMO ORDERS<strong>{orders.length}</strong>
        </div>
        <div>
          DEMO SALES
          <strong>{money(orders.reduce((s, o) => s + o.total, 0))}</strong>
        </div>
      </div>
      <h2>PRODUCT INVENTORY</h2>
      {products.map((p) => (
        <p className="cc-line" key={p.id}>
          {p.name}
          <span>{money(p.price)}</span>
        </p>
      ))}
      <h2>RECENT ORDERS</h2>
      {orders.map((o) => (
        <p className="cc-line" key={o.id}>
          {o.id}
          <span>{money(o.total)}</span>
        </p>
      ))}
    </main>
  );
}
export function Designs() {
  const [sent, setSent] = useState(false);
  return (
    <main className="container cc-page">
      <Heading kicker="RELEASE 2 CONCEPT" title="CREATE THE CULTURE">
        Student design submission preview
      </Heading>
      <form
        className="cc-panel"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label>
          Design title
          <input required />
        </label>
        <label>
          Concept description
          <textarea required rows="5" />
        </label>
        <button className="cc-button">PREVIEW SUBMISSION</button>
        {sent && (
          <p role="status">
            Demo submission received. No data was uploaded or saved.
          </p>
        )}
      </form>
    </main>
  );
}
