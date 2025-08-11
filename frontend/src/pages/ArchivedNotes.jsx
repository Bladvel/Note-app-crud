import { useEffect, useState } from 'react';
import axios from 'axios';
import CategoryTags from '../components/CategoryTags';


export default function ArchivedNotes() {
  const [notes, setNotes] = useState([]);

  const fetchArchived = async () => {
    try {
      const res = await axios.get('http://localhost:3000/notes/archived');
      setNotes(res.data);
    } catch (err) {
      alert('Error fetching archived notes');
      console.error(err);
    }
  };

  const handleUnarchive = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/notes/${id}/unarchive`);
      fetchArchived();
    } catch (err) {
      alert('Error unarchiving note');
      console.error(err);
    }
  };

  const handleRemoveCategory = async (noteId, categoryId) => {
    try {
      await axios.delete(`http://localhost:3000/notes/${noteId}/categories/${categoryId}`);
      fetchArchived();
    } catch (err) {
      alert('Error removing category');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchArchived();
  }, []);

  return (
    <>
      <h1>Archived Notes</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id} style={{ marginBottom: '16px' }}>
            
            <p style={{ 
              fontWeight: 'bold',
              fontSize: '0.8rem',
              marginBottom: '4px',
              marginTop: '8px'
              }}>
                Note: 
            </p>
            <strong>{note.title}</strong>: {note.content}

            <div style={{ marginTop: '4px', marginBottom: '10px' }}>
              <button onClick={() => handleUnarchive(note.id)}>Unarchive</button>
            </div>

            <span style={{ fontWeight: 'bold', fontSize: '0.8rem' }}>Categories:</span>
            <CategoryTags categories={note.categories} />
          </li>
        ))}
      </ul>
    </>
  );
}
