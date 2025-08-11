import { useEffect, useState } from 'react';
import axios from 'axios';
import "./NoteForm.css";


export default function NoteForm({ onSuccess, initialData }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');


  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (initialData) {
      await axios.patch(`http://localhost:3000/notes/${initialData.id}`, {
        title,
        content,
      });
    } else {
      await axios.post('http://localhost:3000/notes', { title, content });
    }
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        className="note-form-input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        className="note-form-textarea"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit" className="note-form-button">
        {initialData ? 'Update' : 'Create'} Note
      </button>
    </form>
  );
}
