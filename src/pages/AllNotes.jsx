import React, { useState } from 'react';
import NoteCard from '../components/NoteCard';
import Modal from '../components/Modal';

export default function AllNotes({ notes, onCreate, onUpdate, onPermanentDelete }) {
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [modalNote, setModalNote] = useState(null);

  const createNote = (title, description, tags) => {
    onCreate(title, description, tags);
  };

  const togglePin = (id) => {
    onUpdate(id, { pinned: !notes.find(n => n.id === id).pinned });
  };

  const archiveNote = (id) => onUpdate(id, { archived: true });
  const trashNote = (id) => onUpdate(id, { deleted: true });

  const filtered = notes.filter(n => !n.deleted && !n.archived).filter(n => {
    if (query) {
      const q = query.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q);
    }
    return true;
  }).filter(n => tagFilter ? n.tags.includes(tagFilter) : true)
    .sort((a,b) => (b.pinned - a.pinned) || (new Date(b.updatedAt) - new Date(a.updatedAt)));

  const tags = Array.from(new Set(notes.flatMap(n => n.tags)));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <CreateNoteForm onCreate={createNote} />
        <div className="md:col-span-2">
          <div className="flex gap-2 mb-2">
            <input value={query} onChange={e=> setQuery(e.target.value)} placeholder="Search notes..." className="flex-1 px-3 py-2 rounded border"/>
            <select value={tagFilter} onChange={e=> setTagFilter(e.target.value)} className="px-3 py-2 rounded border">
              <option value="">Filter by tag</option>
              {tags.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map(n => (
              <NoteCard key={n.id} note={n} onView={()=>setModalNote(n)}
                onPin={()=>togglePin(n.id)} onArchive={()=>archiveNote(n.id)} onDelete={()=>trashNote(n.id)}
                onRestore={()=>onUpdate(n.id, { deleted: false, archived: false })} onPermanentDelete={()=>onPermanentDelete(n.id)}
                onUnarchive={()=>onUpdate(n.id,{archived:false})} />
            ))}
          </div>
        </div>
      </div>

      {modalNote && <Modal note={modalNote} onClose={()=>setModalNote(null)} onUpdate={onUpdate} />}
    </div>
  );
}

function CreateNoteForm({onCreate}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [tagInput, setTagInput] = useState('');

  function submit(e) {
    e.preventDefault();
    const tags = tagInput.split(',').map(s=> s.trim()).filter(Boolean);
    if(!title && !desc) return alert('Add a title or description');
    onCreate(title, desc, tags);
    setTitle(''); setDesc(''); setTagInput('');
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Create Note</h2>
      <input value={title} onChange={e=> setTitle(e.target.value)} placeholder="Title" className="w-full px-3 py-2 rounded border mb-2"/>
      <textarea value={desc} onChange={e=> setDesc(e.target.value)} placeholder="Description" rows={4} className="w-full px-3 py-2 rounded border mb-2"/>
      <input value={tagInput} onChange={e=> setTagInput(e.target.value)} placeholder="Tags" className="w-full px-3 py-2 rounded border mb-2"/>
      <div className="flex gap-2">
        <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Add</button>
        <button type="button" onClick={()=>{setTitle('');setDesc('');setTagInput('')}} className="px-3 py-2 rounded border">Clear</button>
      </div>
    </form>
  );
}
