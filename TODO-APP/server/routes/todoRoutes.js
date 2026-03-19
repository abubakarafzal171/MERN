import express from "express";
import {
  addTodo,
  getTodos,
  removeTodo,
  UpdateTodo,
} from "../controllers/todoController.js";
const todoRouter = express.Router();

todoRouter.post("/add", addTodo);
todoRouter.post("/remove", removeTodo);
todoRouter.post("/update", UpdateTodo);
todoRouter.get("/get-all", getTodos);

export default todoRouter;
