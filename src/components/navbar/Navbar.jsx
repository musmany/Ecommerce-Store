import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <NavLink to="/" className={styles.logo}>MyShop</NavLink>
      </div>

      <ul className={styles.links}>
        <li><NavLink to="/" className={({isActive})=>isActive?styles.active:undefined}>Home</NavLink></li>
        <li><NavLink to="/shop" className={({isActive})=>isActive?styles.active:undefined}>Shop</NavLink></li>
        <li><NavLink to="/about" className={({isActive})=>isActive?styles.active:undefined}>About</NavLink></li>
        <li><NavLink to="/cart" className={({isActive})=>isActive?styles.active:undefined}>Cart</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
