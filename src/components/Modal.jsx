import React from 'react';

export default function Modal({note, onClose, onUpdate}) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white rounded shadow w-full max-w-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-semibold">{note.title || 'Note'}</h2>
          <button onClick={onClose} className="px-2 py-1 rounded border">Close</button>
        </div>

        <textarea defaultValue={note.description} onChange={e => onUpdate(note.id, { description: e.target.value })} rows={8}
          className="w-full border rounded px-3 py-2" />

        <div className="mt-2 flex gap-2">
          <input defaultValue={note.tags.join(',')} onChange={e => onUpdate(note.id, { tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
            className="px-3 py-2 border rounded flex-1" />
        </div>
      </div>
    </div>
  );
}
