import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">EventApp</Link>
      </div>
      <div className="navbar-links">
        <Link to="/">Events</Link>
        
        {user ? (
          <>
            {user.role === 'organizer' && (
              <>
                <Link to="/my-events">My Events</Link>
                <Link to="/create-event">Create Event</Link>
              </>
            )}
            
            {user.role === 'customer' && (
              <Link to="/my-registrations">My Registrations</Link>
            )}
            
            <span>Hello, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
