import { useState, useEffect } from 'react';
import axios from 'axios';

const Home = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${API_URL}/events`);
      setEvents(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch events');
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    if (!user) {
      setError('Please login to register for events');
      return;
    }
    if (user.role !== 'customer') {
      setError('Only customers can register for events');
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      await axios.post(`${API_URL}/registrations/${eventId}`, {}, config);
      setSuccess('Successfully registered for the event!');
      setError('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setSuccess('');
    }
  };

  if (loading) return <div>Loading events...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Upcoming Events</h2>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <h3>{event.title}</h3>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Organizer:</strong> {event.organizer?.name || 'Unknown'}</p>
              
              <div className="description">
                <p>{event.description}</p>
              </div>

              {user?.role === 'customer' && (
                <button 
                  className="btn" 
                  onClick={() => handleRegister(event._id)}
                >
                  Register Now
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
