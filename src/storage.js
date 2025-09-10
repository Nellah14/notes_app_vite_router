export function loadNotes() {
  try { return JSON.parse(localStorage.getItem('notes_v1') || '[]'); }
  catch (e) { return []; }
}
export function saveNotes(notes) {
  localStorage.setItem('notes_v1', JSON.stringify(notes));
}
