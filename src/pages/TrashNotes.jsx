import React, { useState } from 'react';
import NoteCard from '../components/NoteCard';
import Modal from '../components/Modal';

export default function TrashNotes({ notes, onUpdate, onPermanentDelete }) {
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [modalNote, setModalNote] = useState(null);

  const restore = (id) => onUpdate(id, { deleted: false, archived: false });
  const permanentlyDelete = (id) => onPermanentDelete(id);

  const filtered = notes.filter(n => n.deleted).filter(n => {
    if (query) {
      const q = query.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q);
    }
    return true;
  }).filter(n => tagFilter ? n.tags.includes(tagFilter) : true)
    .sort((a,b) => (new Date(b.updatedAt) - new Date(a.updatedAt)));

  const tags = Array.from(new Set(notes.flatMap(n => n.tags)));

  return (
    <div>
      <div className="mb-4">
        <div className="flex gap-2 mb-2">
          <input value={query} onChange={e=> setQuery(e.target.value)} placeholder="Search trash..." className="flex-1 px-3 py-2 rounded border"/>
          <select value={tagFilter} onChange={e=> setTagFilter(e.target.value)} className="px-3 py-2 rounded border">
            <option value="">Filter by tag</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(n => (
          <NoteCard key={n.id} note={n} onView={()=>setModalNote(n)}
            onPin={()=>onUpdate(n.id,{pinned:!n.pinned})} onArchive={()=>onUpdate(n.id,{archived:true})} onDelete={()=>onUpdate(n.id,{deleted:true})}
            onRestore={()=>restore(n.id)} onPermanentDelete={()=>permanentlyDelete(n.id)} />
        ))}
      </div>

      {modalNote && <Modal note={modalNote} onClose={()=>setModalNote(null)} onUpdate={onUpdate} />}
    </div>
  );
}
