import React, { useState } from 'react'

function useToggle(initialValue = false) {
   const [state, setState] = useState(initialValue)   // isOn -> state toggleIsOn -> function toggle

   const toggle = () => setState((prev) => !prev)  // change prev state if false then true

   return [state, toggle]   // return isOn value and function is toggle
}

export default useToggle


//useToogle is custom hooks
// hooks is simialr to components like function differnce is that componenets return jsx and hooks return data or funcion etc.

// ### 🔹 ** 1. Purpose **

// * ** Custom Hooks **

//   * Logic reusability.
//   * Used to extract and reuse stateful logic(like fetching data, managing form state, handling localStorage, etc.).
//   * They don’t render UI.

// * ** Components **

//   * UI building blocks.
//   * Define ** what gets displayed ** on the screen.
//   * Can be either presentational(only UI) or container(logic + UI).

// ---

// ### 🔹 ** 2. Syntax & Naming **

// * ** Custom Hooks **

//   * Always start with `"use"`(e.g., `useFetch`, `useLocalStorage`).
//   * Plain JavaScript functions that can use other React hooks inside(`useState`, `useEffect`, etc.).

// * ** Components **

//   * Start with a ** capital letter ** (e.g., `Button`, `Header`).
//   * Functions or classes that return ** JSX **.

// ---

// ### 🔹 ** 3. Return Value **

// * ** Custom Hooks **

//   * Return ** data, state, or functions **.
//   * Example:

// ```js
//     function useCounter() {
//       const [count, setCount] = useState(0);
//       const increment = () => setCount(c => c + 1);
//       return { count, increment };
//     }
//     ```

//    * ** Components **

//   * Return ** JSX(UI elements) **.
//   * Example:

// ```js
//     function Counter() {
//       const { count, increment } = useCounter();
//       return <button onClick={increment}>Count: {count}</button>;
//     }
//     ```

// ---

// ### 🔹 ** 4. Reusability **

// * ** Custom Hooks **

//   * Reuse ** logic ** across multiple components.
//   * Example: You can have multiple components using the same `useFetch()` hook for API calls.

// * ** Components **

//   * Reuse ** UI pieces ** (like`<Button />`, `<Card />`).
//   * Can accept props to customize their look / behavior.

// ---

// ### 🔹 ** 5. Rendering **

// * ** Custom Hooks **

//   * Do ** not render UI ** directly.
//   * They are invisible to the DOM.

// * ** Components **

//   * Define ** what users see ** in the DOM.

// ---

// ✅ ** In short:**

// * ** Custom Hook = logic(no UI) **
// * ** Component = UI(may include logic + UI) **

//    Would you like me to show you a ** side - by - side example ** where a component uses a custom hook so you can clearly see the difference in action ?
