import mongoose from "mongoose";
import TodosDao from "./Todos/dao";
const STATES = ["disconnected", "connected", "connecting", "disconnecting"];
export default function Lab6(app) {
  const todosDao = TodosDao();
  app.get("/api/lab6/connection", (req, res) => {
    const connection = mongoose.connection;
    res.json({
      readyState: connection.readyState,
      state: STATES[connection.readyState] ?? "unknown",
      database: connection.name,
      host: connection.host,
    });
  });
  app.get("/api/lab6/todos", async (req, res) => {
    const todos = req.query.completed === "true"
      ? await todosDao.findCompletedTodos()
      : await todosDao.findAllTodos();
    res.json(todos);
  });
  app.get("/api/lab6/todos/:todoId", async (req, res) => {
    res.json(await todosDao.findTodoById(req.params.todoId));
  });
  app.post("/api/lab6/todos", async (req, res) => {
    res.json(await todosDao.createTodo(req.body));
  });
  app.put("/api/lab6/todos/:todoId", async (req, res) => {
    await todosDao.updateTodo(req.params.todoId, req.body);
    res.json(await todosDao.findTodoById(req.params.todoId));
  });
  app.delete("/api/lab6/todos/:todoId", async (req, res) => {
    res.json(await todosDao.deleteTodo(req.params.todoId));
  });
}