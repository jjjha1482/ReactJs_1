import React from "react";
import useToggle from './components/useToggle'
// import Memo from './components/Memo'
// import MemoComponent from './components/MemoComponent'
// import Ref from './components/Ref'


function App() {
  const [isOn, toggleIsOn] = useToggle(false);

  return (
    <>
      {/*<MemoComponent />*/}
      {/*<Memo />*/}
      {/*<Ref />*/}

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>{isOn ? "The Light is ON 💡" : "The Light is OFF 🌑"}</h1>
        <button onClick={toggleIsOn}>
          {isOn ? "Turn Off" : "Turn On"}
        </button>
      </div>
    </>
  )
}

export default App

//React.memo()
//useCallback Hook
//useMemo hook
//useRef Hook
//machine coding ->  custome hook (our own hook)