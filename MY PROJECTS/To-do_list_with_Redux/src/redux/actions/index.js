export const addTodoAction = (id, text) => {
  return {
    type: "ADD_TODO",
    payload: { id, text },
  };
};

export const removeAction = (id) => {
  return {
    type: "REMOVE_TODO",
    payload: { id },
  };
};

export const toggleAction = (id) => {
  return {
    type: "TOGGLE_TODO",
    payload: { id },
  };
};
