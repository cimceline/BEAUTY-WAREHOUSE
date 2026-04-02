import React,{useState} from 'react';
import './App.css';

// 1. Import your simplified components
import Login from "./components/pages/Login";
import Dashboard from "./components/pages/Dashboard";

function App() {
  // 2. Simple state: false = show login, true = show dashboard
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 3. This function will be passed to the Login component
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div>
      {/* 
        IF isLoggedIn is true, show Dashboard. 
        ELSE show Login and pass the handleLogin function to it. 
      */}
      {isLoggedIn ? (
        <Dashboard />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;

