import React, { useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { serverUrl } from "../App";
const AddTodo = ({ fetchTodos }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      return toast.error("Please fill all the fields");
    }

    try {
      const response = await axios.post(`${serverUrl}/add`, {
        title,
        description,
      });

      if (response.status === 200) {
        toast.success("Todo Added Successfully");
        setTitle("");
        setDescription("");

        fetchTodos(); // ✅ refresh parent list
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-md mb-4"
    >
      <input
        type="text"
        placeholder="Title"
        className="w-full mb-2 p-2 border rounded-lg"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        className="w-full mb-2 p-2 border rounded-lg"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="bg-gray-900 text-white px-4 py-2 rounded-lg w-full hover:bg-gray-800 cursor-pointer">
        Add Todo
      </button>
    </form>
  );
};

export default AddTodo;
