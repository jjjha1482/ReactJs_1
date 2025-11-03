import React, { useRef, useState } from "react"


function Ref() {
   const [input, setInput] = useState("");
   const inputRef = useRef(null);

   console.log(inputRef);
   function reset() {
      setInput("")
      inputRef.current.focus();
      inputRef.current.style.backgroundColor = "red";
      inputRef.current.style.color = "Yellow";
   }
   return (
      <div>
         <h1>useRef</h1>
         <input type="text"
            value={input}
            placeholder="Enter Input Info"
            onChange={(e) => setInput(e.target.value)}
            ref={inputRef} />
         <button onClick={reset}>Reset</button>
      </div>
   )
}

export default Ref;


//if trying to input data focus highlited on input field but clicked reset then focus change but i want focus on input after clicked reset so that's why we need to connect DOM but react not allowed directly to connect DOM that's why  useRef used. useRef help to connect any DOM property like (focus , backgroundColor etc.)