export const incrementAction = () => {
  return {
    type: "INCREMENT",
    // payload: null
  };
};

export const decrementAction = () => {
  return {
    type: "DECREMENT",
    // payload: null
  };
};

export const resetAction = () => {
  return {
    type: "RESET",
    // payload: null
  };
};

export const saveUserNameAction = (username) => {
  return {
    type: "SAVE_USERNAME",
    payload: username,
  };
};

// Это action creators — функции, которые создают объекты-действия для Redux. Действие сообщает редьюсеру, что произошло.

// Например, incrementAction() возвращает:
// { type: "INCREMENT" }
// А saveUserNameAction("Анна") возвращает:
// { type: "SAVE_USERNAME", payload: "Анна" }
// Что делает каждая функция:
// - incrementAction создаёт действие для увеличения счётчика.
// - decrementAction — для уменьшения.
// - resetAction — для сброса.
// - saveUserNameAction(username) передаёт имя пользователя в поле payload.
// Обычно действие отправляют в хранилище так:
// store.dispatch(incrementAction());
// store.dispatch(saveUserNameAction("Анна"));
// Затем Redux передаёт это действие редьюсеру. Редьюсер смотрит на type и возвращает новое состояние. Например, для SAVE_USERNAME он может сохранить action.payload в состоянии.

// Закомментированное // payload: null не выполняется и не попадает в объект. Для первых трёх действий payload не нужен, потому что им достаточно знать тип действия.
