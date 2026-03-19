import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-center shadow-md">
      <div className="flex items-center gap-2 text-xl font-semibold">
        <FaCheckCircle className="text-green-400 text-2xl" />
        <span>Todo App</span>
      </div>
    </div>
  );
};

export default Navbar;
