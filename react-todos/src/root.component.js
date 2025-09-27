import { useState, useEffect } from 'react';
import { store, addTodo, deleteTodo, injectStarStyles } from '@testing-mfe/util-store-js';

export default function Root(props) {
  const [todos, setTodos] = useState(store.getState().todos);
  const [inputValue, setInputValue] = useState('');

  injectStarStyles();


  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setTodos(store.getState().todos); // Fixed: was getting count instead of todos
    });
    return unsubscribe;
  }, []);

  console.log("this is the util todos " + JSON.stringify(store.getState().todos));

  const handleAdd = () => {
    if (inputValue.trim()) {
      addTodo(inputValue); // Use the action creator directly - it already dispatches
      setInputValue(''); // Clear input after adding
    }
  };

  const handleDelete = (index) => {
    store.dispatch(deleteTodo(index));
    // Remove manual state update - let Redux handle it through subscription
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <div className="yellow-star"></div>
      <h1 className="text-2xl font-bold mb-4">Todo List (Redux)</h1>

      <div className="flex mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 border border-gray-300 rounded-l-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a new todo"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li
            key={todo.id || index}
            className="flex items-center justify-between bg-gray-100 p-3 rounded-md mb-2"
          >
            <span className="text-lg">{todo.text || todo}</span>
            <button
              onClick={() => handleDelete(index)}
              className="text-red-500 hover:text-red-700 focus:outline-none"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}