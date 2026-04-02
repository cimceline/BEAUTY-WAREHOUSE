import React, { useState } from 'react';

function OrdersTab() {
  // 1. Start with an empty list of orders
  const [orders, setOrders] = useState([]);

  // 2. State for the date input
  const [orderDate, setOrderDate] = useState("");

  // 3. Logic to Add a new Order
  const addOrder = (e) => {
    e.preventDefault();
    if (!orderDate) return;

    const newOrder = {
      id: "ORD-" + Date.now(), // Creates a simple Order Number
      date: orderDate
    };

    setOrders([...orders, newOrder]);
    setOrderDate(""); // Clear the input
  };

  // 4. Logic to Delete an Order
  const deleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold mb-4">Orders Manager</h2>

      {/* FORM SECTION */}
      <form onSubmit={addOrder} className="flex gap-4 mb-10">
        <input 
          type="date"
          className="border p-2 rounded"
          value={orderDate}
          onChange={(e) => setOrderDate(e.target.value)}
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Add Order
        </button>
      </form>

      {/* TABLE SECTION */}
      <table className="w-full border text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 border">Order Number</th>
            <th className="p-3 border">Date</th>
            <th className="p-3 border text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-10 text-center text-gray-400">
                No orders found. Use the form above to add one.
              </td>
            </tr>
          ) : (
            orders.map((o) => (
              <tr key={o.id} className="border-b">
                <td className="p-3 font-mono text-sm">{o.id}</td>
                <td className="p-3">{o.date}</td>
                <td className="p-3 text-right">
                  <button 
                    onClick={() => deleteOrder(o.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OrdersTab;
