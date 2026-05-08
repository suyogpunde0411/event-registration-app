import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateEvent = ({ user }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      await axios.post(`${API_URL}/events`, formData, config);
      navigate('/my-events');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event');
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Event</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Event Title</label>
          <input 
            type="text" 
            name="title"
            required 
            value={formData.title}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input 
            type="date" 
            name="date"
            required 
            value={formData.date}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Time</label>
          <input 
            type="time" 
            name="time"
            required 
            value={formData.time}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input 
            type="text" 
            name="location"
            required 
            value={formData.location}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description"
            required 
            rows="4"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="btn">Post Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
