import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findCompletedTodos = () => model.find({ completed: true });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => model.create({ ...todo, _id: uuidv4() });
  const updateTodo = (todoId, todo) => {
    const { _id, ...updates } = todo;
    return model.updateOne({ _id: todoId }, { $set: updates });
  };
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  return { findAllTodos, findCompletedTodos, findTodoById, createTodo, updateTodo, deleteTodo };
}