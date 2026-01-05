const Todo = require("../schemas/Todo");
const mongoose = require("mongoose");

exports.createTodo = async (req, res) => {
  if (!req.body.title)
    return res.status(400).json({ message: "Title required" });

  const todo = await Todo.create(req.body);
  res.status(201).json(todo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
};

exports.updateTodo = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: "Invalid ID" });

  const todo = await Todo.findByIdAndUpdate(id, req.body, { new: true });
  res.json(todo);
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.json({ message: "Deleted" });
};
