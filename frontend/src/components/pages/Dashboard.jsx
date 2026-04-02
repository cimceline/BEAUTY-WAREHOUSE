import React, { useState } from 'react';

// Import your simplified components
import Customers from "../tabs/Customers";
import Products from "../tabs/Products";
import Orders from "../tabs/Orders";
import Report from "../tabs/Report";

function Dashboard() {
  // 1. Only one state needed to track the current view
  const [activeView, setActiveView] = useState("customers");

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* TOP HEADER */}
      <header className="bg-white border-b p-5">
        <h1 className="text-2xl font-bold text-blue-700">Business Manager</h1>
      </header>

      <div className="max-w-5xl mx-auto p-6">
        
        {/* NAVIGATION BAR (The 4 Buttons) */}
        <div className="flex gap-6 border-b-2 mb-8">
          <button 
            onClick={() => setActiveView("customers")}
            className={`pb-3 px-4 transition-all ${activeView === "customers" ? "border-b-4 border-blue-600 font-bold text-blue-600" : "text-gray-400"}`}
          >
            Customers
          </button>

          <button 
            onClick={() => setActiveView("products")}
            className={`pb-3 px-4 transition-all ${activeView === "products" ? "border-b-4 border-blue-600 font-bold text-blue-600" : "text-gray-400"}`}
          >
            Products
          </button>

          <button 
            onClick={() => setActiveView("orders")}
            className={`pb-3 px-4 transition-all ${activeView === "orders" ? "border-b-4 border-blue-600 font-bold text-blue-600" : "text-gray-400"}`}
          >
            Orders
          </button>

          <button 
            onClick={() => setActiveView("reports")}
            className={`pb-3 px-4 transition-all ${activeView === "reports" ? "border-b-4 border-blue-600 font-bold text-blue-600" : "text-gray-400"}`}
          >
            Reports
          </button>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
          {activeView === "customers" && <Customers />}
          {activeView === "products" && <Products />}
          {activeView === "orders" && <Orders />}
          {activeView === "reports" && <Report />}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
