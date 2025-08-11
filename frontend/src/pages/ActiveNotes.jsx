import { useEffect, useState } from 'react';
import axios from 'axios';
import NoteForm from '../components/NoteForm';
import CategoryTags from '../components/CategoryTags';
import CategoryInput from '../components/CategoryInput';


export default function ActiveNotes() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [filterCategory, setFilterCategory] = useState('');

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:3000/notes');
      setNotes(res.data);
    } catch (err) {
      alert('Error fetching notes');
      console.error(err);
    }
  };

  const handleArchive = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/notes/${id}/archive`);
      fetchNotes();
    } catch (err) {
      alert('Error archiving note');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/notes/${id}`);
      fetchNotes();
    } catch (err) {
      alert('Error deleting note');
      console.error(err);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  const handleSuccess = () => {
    fetchNotes();
    setEditingNote(null);
  };

  const handleRemoveCategory = async (noteId, categoryId) => {
    try {
      await axios.delete(`http://localhost:3000/notes/${noteId}/categories/${categoryId}`);
      fetchNotes();
    } catch (err) {
      alert('Error removing category');
      console.error(err);
    }
  };

  const handleAddCategory = async (noteId, categoryName) => {
    try {
      await axios.patch(`http://localhost:3000/notes/${noteId}/categories`, { name: categoryName });
      fetchNotes();
    } catch (err) {
      if (err.response?.status === 409) {
        alert('Category already assigned');
      } else {
        alert('Error adding category');
      }
      console.error(err);
    }
  };

  const handleFilterChange = async (e) => {
    const name = e.target.value;
    setFilterCategory(name);

    if (!name.trim()) {
      fetchNotes();
      return;
    }

    try {
      const res = await axios.get(`http://localhost:3000/notes/filter/by-category/${name}`);
      setNotes(res.data);
    } catch (err) {
      alert('Error filtering notes');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <>
      <h1>{editingNote ? 'Edit Note' : 'Create Note'}</h1>
      <NoteForm onSuccess={handleSuccess} initialData={editingNote} />
      {editingNote && <button onClick={handleCancelEdit}>Cancel Edit</button>}

      <h2 style={{ marginBottom: '0.5rem' }}>Active Notes</h2>

      <input
        placeholder="Filter by category"
        value={filterCategory}
        onChange={handleFilterChange}
        style={{
            padding: '0.5rem',
            fontSize: '1rem',
            fontFamily: 'inherit',
            border: '1px solid #ccc',
            borderRadius: '6px',
            marginBottom: '0.5rem',
            width: '100%',
            boxSizing: 'border-box'
          }}
      />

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
              <button onClick={() => handleEdit(note)}>Edit</button>
              <button onClick={() => handleArchive(note.id)}>Archive</button>
              <button onClick={() => handleDelete(note.id)}>Delete</button>
            </div>
            
            <span style={{ fontWeight: 'bold', fontSize: '0.8rem' }}>Categories:</span>
            <CategoryTags
              categories={note.categories}
              onRemove={(categoryId) => handleRemoveCategory(note.id, categoryId)}
            />

            <CategoryInput noteId={note.id} onAdd={handleAddCategory} />
          </li>
        ))}
      </ul>
    </>
  );
}
