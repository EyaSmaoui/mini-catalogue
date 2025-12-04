import React, { useState } from 'react'; 

const AddProduct = ({ products, setProducts }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (name && price) {
      const newProduct = {
        id: products.length + 1,
        name,
        price: parseFloat(price),
      };
      setProducts([...products, newProduct]);
      setName('');
      setPrice('');
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      margin: '20px 0' 
    }}>
      <div style={{ 
        padding: '20px', 
        border: '1px solid #ccc', 
        borderRadius: '8px', 
        background: '#f9f9f9', 
        width: '100%', 
        maxWidth: '400px', 
        textAlign: 'center' 
      }}>
        <h2>Ajouter un produit</h2>
        <input 
          type="text" 
          placeholder="Nom du produit" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{ width: '80%', marginBottom: '10px', padding: '5px' }}
        />
        <input 
          type="number" 
          placeholder="Prix" 
          value={price} 
          onChange={(e) => setPrice(e.target.value)} 
          style={{ width: '80%', marginBottom: '10px', padding: '5px' }}
        />
        <button onClick={handleAdd}>Ajouter</button>
      </div>
    </div>
  );
};

export default AddProduct;
