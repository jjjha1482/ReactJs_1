import React from "react";
import Child1 from "./Child1"
import Child2 from "./Child2";
import { useContext } from "react";
import { ParkContext } from "./ParkContext";

function Parent1() {

   const data = useContext(ParkContext);

   return (
      <>
         <div className="parent">
            Parent1 RollerCoaster:{data.ticketForRollerCoaster()} MerryGoRound:{data.ticketForMerryGoRound()}
         </div>
         <Child1 />
         <Child2 />
      </>
   );
}

export default Parent1;