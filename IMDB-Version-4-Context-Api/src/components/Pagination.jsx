import React from "react";

function Pagination({ nextFn, prevFn, pageNo }) {
   return (
      <div className="w-full flex justify-center bg-gray-400 h-[50px] items-center p-4">
         <div className="px-8" onClick={prevFn}><i className="fa-solid fa-arrow-left"></i></div>   {/*left Button*/}
         <div>{pageNo}</div>
         <div className="px-8" onClick={nextFn}><i className="fa-solid fa-arrow-right"></i></div>   {/*right Button*/}
      </div>
   )
}


export default Pagination;