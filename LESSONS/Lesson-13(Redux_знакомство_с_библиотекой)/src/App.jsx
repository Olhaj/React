import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementAction,
  incrementAction,
  resetAction,
  saveUserNameAction,
} from "./redux/actions/index.js";
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const count = useSelector((state) => state.count);
  const username = useSelector((state) => state.username);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(incrementAction())}>plus one</button>
      <button onClick={() => dispatch(decrementAction())}>minus one</button>
      <button onClick={() => dispatch(resetAction())}>reset</button>
      <br />
      <br />
      <br />
      <div>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button onClick={() => dispatch(saveUserNameAction(name))}>save</button>
        <h4>Username: {username}</h4>
      </div>
    </div>
  );
}

export default App;

// Это React-компонент App. Он показывает счётчик и поле для имени, а состояние счётчика и сохранённое имя берёт из Redux.
// const [name, setName] = useState("");
// Создаёт локальное состояние компонента. name — текущий текст в поле ввода, а setName обновляет его. Начальное значение — пустая строка.
// const dispatch = useDispatch();
// Даёт компоненту функцию dispatch, с помощью которой можно отправлять действия в Redux.
// const count = useSelector((state) => state.count);
// const username = useSelector((state) => state.username);
// Читает из Redux-хранилища поля count и username. Когда одно из них меняется, компонент обновится и покажет новое значение.

// В интерфейсе:
// - Count: {count} показывает значение счётчика.
// - Кнопки plus one, minus one и reset отправляют соответствующие действия в Redux. Редьюсер должен обработать их и изменить счётчик.
// - Поле ввода показывает name. При вводе onChange сохраняет новый текст через setName.
// - Кнопка save отправляет saveUserNameAction(name). Редьюсер получает имя в action.payload и может сохранить его в state.username.
// - Username: {username} показывает имя, которое хранится в Redux.
// Здесь два вида состояния:
// - name — локальное: текст в поле до нажатия кнопки save.
// - count и username — общее состояние Redux.
// Чтобы этот компонент работал, нужно импортировать useState, useDispatch, useSelector и функции действий. Также компонент должен находиться внутри <Provider store={store}>.
