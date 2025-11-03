import React, { useState, useEffect } from "react";

//useEffect is used when we need to react outside of our react like Fetching data from APi using fetch method ,updating DOM document & Window , Timer fucntions setTimeout & setInterval
//useEffect() need [] dependencides means mount(effect) only one time [var] means pertuclar var change then mount(effect)again without dependencides mount(effect) every time  

function UseEffect() {
   const [counter, setCounter] = useState(0);
   const [otherCount, setOtherCount] = useState(0);

   // useEffect(() => {
   //    document.title = `${counter} new Messages`  // change the document title above
   // }) with this code title change every time when counter increse because every time effect

   // useEffect(() => {
   //    document.title = `${counter} new Messages`  // change the document title above
   // }, [])// with this code  title will not change alway be 0 new messages because only one time effect


   // useEffect(() => {
   //    document.title = `${otherCount} new Messages`  // change the document title above
   // }, [otherCount])  // when ever otherCount var change title change

   // useEffect(() => {
   //    document.title = `${otherCount} & ${counter}new Messages`  // change the document title above
   // }, [otherCount, counter])



   return (
      <>
         <h1>Counter : {counter}</h1>
         <button onClick={() => setCounter(counter + 1)} >Increase</button>
         <h1>other count : {otherCount}</h1>
         <button onClick={() => setOtherCount(otherCount + 5)} >Increase by 5</button>
      </>
   )
}

export default UseEffect;



// import React, { useState, useEffect } from "react";

// //clenas up function help memory mangment and return statement use for cleanup

// function UseEffect() {
//    const [time, setTime] = useState(0);

//    useEffect(() => {
//       const timer = setInterval(() => {
//          setTime(time + 1)
//       }, 1000) //every 1econd chnags

//    });


//    return (
//       <>
//          <h1>{time} in Seconds</h1>
//       </>
//    )
// }

