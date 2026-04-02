import React, { useState } from 'react';

function CustomersTab() {
  // 1. Start with an empty list
  const [customers, setCustomers] = useState([]);

  // 2. Form states
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [telephone, setTelephone] = useState("");


  // 3. Add function
  const addUser = (e) => {
    e.preventDefault();
    
    // Create new object using the form values
    const newCustomer = { 
      id: Date.now(), 
      name: name, 
      location: location ,
      telephone: telephone
    };

    // Update the list and clear the boxes
    setCustomers([...customers, newCustomer]);
    setName("");
    setLocation("");
    setTelephone("");
  };

  return (
    <div className="p-10">
      <h1 className="text-xl font-bold mb-4">Customer Registry</h1>

      {/* FORM */}
      <form onSubmit={addUser} className="flex gap-4 mb-10">
        <input 
          className="border p-2 rounded"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          className="border p-2 rounded"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Telephone"
          value={telephone}
          onChange={(e)=>setTelephone(e.target.value)}
          />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Customer
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Location</th>
            <th className="p-2 border">Telephone</th>
          </tr>
        </thead>
        <tbody>
          {/* If the list is empty, show a message */}
          {customers.length === 0 && (
            <tr>
              <td colSpan="2" className="p-4 text-center text-gray-500">
                No customers added yet.
              </td>
            </tr>
          )}

          {/* Loop through the list from the form */}
          {customers.map((item) => (
            <tr key={item.id}>
              <td className="p-2 border">{item.name}</td>
              <td className="p-2 border">{item.location}</td>
              <td className="p-2 border">{item.telephone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomersTab;
