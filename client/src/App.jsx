import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateEvent from './pages/CreateEvent';
import MyEvents from './pages/MyEvents';
import MyRegistrations from './pages/MyRegistrations';
import EventRegistrations from './pages/EventRegistrations';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Protected route components
  const OrganizerRoute = ({ children }) => {
    if (!user || user.role !== 'organizer') return <Navigate to="/" />;
    return children;
  };

  const CustomerRoute = ({ children }) => {
    if (!user || user.role !== 'customer') return <Navigate to="/" />;
    return children;
  };

  return (
    <Router>
      <div className="app">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            
            {/* Organizer Routes */}
            <Route path="/create-event" element={
              <OrganizerRoute><CreateEvent user={user} /></OrganizerRoute>
            } />
            <Route path="/my-events" element={
              <OrganizerRoute><MyEvents user={user} /></OrganizerRoute>
            } />
            <Route path="/events/:eventId/registrations" element={
              <OrganizerRoute><EventRegistrations user={user} /></OrganizerRoute>
            } />

            {/* Customer Routes */}
            <Route path="/my-registrations" element={
              <CustomerRoute><MyRegistrations user={user} /></CustomerRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
