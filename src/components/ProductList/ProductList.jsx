import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./productList.module.css";

const API_URL = "https://fakestoreapi.com/products";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get(API_URL)
      .then((res) => {
        if (!mounted) return;
        setProducts(res.data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        if (!mounted) return;
        setError("Failed to load products. Try again.");
      })
      .finally(() => mounted && setLoading(false));

    return () => { mounted = false; };
  }, []);

  if (loading) return <div className={styles.center}>Loading products...</div>;
  if (error) return <div className={styles.centerError}>{error}</div>;

  return (
    <div className={styles.grid}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
};

export default ProductList;
