import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteNote } from "../../redux/actions/index.js";
import NoteForm from "../noteForm/index.jsx";
import NoteItem from "../noteItem/index.jsx";
import styles from "./styles.module.css";

function NoteList() {
  const notes = useSelector((state) => state.notes);
  const dispatch = useDispatch();
  const [editingNote, setEditingNote] = useState(null);

  function handleDelete(id) {
    dispatch(deleteNote(id));

    if (editingNote?.id === id) {
      setEditingNote(null);
    }
  }

  return (
    <section className={styles.noteList}>
      <NoteForm
        editingNote={editingNote}
        onCancel={() => setEditingNote(null)}
      />

      {notes.length === 0 ? (
        <p className={styles.empty}>No notes yet. Add your first note.</p>
      ) : (
        <div className={styles.list}>
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onEdit={setEditingNote}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NoteList;
