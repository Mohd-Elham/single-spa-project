// Anything exported from this file is importable by other in-browser modules.

export { store, inc, dec, addTodo, deleteTodo } from "./store.js"

export const blah = "thos";

export function publicApiFunction() {
  console.log("this is from util module");
  
}

export { injectStarStyles } from './styles.js'
