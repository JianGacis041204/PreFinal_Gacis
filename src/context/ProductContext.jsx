import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext(null);

export const useProductContext = () => useContext(ProductContext);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([
    {
      id: '1',
      title: 'KEYBOARD',
      imgURL: 'https://i.pinimg.com/736x/d1/76/da/d176daf3d5bc7e25387b51100666ad0e.jpg',
      description: 'Sleek, durable, and responsive. Enjoy precise keystrokes, a soft backlight, and a modern design that fits any desk. Perfect for work or gaming.',
      category: 'Computer Parts',
      rating: 5.5,
      price: 700,
      quantity: 1
    },
    {
      id: '2',
      title: 'SMART TV',
      imgURL: 'https://i.pinimg.com/736x/14/d0/c5/14d0c58b5114969d1552b3fdffacc05e.jpg',
      description: 'Transform your living room into a cinematic experience! This Smart TV brings stunning 4K resolution, vibrant colors, and seamless streaming to your fingertips.',
      category: 'Appliances',
      price: 32000,
      quantity: 2
    },
    {
      id: '3',
      title: 'LAPTOP',
      imgURL: 'https://i.pinimg.com/1200x/fe/f7/b3/fef7b3cbaeb59afc974ab04dd20741e6.jpg',
      description: 'This laptop delivers the perfect balance of speed, style, and performance. Whether youre multitasking, streaming, editing, or gaming, its lightning-fast processor and crystal-clear display ensure every task feels smooth and effortless. With incredible battery life and a sleek, lightweight design, its built for people who need power on the go.',
      category: 'Supplies',
      price: 25000,
      quantity: 1
    }
  ]);

  const addProduct = (product) => {
    setProducts(prev => [...prev, product]);
  };

  const updateQuantity = (id, qty) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, quantity: qty } : p));
  };

  const totalValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);

  return (
    <ProductContext.Provider value={{ products, addProduct, updateQuantity, totalValue }}>
      {children}
    </ProductContext.Provider>
  );
}
