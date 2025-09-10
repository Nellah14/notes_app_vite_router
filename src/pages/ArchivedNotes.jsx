import React, { useState } from 'react';
import NoteCard from '../components/NoteCard';
import Modal from '../components/Modal';

export default function ArchivedNotes({ notes, onUpdate, onPermanentDelete }) {
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [modalNote, setModalNote] = useState(null);

  const togglePin = (id) => {
    onUpdate(id, { pinned: !notes.find(n => n.id === id).pinned });
  };

  const unarchive = (id) => onUpdate(id, { archived: false });
  const trashNote = (id) => onUpdate(id, { deleted: true });

  const filtered = notes.filter(n => n.archived && !n.deleted).filter(n => {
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
      <div className="mb-4">
        <div className="flex gap-2 mb-2">
          <input value={query} onChange={e=> setQuery(e.target.value)} placeholder="Search archived notes..." className="flex-1 px-3 py-2 rounded border"/>
          <select value={tagFilter} onChange={e=> setTagFilter(e.target.value)} className="px-3 py-2 rounded border">
            <option value="">Filter by tag</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(n => (
          <NoteCard key={n.id} note={n} onView={()=>setModalNote(n)}
            onPin={()=>togglePin(n.id)} onArchive={()=>onUpdate(n.id,{archived:true})} onDelete={()=>trashNote(n.id)}
            onRestore={()=>onUpdate(n.id, { deleted: false, archived: false })} onPermanentDelete={()=>onPermanentDelete(n.id)}
            onUnarchive={()=>unarchive(n.id)} />
        ))}
      </div>

      {modalNote && <Modal note={modalNote} onClose={()=>setModalNote(null)} onUpdate={onUpdate} />}
    </div>
  );
}
