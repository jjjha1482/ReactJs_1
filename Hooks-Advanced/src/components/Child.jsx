import React from "react"


//when count state chenged in MemoComponent.jsx  but child.jsx render again and again becuse child is part of MemoComponent 
//so that why solve this React.meomo used 

function Child({ name, sayHelloFn }) {
   console.log("Child Render")
   return (
      <div>
         <button>
            {name}
         </button>
         <h1>
            {sayHelloFn()}
         </h1>
      </div>
   )
}

export default React.memo(Child)  // memorize function memo will not help if function sayHelloFn called from 
//MemoComponent so useCallback need to used in MemoComponent  React.memo only help when only data as props to child not function 
//beacuse without useCallback function crate as new function and rerender again and again 
