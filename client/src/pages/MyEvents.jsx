import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const MyEvents = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      const res = await axios.get(`${API_URL}/events/my-events`, config);
      setEvents(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch your events');
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>My Hosted Events</h2>
        <Link to="/create-event" className="btn">Create New Event</Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {events.length === 0 ? (
        <p>You haven't created any events yet.</p>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <h3>{event.title}</h3>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Location:</strong> {event.location}</p>
              
              <div className="description">
                <p>{event.description}</p>
              </div>

              <Link 
                to={`/events/${event._id}/registrations`} 
                className="btn btn-secondary"
              >
                View Registrations
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
