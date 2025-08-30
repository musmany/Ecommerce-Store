import React from "react";
import ProductList from "../ProductList/ProductList";

const Shop = () => {
  return (
    <section>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
        <h2 style={{ margin: 0 }}>Shop</h2>
        <p style={{ color: "var(--muted)" }}>Browse products</p>
      </header>

      <ProductList />
    </section>
  );
};

export default Shop;
