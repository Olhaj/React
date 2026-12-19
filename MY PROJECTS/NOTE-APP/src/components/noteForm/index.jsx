import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { addNote, updateNote } from "../../redux/actions/index.js";
import styles from "./styles.module.css";

function NoteForm({ editingNote, onCancel }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const titleRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    setTitle(editingNote?.title ?? "");
    setText(editingNote?.text ?? "");
    titleRef.current?.focus();
  }, [editingNote]);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanText = text.trim();

    if (!cleanTitle || !cleanText) return;

    if (editingNote) {
      dispatch(updateNote(editingNote.id, cleanTitle, cleanText));
      onCancel();
    } else {
      dispatch(addNote(cleanTitle, cleanText));
      setTitle("");
      setText("");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        className={styles.titleInput}
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Note title"
        aria-label="Note title"
      />

      <textarea
        className={styles.textInput}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write your note..."
        aria-label="Note text"
        rows="3"
      />

      <div className={styles.buttons}>
        <button className={styles.saveBtn} type="submit">
          {editingNote ? "Save changes" : "Add Note"}
        </button>

        {editingNote && (
          <button className={styles.cancelBtn} type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default NoteForm;
