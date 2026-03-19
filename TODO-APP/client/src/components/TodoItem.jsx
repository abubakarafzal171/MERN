import axios from "axios";
import React from "react";
import toast from "react-hot-toast";
import { FaTrash } from "react-icons/fa";
import { serverUrl } from "../App";

const TodoItem = ({ id, title, description, completed, fetchTodos }) => {
  const handleCompleteChange = async (e) => {
    const newValue = e.target.checked;

    try {
      const response = await axios.post(`${serverUrl}/update`, {
        todoId: id,
        completed: newValue,
      });

      if (response.status === 200) {
        toast.success("Todo Updated Successfully");
        fetchTodos(); // refresh parent
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async () => {
    try {
      const response = await axios.post(`${serverUrl}/remove`, {
        todoId: id,
      });

      if (response.status === 200) {
        toast.success("Todo Deleted Successfully");
        fetchTodos(); // refresh parent
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="relative bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition mb-4">
      {/* Status Badge */}
      <span
        className={`absolute top-3 right-10 text-xs px-2 py-1 rounded-full 
        ${completed ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"}`}
      >
        {completed ? "Completed" : "Pending"}
      </span>

      {/* Delete Icon */}
      <FaTrash
        className="absolute top-3 right-3 text-red-500 cursor-pointer hover:text-red-700"
        onClick={handleDelete}
      />

      {/* Content */}
      <div className="space-y-1">
        <h3
          className={`text-lg font-semibold ${completed ? "line-through text-gray-400" : "text-gray-800"}`}
        >
          {title}
        </h3>

        <p
          className={`text-sm ${completed ? "line-through text-gray-400" : "text-gray-500"}`}
        >
          {description}
        </p>
      </div>

      {/* Checkbox */}
      <div className="mt-4 flex items-center gap-2">
        <input
          type="checkbox"
          checked={completed}
          onChange={handleCompleteChange}
          disabled={completed}
          className="w-4 h-4 accent-green-500 cursor-pointer"
        />
        <label className="text-sm text-gray-600">Mark as complete</label>
      </div>
    </div>
  );
};

export default TodoItem;
