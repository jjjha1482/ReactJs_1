import React, { useCallback, useState } from "react";
import Child from "./Child";

function MemoComponent() {
   const [count, setCount] = useState(0)

   // function sayHello() {
   //    return "hello"
   // }//when count state chenged get create as new funcion so useCallnack Hook use

   let sayHello = useCallback(() => {
      return "hello"
   }, []) // [] dpeednice  so create only once  sayHello so good for memory



   return (
      <div>
         <button onClick={() => setCount(count + 1)}>Increment</button>
         <h3>{count}</h3>
         <Child name="click Me" sayHelloFn={sayHello} />
      </div>
   )
}

export default MemoComponent;