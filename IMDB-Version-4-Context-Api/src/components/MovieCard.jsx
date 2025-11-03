import React, { useContext } from "react";
import Watchlist from "./Watchlist";
import { MovieContext } from "./MovieContext";

function MovieCard({ movieObject }) {

   const { watchList, handleAddtoWatchList } = useContext(MovieContext)

   function doesContain() {
      for (let i = 0; i < watchList.length; i++) {
         if (watchList[i].id === movieObject.id) {
            return true;
         }
      }
      return false;
   }
   return (
      <>

         <div className="flex justify-evenly">
            <div className="h-[40vh] w-[180px] bg-cover bg-center rounded-2xl" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${movieObject.poster_path})` }}>
               {
                  doesContain() ?
                     (<div className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60">
                        &#10060;  {/* // code for cross */}
                     </div>) : (<div onClick={() => handleAddtoWatchList(movieObject)} className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60">
                        &#128525;  {/* code for emojis smile like from greekfromgeeks*/}
                     </div>)
               }

               <div className="text-white w-full text-center text-xl p-2 bg-gray-900/70 rounded-lg">
                  {movieObject.title}
               </div>
            </div>
         </div>
      </>
   )
}

export default MovieCard;