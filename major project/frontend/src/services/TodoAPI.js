const BASE_URL = "http://localhost:5000/api/todos";

// CREATE TODO
export const addTodo = async (todo) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });
  return res.json();
};

// GET ALL TODOS
export const getTodos = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

// UPDATE TODO (PATCH)
export const updateTodo = async (id, data) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

// DELETE TODO
export const deleteTodo = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};
