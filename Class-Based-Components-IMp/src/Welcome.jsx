import React from "react";

//class component hooks will not work using constructor() then super()then  we need to initialize the state using this.state = {}
class Welcome extends React.Component {
   constructor() {
      super()

      this.state = { count: 0, showCount: true, text: 'scaler' }

   }


   render() {
      return (
         <div>
            <p>Count state:{this.state.count}</p>
            <p>text state:{this.state.text}</p>
            <button onClick={() => this.setState({ count: this.state.count + 1 })}>  {/*this is same as setState like useState Hook*/}
               Increment
            </button>
            <button onClick={() => this.setState({ text: "this.state.count + 1 " })}>  {/*this is same as setState like useState Hook*/}
               Text Change
            </button>
         </div >
      )
   }
}

export default Welcome;

