export const ADD_NOTE = "ADD_NOTE";
export const UPDATE_NOTE = "UPDATE_NOTE";
export const DELETE_NOTE = "DELETE_NOTE";

export const addNote = (title, text) => {
  return {
    type: ADD_NOTE,
    payload: {
      id: Date.now(),
      title,
      text,
    },
  };
};

export const updateNote = (id, title, text) => {
  return {
    type: UPDATE_NOTE,
    payload: { id, title, text },
  };
};

export const deleteNote = (id) => {
  return {
    type: DELETE_NOTE,
    payload: { id },
  };
};
