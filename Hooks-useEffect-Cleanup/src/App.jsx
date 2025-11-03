// import { useState } from 'react'
// import Timer from './components/Timer'
// // import './App.css'

// function App() {
//   const [showTimer, setShowTimer] = useState(false)

//   return (
//     <>
//       <div style={{ textAlign: "center", marginTop: "50px" }}>
//         <button onClick={() => setShowTimer((prev) => !prev)}>   {/*  previous showTimer value change true then false,flase then true*/}
//           {showTimer ? "Stop Timer" : "Start Timer"}
//         </button>
//         {showTimer && <Timer />}
//       </div>
//     </>
//   )
// }

// export default App

//Example 2 
import { useState } from 'react'
import MouseTracker from '../../Hooks-useEffect-Cleanup/src/MouseTracker'

function App() {
  const [track, setTrack] = useState("x")

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={() => setTrack(track === "x" ? "Y" : "x")}>
        Toggle Tracking ({track === "x" ? "Y" : "x"})
      </button>
      <MouseTracker track={track} />
    </div >
  )
}

export default App
