import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addNote = () => {
    if (input.trim() === '') return;
    setNotes([...notes, input]);
    setInput('');
    inputRef.current.focus();
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  const editNote = (index) => {
    const noteToEdit = notes[index];
    setInput(noteToEdit);
    deleteNote(index);
    inputRef.current.focus();
  };

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <button
        className="toggle-mode"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <h1>📝 My Notes App</h1>

      <div className="input-area">
        <input
          ref={inputRef}
          type="text"
          placeholder="Type your note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addNote}>Add</button>
      </div>

      <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      <ul>
        {notes
          .filter((note) => note.toLowerCase().includes(searchTerm.toLowerCase()))
          .map((note, index) => (
            <li key={index}>
              <span>{note}</span>
              <div>
                <button onClick={() => editNote(index)}>Edit</button>
                <button onClick={() => deleteNote(index)}>Delete</button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
