import React, { useState } from "react";

//useState can take two object together also for button and input in this example insted of creating two varibale like const [counter, setCounter] = useState(0); and const [name,setName] = useState("");

function UseState() {
   // const [counter, setCounter] = useState(0);
   // const [name, setName] = useState("");
   const [details, setDetails] = useState({ counter: 0, name: "" })

   function increaseCounter() {
      // setCounter(counter + 1);
      setDetails((prev) => ({
         ...prev,
         counter: prev.counter + 1,
      }));
   }

   return (
      <>
         {/* <input type="text" onChange={(e) => setName(e.target.value)} /> */}
         <input type="text" onChange={(e) => setDetails((prev) => ({
            ...prev,
            name: e.target.value,
         }))} />
         {/* <h1>Counter : {counter}</h1> */}
         <h1>Counter : {details.counter}</h1>
         {/* <h1>Name is : {name}</h1> */}
         <h1>Name is : {details.name}</h1>
         <button onClick={increaseCounter} >Increase</button>
      </>
   )
}

export default UseState;