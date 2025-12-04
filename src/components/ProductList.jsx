import React, { useState } from 'react';

const ProductList = ({ products, setProducts }) => {
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const startEdit = (product) => {
    setEditId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
  };

  const saveEdit = (id) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, name: editName, price: parseFloat(editPrice) } : p
    ));
    setEditId(null);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center' }}>Liste des Produits</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {products.map(p => (
            <li key={p.id} style={{ 
              background: '#f9f9f9', 
              padding: '10px', 
              marginBottom: '10px', 
              borderRadius: '8px', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              {editId === p.id ? (
                <>
                  <input 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    style={{ marginRight: '5px', padding: '5px' }}
                  />
                  <input 
                    type="number" 
                    value={editPrice} 
                    onChange={(e) => setEditPrice(e.target.value)} 
                    style={{ marginRight: '5px', padding: '5px' }}
                  />
                  <button onClick={() => saveEdit(p.id)}>Enregistrer</button>
                  <button onClick={() => setEditId(null)}>Annuler</button>
                </>
              ) : (
                <>
                  <div className="product-name-price" style={{ fontWeight: 'bold' }}>
                    {p.name} - ${p.price}
                  </div>
                  <div>
                    <button onClick={() => startEdit(p)}>Modifier</button>
                    <button onClick={() => deleteProduct(p.id)}>Supprimer</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductList;
