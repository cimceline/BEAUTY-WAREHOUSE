import React, { useState } from 'react';

function ProductsTab() {
  // 1. Start with an empty list of products
  const [products, setProducts] = useState([]);

  // 2. Form states for the inputs
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  // 3. Logic to Add a Product
  const addProduct = (e) => {
    e.preventDefault();
    
    const newProduct = {
      id: "P-" + Date.now(),
      name: name,
      quantity: Number(qty),
      unitPrice: Number(price),
      total: Number(qty) * Number(price) // Basic math for the total
    };

    setProducts([...products, newProduct]);
    
    // Reset the boxes
    setName("");
    setQty("");
    setPrice("");
  };

  // 4. Logic to Delete
  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold mb-4">Inventory Manager</h2>

      {/* FORM SECTION */}
      <form onSubmit={addProduct} className="grid grid-cols-4 gap-2 mb-10">
        <input 
          className="border p-2 rounded" 
          placeholder="Product Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          className="border p-2 rounded" 
          type="number" 
          placeholder="Qty" 
          value={qty} 
          onChange={(e) => setQty(e.target.value)} 
        />
        <input 
          className="border p-2 rounded" 
          type="number" 
          placeholder="Price" 
          value={price} 
          onChange={(e) => setPrice(e.target.value)} 
        />
        <button type="submit" className="bg-blue-600 text-white rounded">Add</button>
      </form>

      {/* TABLE SECTION */}
      <table className="w-full border text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Code</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Qty</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="p-2 text-xs font-mono">{p.id}</td>
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.quantity}</td>
              <td className="p-2">${p.unitPrice}</td>
              <td className="p-2 font-bold">${p.total}</td>
              <td className="p-2 text-right">
                <button onClick={() => deleteProduct(p.id)} className="text-red-500 underline">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsTab;
