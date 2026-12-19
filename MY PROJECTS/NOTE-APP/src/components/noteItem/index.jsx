import styles from "./styles.module.css";

function NoteItem({ note, onEdit, onDelete }) {
  return (
    <article className={styles.note}>
      <h3 className={styles.title}>{note.title}</h3>
      <p className={styles.text}>{note.text}</p>

      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          type="button"
          onClick={() => onEdit(note)}
        >
          Edit
        </button>

        <button
          className={styles.deleteBtn}
          type="button"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default NoteItem;
