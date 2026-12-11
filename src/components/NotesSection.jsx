import { useState } from 'react';

export function NotesSection({ notes, onAddNote, onDeleteNote }) {
  const [heading, setHeading] = useState('');
  const [body, setBody] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!heading.trim() && !body.trim()) return;
    onAddNote({
      title: heading.trim() || 'Untitled Note',
      content: body.trim(),
    });
    setHeading('');
    setBody('');
  }

  return (
    <section className="panel" aria-labelledby="notes-heading">
      <div className="section-head">
        <h1 id="notes-heading">Quick Notes</h1>
        <p className="muted">
          Jot down ideas, meeting snippets, or reminders. Everything stays in your browser.
        </p>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Note title..."
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          aria-label="Note title"
        />
        <textarea
          rows={3}
          placeholder="Write your note here..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          aria-label="Note content"
        />
        <div className="note-form-actions">
          <button type="submit" className="btn-primary">
            Save Note
          </button>
        </div>
      </form>

      {notes.length === 0 ? (
        <div className="empty-state">
          <p>No notes yet. Create your first note above.</p>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <article key={note.id} className="note-card">
              <div className="note-card-head">
                <h2>{note.title}</h2>
                <button
                  type="button"
                  className="btn-icon btn-danger"
                  onClick={() => onDeleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
              <p>{note.content || 'No additional details.'}</p>
              <span className="note-date">{note.createdAt}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

