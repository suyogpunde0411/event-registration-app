import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const EventRegistrations = ({ user }) => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { eventId } = useParams();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchEventRegistrations();
  }, [eventId]);

  const fetchEventRegistrations = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      const res = await axios.get(`${API_URL}/registrations/event/${eventId}`, config);
      setRegistrations(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch event registrations');
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Event Registrations</h2>
        <Link to="/my-events" className="btn btn-secondary">Back to My Events</Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {registrations.length === 0 ? (
        <p>No one has registered for this event yet.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Registration Date</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg._id}>
                  <td>{reg.name || (reg.customer && reg.customer.name) || 'N/A'}</td>
                  <td>{reg.email || (reg.customer && reg.customer.email) || 'N/A'}</td>
                  <td>{new Date(reg.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EventRegistrations;
