import { useState, useEffect } from 'react';
import axios from 'axios';

const MyRegistrations = ({ user }) => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      const res = await axios.get(`${API_URL}/registrations/my-registrations`, config);
      setRegistrations(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch your registrations');
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>My Registered Events</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      {registrations.length === 0 ? (
        <p>You haven't registered for any events yet.</p>
      ) : (
        <div className="events-grid">
          {registrations.map((reg) => (
            <div key={reg._id} className="event-card">
              <h3>{reg.event?.title}</h3>
              <p><strong>Date:</strong> {reg.event?.date ? new Date(reg.event.date).toLocaleDateString() : 'N/A'}</p>
              <p><strong>Time:</strong> {reg.event?.time || 'N/A'}</p>
              <p><strong>Location:</strong> {reg.event?.location}</p>
              
              <div className="description">
                <p><strong>Registration Date:</strong> {new Date(reg.createdAt).toLocaleDateString()}</p>
                <p><strong>Registered As:</strong> {reg.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRegistrations;
