import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import ProductCard from './ProductCard';

export default function ProductFilter(){
  const { products } = useProductContext();
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))];

  return (
    <div className="product-section">

      {/* NEW TITLE CONTAINER */}
      <div className="selection-title-box">
        <h2 className="filter-title">COMPUTER PARTS SELECTION</h2>
      </div>

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
        <div>
          <label style={{fontWeight:700, marginRight:8}}>Filter:</label>
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            {categories.map((c,i)=> <option key={i} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{fontWeight:700}}>Showing: {category}</div>
      </div>

      <div className="product-container" style={{marginTop:12}}>
        {products
          .filter(p => category==='All' ? true : p.category===category)
          .map(p => (
            <ProductCard key={p.id} {...p} />
          ))
        }
      </div>
    </div>
  );
}
