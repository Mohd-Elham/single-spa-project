import { createStore } from "redux";

const initialState = {
  count: 10000,
  todos: [
    { id: 1, text: "apple" },
    { id: 2, text: "banana" },
    { id: 3, text: "orange" }
  ]
}

const counterReducer = (state = initialState, action) => {
  console.log("INSIDE REDUCER");

  switch (action.type) {
    case "INC":
      console.log("INSIDE inc");
      return { ...state, count: state.count + 1 };
    case "DEC":
      return { ...state, count: state.count - 1 };
    case "ADD_TODO":
      return { 
        ...state, 
        todos: [...state.todos, { 
          id: Date.now(), // Simple ID generation
          text: action.payload 
        }] 
      };
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo, index) => index !== action.payload),
      };
    default:
      return state;
  }
}

export const store = createStore(counterReducer);

export const inc = () => store.dispatch({ type: "INC" });
export const dec = () => store.dispatch({ type: "DEC" });
export const addTodo = (todoText) => store.dispatch({ type: "ADD_TODO", payload: todoText });
export const deleteTodo = (index) => store.dispatch({ type: "DELETE_TODO", payload: index });