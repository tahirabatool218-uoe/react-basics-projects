import { useState } from "react";

function TodoApp() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);

  // Add Task
  const addTask = () => {
    if (input.trim() === "") return;

    setTodoList([...todoList, input]);
    setInput("");
  };

  // Delete Task
  const deleteTask = (deleteIndex) => {
    const updatedList = todoList.filter(
      (_, index) => index !== deleteIndex
    );

    setTodoList(updatedList);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center">

      <div className="bg-white w-[450] p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          Todo App
        </h1>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">

          <input
            type="text"
            placeholder="Enter a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Add
          </button>

        </div>

        {/* Task List */}

        {todoList.length === 0 ? (
          <p className="text-center text-gray-500">
            No tasks added yet.
          </p>
        ) : (
          todoList.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-100 rounded-lg p-3 mb-3"
            >
              <p>{item}</p>

              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default TodoApp;