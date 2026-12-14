import { useDispatch, useSelector } from "react-redux";
import { removeAction, toggleAction } from "../../redux/actions/index";
import styles from "./styles.module.css";
import TodoItem from "../todoItem/index";

function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return <p className={styles.empty}>There are no tasks for now.</p>;
  }

  return (
    <ul className={styles.list}>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          number={index + 1}
          onToggle={(id) => dispatch(toggleAction(id))}
          onRemove={(id) => dispatch(removeAction(id))}
        />
      ))}
    </ul>
  );
}

export default TodoList;
