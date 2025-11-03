import { useState, useEffect } from 'react'


function Timer() {
   const [count, setCount] = useState(0)

   useEffect(() => {
      const iterval = setInterval(() => {
         console.log("Timer Running")
         setCount((prev) => prev + 1)// increase previous count value  
      }, 1000)

      //clean Up
      return () => {
         clearInterval(iterval);
         console.log("useEffect Cleanup")
      }
   }, [])

   return (
      <>
         <h1>Timer is in second: {count}</h1>
      </>
   )
}

export default Timer
