import React from "react";
import { Link } from "react-router-dom";
import styles from "./productCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.mediaWrap}>
        <img src={product.image} alt={product.title} className={styles.thumb} />
      </Link>

      <div className={styles.body}>
        <Link to={`/product/${product.id}`} className={styles.title}>{product.title}</Link>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <div className={styles.actions}>
          <Link to={`/product/${product.id}`} className={styles.view}>View</Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
