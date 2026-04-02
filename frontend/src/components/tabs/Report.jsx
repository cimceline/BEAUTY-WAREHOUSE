import React, { useState } from 'react';

function ReportTab() {
  // 1. Data starts empty
  const [allData, setAllData] = useState([]); 
  const [searchDate, setSearchDate] = useState("");
  const [filteredReport, setFilteredReport] = useState([]);

  // 2. Simple function to add "Test Data" so the report isn't empty
  const addTestData = () => {
    const newEntry = { 
      id: Date.now(), 
      date: "2026-04-01", 
      name: "John Doe", 
      total: 100 
    };
    setAllData([...allData, newEntry]);
    alert("Added 1 test order for 2026-04-01!");
  };

  // 3. Filter the list based on the date
  const generateReport = () => {
    const results = allData.filter(item => item.date === searchDate);
    setFilteredReport(results);
  };

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Daily Report</h2>
        {/* This button uses setAllData so the error goes away */}
        <button onClick={addTestData} className="text-xs bg-gray-200 p-1 rounded">
          + Add Test Data
        </button>
      </div>

      <div className="flex gap-4 mb-8 bg-gray-50 p-4 border rounded">
        <input 
          type="date" 
          className="border p-2 rounded"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
        />
        <button onClick={generateReport} className="bg-black text-white px-4 py-2 rounded font-bold">
          GENERATE
        </button>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border text-left">Customer</th>
            <th className="p-2 border text-left">Total</th>
          </tr>
        </thead>
        <tbody>
          {filteredReport.map((item) => (
            <tr key={item.id}>
              <td className="p-2 border">{item.name}</td>
              <td className="p-2 border">${item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReportTab;
