import TodoModel from "../models/todoModel.js";
export const addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const todo = await TodoModel.create({ title, description });
    return res
      .status(200)
      .json({ success: true, message: "Todo Added Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const removeTodo = async (req, res) => {
  try {
    const { todoId } = req.body;

    if (!todoId) {
      return res.status(400).json({ message: "Please provide todoId" });
    }

    await TodoModel.findByIdAndDelete(todoId);
    return res
      .status(200)
      .json({ success: true, message: "Todo Deleted Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const UpdateTodo = async (req, res) => {
  try {
    const { completed, todoId } = req.body;

    if (!completed) {
      return res.status(400).json({ message: "Please provide details" });
    }

    const todo = await TodoModel.findByIdAndUpdate(
      todoId,
      { completed },
      { new: true },
    );

    await todo.save();
    return res
      .status(200)
      .json({ success: true, message: "Todo Updated Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getTodos = async (req, res) => {
  try {
    const todos = await TodoModel.find({});

    return res.status(200).json({ success: true, todos });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
