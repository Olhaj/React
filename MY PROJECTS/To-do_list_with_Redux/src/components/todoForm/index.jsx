import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodoAction } from "../../redux/actions/index";
import styles from "./styles.module.css";

function TodoForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) return;

    dispatch(addTodoAction(Date.now(), trimmedText));
    setText("");
  }

  return (
    <form className={styles.from} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write a task"
        aria-label="New task"
      />
      <button className={styles.addBtn} type="submit">
        Add
      </button>
    </form>
  );
}

export default TodoForm;
