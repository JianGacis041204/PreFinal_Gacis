import React from 'react';
import { Link } from 'react-router-dom';

export default function BusinessHeader(){
  return (
    <header className="business-header">

      {/* Title Container */}
      <div className="title-solid">
        <h1>JP COMPUTER PARTS AND SUPPLIES</h1>
      </div>

      {/* Solid Navbar Container */}
      <nav className="nav-solid">
        <Link className="nav-link-solid" to="/">HOME</Link>
        <Link className="nav-link-solid" to="/add">ADD PRODUCT</Link>
        <Link className="nav-link-solid" to="/cart">CART SUMMARY</Link>
      </nav>
    </header>
  );
}
