import React, { useEffect, useState } from "react";
import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";
import toast from "react-hot-toast";
import axios from "axios";
import { serverUrl } from "../App";

const Home = () => {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${serverUrl}/get-all`);
      if (response.status === 200) {
        setTodos(response.data.todos);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchTodos(); // ✅ only on mount
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-6 px-4">
      <AddTodo fetchTodos={fetchTodos} /> {/* pass fetchTodos to AddTodo */}
      {todos.length === 0 ? (
        <p className="text-center text-gray-500">No Todos Yet</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo._id} // ✅ always use unique key
            id={todo._id}
            title={todo.title}
            description={todo.description}
            completed={todo.completed} // ✅ pass initial completed
            fetchTodos={fetchTodos} // ✅ call after update
          />
        ))
      )}
    </div>
  );
};

export default Home;
