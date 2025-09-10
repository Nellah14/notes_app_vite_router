import React from 'react';

export default function NoteCard({note, onView, onPin, onArchive, onUnarchive, onDelete, onRestore, onPermanentDelete}) {
  return (
    <div className={`p-3 rounded shadow bg-white ${note.pinned ? 'border-2 border-yellow-300' : ''}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{note.title || '(No title)'}</h3>
          <p className="text-sm text-gray-600">{note.description?.slice(0,120)}</p>
        </div>
        <div className="flex flex-col gap-1 ml-2">
          <button onClick={onPin} className="text-sm px-2 py-1 rounded border">{note.pinned ? 'Unpin' : 'Pin'}</button>
          {!note.deleted && !note.archived && <button onClick={onArchive} className="text-sm px-2 py-1 rounded border">Archive</button>}
          {note.archived && <button onClick={onUnarchive} className="text-sm px-2 py-1 rounded border">Unarchive</button>}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {note.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded bg-gray-100 border">{t}</span>)}
      </div>

      <div className="mt-3 flex gap-2">
        <button onClick={onView} className="px-2 py-1 rounded border text-sm">Open</button>
        {!note.deleted ? <button onClick={onDelete} className="px-2 py-1 rounded border text-sm">Trash</button>
          : <>
              <button onClick={onRestore} className="px-2 py-1 rounded border text-sm">Restore</button>
              <button onClick={onPermanentDelete} className="px-2 py-1 rounded border text-sm ml-2">Delete Permanently</button>
            </>}
      </div>
    </div>
  );
}
