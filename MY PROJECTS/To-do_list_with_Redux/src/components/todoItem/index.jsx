import styles from "./styles.module.css";

function TodoItem({ todo, number, onToggle, onRemove }) {
  return (
    <li className={styles.item}>
      <button
        className={styles.number}
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Return task" : "Mark as completed"}
      >
        {number}
      </button>

      <label className={styles.label}>
        <input
          className={styles.input}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span
          className={`${styles.text} ${todo.completed ? styles.completed : ""}`}
        >
          {todo.text}
        </span>
      </label>

      <button
        className={styles.removeBtn}
        type="button"
        onClick={() => onRemove(todo.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
