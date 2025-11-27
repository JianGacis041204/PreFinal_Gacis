import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function AddProductPage(){
  const { addProduct } = useProductContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', imgURL:'', category:'', description:'', price:'', quantity:1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!form.title || !form.imgURL || !form.category || !form.description || !form.price){
      alert('Please fill all fields');
      return;
    }
    const newProduct = {
      ...form,
      id: String(Date.now()),
      price: Number(form.price),
      quantity: Number(form.quantity)
    };
    addProduct(newProduct);
    alert('Product Added Successfully!');
    navigate('/');
  };

  return (
    <div className="frosted-form-container">
      <h2 className="form-title">➕ Add New Product</h2>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <table className="form-table">
          <tbody>
            <tr>
              <td>Title:</td>
              <td>
                <input 
                  value={form.title}
                  onChange={e=>setForm({...form, title:e.target.value})}
                />
              </td>
            </tr>

            <tr>
              <td>Image URL:</td>
              <td>
                <input 
                  value={form.imgURL}
                  onChange={e=>setForm({...form, imgURL:e.target.value})}
                />
              </td>
            </tr>

            <tr>
              <td>Category:</td>
              <td>
                <input 
                  value={form.category}
                  onChange={e=>setForm({...form, category:e.target.value})}
                />
              </td>
            </tr>

            <tr>
              <td>Description:</td>
              <td>
                <textarea
                  value={form.description}
                  onChange={e=>setForm({...form, description:e.target.value})}
                />
              </td>
            </tr>

            <tr>
              <td>Price (₱):</td>
              <td>
                <input 
                  type="number"
                  value={form.price}
                  onChange={e=>setForm({...form, price:e.target.value})}
                />
              </td>
            </tr>

            <tr>
              <td>Quantity:</td>
              <td>
                <input 
                  type="number"
                  value={form.quantity}
                  onChange={e=>setForm({...form, quantity:e.target.value})}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button type="submit" className="glow-btn">Add Product</button>
      </form>
    </div>
  );
}
