import React, { useState, useEffect } from "react";

//clenas up function help memory mangment and return statement use for cleanup

function UseEffectCleanUp() {
   const [counter, setCounter] = useState(0);

   useEffect(() => {
      console.log('run useEffect', counter);

      return () => {
         console.log("clean up run for", counter);
      }

   }, [counter])

   return (
      <>
         <h1>Counter : {counter}</h1>
         <button onClick={() => setCounter(counter + 1)} >Increase</button>
      </>
   )
}

export default UseEffectCleanUp;