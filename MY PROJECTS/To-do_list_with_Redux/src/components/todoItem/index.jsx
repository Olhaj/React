import styles from "./styles.module.css";

function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? styles.completed : ""}>
          {todo.text}
        </span>
      </label>

      <button
        className={styles.removeBtn}
        type="button"
        onClick={() => onRemove(todo.id)}
        aria-label={`Delete task: ${todo.text}`}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
