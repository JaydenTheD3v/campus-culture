
import { Link, NavLink, useLocation } from "react-router-dom";
import { Search, UserRound, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/UseCart";

export default function Navbar() {
  const { cartCount } = useCart();
  const { pathname, search } = useLocation();
  const view = new URLSearchParams(search).get("view");
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/home" className="brand" aria-label="Campus Culture home">
          <span className="brand-crown">♛</span>
          <span className="brand-name">CAMPUS CULTURE</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/home" end>
            Home
          </NavLink>

          <Link
            to="/shop"
            className={
              (pathname === "/shop" && !view) ||
              pathname.startsWith("/products/")
                ? "active"
                : ""
            }
          >
            Shop
          </Link>

          <Link
            to="/shop?view=collections"
            className={
              pathname === "/shop" && view === "collections"
                ? "active"
                : ""
            }
          >
            Collections
          </Link>

          <Link
            to="/shop?view=new-drops"
            className={
              pathname === "/shop" && view === "new-drops"
                ? "active"
                : ""
            }
          >
            New Drops
          </Link>
        </div>
        
        <div className="nav-actions">
          <Link to="/shop" aria-label="Search products">
            <Search size={20} />
          </Link>

          <Link to="/account" aria-label="My account">
            <UserRound size={20} />
          </Link>

          <Link to="/cart" aria-label={`Shopping cart, ${cartCount} items`}>
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
