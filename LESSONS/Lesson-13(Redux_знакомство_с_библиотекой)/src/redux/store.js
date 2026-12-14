import { createStore } from "redux";
import counterReducer from "./reducers";

const store = createStore(counterReducer);

export default store;

// - createStore импортируется из библиотеки Redux. Это функция для создания хранилища.
// - counterReducer импортируется из файла ./reducers. Редьюсер описывает, как менять состояние приложения в ответ на действия.
// - createStore(counterReducer) создаёт хранилище, начальное состояние которого задаётся редьюсером.
// - export default store позволяет импортировать это хранилище в других файлах.
// Например, компонент может получить состояние через store.getState() и отправить действие через store.dispatch(...).
