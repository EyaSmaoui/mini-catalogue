import React, { useState, useEffect } from 'react';
import AddProduct from './components/AddProduct';
import ProductList from './components/ProductList';

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Produit A', price: 10 },
      { id: 2, name: 'Produit B', price: 20 },
      { id: 3, name: 'Produit C', price: 30 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ background: '#282c34', color: 'white', padding: '10px' }}>
        <h1>Mon Mini-Catalogue</h1>
      </header>

      <AddProduct products={products} setProducts={setProducts} />
      <ProductList products={products} setProducts={setProducts} />

      <footer style={{ background: '#282c34', color: 'white', padding: '10px', marginTop: '20px' }}>
        ©2025 Mon mini-catalogue
      </footer>
    </div>
  );
}

export default App;
