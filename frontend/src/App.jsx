import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import ConfigPage from './pages/ConfigPage';
import OLTCTestPage from './pages/OLTCTestPage';
import TestReportPage from './pages/TestReportPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuth') === 'true';
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuth');
  };

  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/test" /> : <Login onLogin={handleLogin} />
        } />
        
        {/* Protected Routes */}
        <Route 
          path="/config" 
          element={isAuthenticated ? <ConfigPage /> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/test" 
          element={isAuthenticated ? <OLTCTestPage /> : <Navigate to="/login" />} 
        />

        <Route 
          path="/report" 
          element={isAuthenticated ? <TestReportPage /> : <Navigate to="/login" />} 
        />

        <Route path="/" element={<Navigate to={isAuthenticated ? "/test" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
