import { useState } from 'react';
import "./CategoryInput.css";

export default function CategoryInput({ noteId, onAdd }) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onAdd(noteId, trimmed);
      setValue('');
    }
  };

  return (
    <div className="category-input-container">
      <input
        className="category-input-field"
        type="text"
        placeholder="Add category"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="category-input-button"
      >
        Add
      </button>
    </div>
  );
}
