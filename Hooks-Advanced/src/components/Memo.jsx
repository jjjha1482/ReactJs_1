import React, { useMemo, useState } from "react";

function Memo() {

   const [count, setCount] = useState(0)
   const [number, setNumber] = useState(0);

   // function doubleValue(num) {
   //    console.log(`Runnig for ${num} value`)
   //    for (let i = 0; i < 10000000; i++) {
   //       //some Processing this type of heavy load can cause issue as web site slow or very heavy re-rendering so used useMemo hook to solve this type of issue useMemo memorize value for all num cal caluation

   //    }
   //    return num * 2;
   // }

   // //const doubledValue = doubleValue(number);
   // // //some Processing this type of heavy load can cause issue as web site slow or very heavy re-rendering so used useMemo hook to solve this type of issue useMemo memorize value for all num cal caluation

   // const doubledValue = useMemo(
   //    () => doubleValue(number), [number])  // [number] is dependince so only number chaager or other then caluclatye again if number is previsoly used then give calucaltion from memorize


   //better way of code
   const doubledValue = useMemo(() => {
      console.log(`Runnig for ${number} value`)
      for (let i = 0; i < 1000000; i++) {
         //some Processing this type of heavy load can cause issue as web site slow or very heavy re-rendering so used useMemo hook to solve this type of issue useMemo memorize value for all num cal caluation

      }
      return number * 2;
   }, [number])


   return (
      <div>
         <button onClick={() => setCount(count + 1)}>Increment</button>
         <h1>{count}</h1>

         <input value={number} onChange={(e) => setNumber(e.target.value)} />

         {/*setNumber set number var to enterd value in input field*/}

         <h3>Doubled Value : {doubledValue}</h3>
      </div>
   )
}
export default Memo;





