
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import StoreLayout from "./components/layout/StoreLayout";
import PagePlaceholder from "./components/ui/PagePlaceHolder";

import { Shop, Product, Cart, Checkout, Account, Admin, Designs } from "./pages/StorePages";

export default function App() {
  return (
    <Routes>
      {/* Immersive entry screen */}
      <Route path="/" element={<Landing />} />

      {/* Main storefront */}
      <Route element={<StoreLayout />}>
        <Route path="/home" element={<Home />} />

        <Route path="/shop" element={<Shop />} />
        <Route path="/products/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/designs" element={<Designs />} />
        <Route
          path="*"
          element={
            <PagePlaceholder
              title="404 — PAGE NOT FOUND"
              description="This page doesn't exist."
            />
          }
        />
      </Route>
    </Routes>
  );
}
