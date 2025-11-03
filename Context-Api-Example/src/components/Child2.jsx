import React from 'react'
import { useContext } from "react";
import { ParkContext } from "./ParkContext";



function Child1() {

   const data = useContext(ParkContext);

   return (
      <div className='children'>Child2 {data.waterSlide} </div>
   )
}

export default Child1