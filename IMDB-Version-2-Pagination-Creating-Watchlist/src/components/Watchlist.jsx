import React from "react";

function Watchlist() {
   return (<div>
      {/*Search Bar*/}
      <div className="flex justify-center my-10">
         <input placeholder="Search Movies" className="h-[3rem] w-[18rem] bg-gray-200 px-4 outline-none border border-slate-600" type="text" />
      </div>

      <div className="m-8">
         <table className="w-full text-center">
            <thead className="border border-gray-900 bg-gray-300">
               <th>Poster</th>
               <th>Name</th>
               <th>Ratings</th>
               <th>Popularity</th>
               <th>Genre</th>
               <th>Delete Moveis</th>
            </thead>
            <tbody>
               <tr>
                  <td ><img className="h-[6rem] w-[10rem] m-4" src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Phoenicopterus_ruber_in_S%C3%A3o_Paulo_Zoo.jpg" /></td>
                  <td>Flamingo</td>
                  <td>7.8</td>
                  <td>141</td>
                  <td>Bird</td>
                  <td style={{ color: "red" }}>Delete</td>
               </tr>
               <tr>
                  <td ><img className="h-[6rem] w-[10rem] m-4" src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Phoenicopterus_ruber_in_S%C3%A3o_Paulo_Zoo.jpg" /></td>
                  <td>Flamingo</td>
                  <td>7.8</td>
                  <td>141</td>
                  <td>Bird</td>
                  <td style={{ color: "red" }}>Delete</td>
               </tr>

            </tbody>
         </table>
      </div>
   </div>

   )
}

export default Watchlist;