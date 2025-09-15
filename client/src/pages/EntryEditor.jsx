import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EntryEditor() {
  const { id } = useParams();
  const [date, setDate] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const token = localStorage.getItem('token');
      axios.get('http://localhost:4000/entries', {
        headers: { Authorization: token }
      }).then(res => {
        const entry = res.data.find(e => e.id === id);
        if (entry) {
          setDate(new Date(entry.date).toISOString().split('T')[0]);
          setContent(entry.content);
        }
      });
    }
  }, [id]);

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    try {
      if (id) {
        await axios.patch(`http://localhost:4000/entries/${id}`, { content }, {
          headers: { Authorization: token }
        });
      } else {
        await axios.post('http://localhost:4000/entries', { date, content }, {
          headers: { Authorization: token }
        });
      }
      alert('Saved!');
      navigate('/journal');
    } catch (err) {
      alert('Error');
    }
  };

  return (
    <div>
      <h2>{id ? 'Edit Entry' : 'New Entry'}</h2>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <br />
      <textarea rows="10" cols="50" value={content} onChange={e => setContent(e.target.value)} />
      <br />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}

export default EntryEditor;
