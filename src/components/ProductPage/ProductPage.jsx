import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import styles from "./productPage.module.css";

const API_BASE = "https://fakestoreapi.com/products";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get(`${API_BASE}/${id}`)
      .then((res) => {
        if (!mounted) return;
        setProduct(res.data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        if (!mounted) return;
        setError("Product not found or network error.");
        setProduct(null);
      })
      .finally(() => mounted && setLoading(false));

    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className={styles.center}>Loading product...</div>;
  if (error) return <div className={styles.centerError}>{error}</div>;

  return (
    <div className={styles.wrap}>
      <div className={styles.left}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </div>

      <div className={styles.right}>
        <h1 className={styles.title}>{product.title}</h1>
        <p className={styles.category}>{product.category}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.meta}>
          <span className={styles.badge}>Rating: {product.rating?.rate ?? "—"}</span>
          <span className={styles.badge}>Count: {product.rating?.count ?? "—"}</span>
        </div>

        <div className={styles.buttons}>
          <button className={styles.add}>Add to cart</button>
          <Link to="/shop" className={styles.back}>Back to Shop</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
