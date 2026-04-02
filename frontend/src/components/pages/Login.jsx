import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Just check if the user typed anything
    if (username && password) {
      onLogin(); // Tell the App to show the Dashboard
    } else {
      alert("Please fill in both fields");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-80">
        <h1 className="text-xl font-bold mb-4 text-center">Login</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            className="border p-2 rounded text-sm"
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          
          <input 
            type="password"
            className="border p-2 rounded text-sm"
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button 
            type="submit" 
            className="bg-blue-600 text-white py-2 rounded font-bold"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
