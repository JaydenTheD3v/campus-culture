
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "../styles/home.css";
import { products } from "../data/products";
import CampaignHero from "../components/ui/CampaignHero";

const collections = [
  { name: "Vintage", image: "/assets/products/vintage.jpg" },
  { name: "Streetwear", image: "/assets/products/streetwear.jpg" },
  { name: "Campus Classics", image: "/assets/products/classics.jpg" },
  { name: "Accessories", image: "/assets/products/accessories.jpg" },
];

const latestDrops = products.filter((p) => p.featured);

export default function Home() {
  return (
    <main className="store-home">

      {/* Campaign Carousel */}
      <CampaignHero />

      {/* Featured Collections */}
      <section className="store-section container">
        <div className="store-section-heading">
          <div>
            <p className="section-kicker">FIND YOUR STYLE</p>
            <h2>Featured Collections</h2>
          </div>

          <Link to="/shop?view=collections">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              to={`/shop?collection=${encodeURIComponent(collection.name)}`}
              className="collection-card"
            >
              <div className="collection-image">
                <img
                  src={`${import.meta.env.BASE_URL}${collection.image.replace(/^\//, "")}`}
                  alt={collection.name}
                  loading="lazy"
                />

                <span className="collection-overlay">
                  EXPLORE <ArrowUpRight size={16} />
                </span>
              </div>

              <h3>{collection.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Drops */}
      <section className="store-section container">
        <div className="store-section-heading">
          <div>
            <p className="section-kicker">FRESH ON CAMPUS</p>
            <h2>Latest Drops</h2>
          </div>

          <Link to="/shop?view=new-drops">
            Shop All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="drop-grid">
          {latestDrops.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="drop-card"
            >
              <div className="drop-image">
                <img
                  src={`${import.meta.env.BASE_URL}${product.images[0].replace(/^\//, "")}`}
                  alt={product.name}
                  loading="lazy"
                />

                <span className="drop-tag">NEW</span>
              </div>

              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Statement */}
      <section className="culture-banner">
        <div className="container">
          <p>APPAREL. COMMUNITY. CREATIVITY.</p>
          <h2>MORE THAN MERCH.</h2>
          <span>WHERE SCHOOL SPIRIT MEETS CULTURE.</span>
        </div>
      </section>

    </main>
  );
}
