import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { increment, decrement, reset } from "../reduxConfig/counterSlice";

function Counter() {

   const { count } = useSelector(state => state.counter);
   const dispatch = useDispatch();

   const handleIncrement = () => {
      dispatch(increment())
   };

   const handleDecrement = () => {
      dispatch(decrement())
   };

   const handleReset = () => {
      dispatch(reset())
   };

   return (
      <>
         <button onClick={handleIncrement}> + </button>
         <h3>{count}</h3>
         <button onClick={handleDecrement}> - </button>
         <button onClick={handleReset}> Reset </button>
      </>
   );
}



export default Counter;