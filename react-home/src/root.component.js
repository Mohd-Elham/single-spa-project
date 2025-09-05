import { store, inc, blah, dec, addTodo, deleteTodo, injectStarStyles } from "@testing-mfe/util-store-js"
import { useState, useEffect } from 'react';

export default function Root(props) {


  console.log("this si from the utli " + JSON.stringify(blah));
  console.log("this si from the utli " + JSON.stringify(store.getState().count));

  console.log("this is the util todos " + JSON.stringify(store.getState().todos));
  


  const [count, setCount] = useState(store.getState().count);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCount(store.getState().count);
    });
    return unsubscribe;
  }, []);

  injectStarStyles();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="yellow-star"></div>
        <h2 className="text-2xl font-bold mb-4 text-center">Counter</h2>
        <p className="text-5xl font-extrabold text-blue-600 mb-6 text-center">
          {JSON.stringify(count)}
        </p>
        <div className="flex space-x-4">
          <button
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
            onClick={inc}
          >
            Increment
          </button>
          <button
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
            onClick={dec}
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}
