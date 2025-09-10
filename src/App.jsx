import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AllNotes from './pages/AllNotes';
import ArchivedNotes from './pages/ArchivedNotes';
import TrashNotes from './pages/TrashNotes';
import { loadNotes, saveNotes } from './storage';

export default function App() {
  const [notes, setNotes] = useState(loadNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const updateNote = (id, patch) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n));
  };

  const createNote = (title, description, tags) => {
    const note = {
      id: Date.now().toString(),
      title,
      description,
      tags,
      pinned: false,
      archived: false,
      deleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [note, ...prev]);
  };

  const permanentlyDelete = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="max-w-5xl mx-auto p-4">
        <nav className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Notes App</h1>
          <div className="flex gap-2">
            <Link to="/" className="px-3 py-1 rounded bg-indigo-600 text-white">All</Link>
            <Link to="/archived" className="px-3 py-1 rounded border">Archived</Link>
            <Link to="/trash" className="px-3 py-1 rounded border">Trash</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<AllNotes notes={notes} onCreate={createNote} onUpdate={updateNote} onPermanentDelete={permanentlyDelete} />} />
          <Route path="/archived" element={<ArchivedNotes notes={notes} onUpdate={updateNote} onPermanentDelete={permanentlyDelete} />} />
          <Route path="/trash" element={<TrashNotes notes={notes} onUpdate={updateNote} onPermanentDelete={permanentlyDelete} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
