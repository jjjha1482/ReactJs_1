import React from "react";

function MovieCard({ movie }) {
   return (
      <div>

         <div className="flex justify-evenly">
            <div className="h-[40vh] w-[180px] bg-cover bg-center rounded-2xl" style={{ backgroundImage: 'url(https://fastly.picsum.photos/id/10/2500/1667.jpg?hmac=J04WWC_ebchx3WwzbM-Z4_KC_LeLBWr5LZMaAkWkF68)' }}>
               {movie.title}

            </div>
         </div>
      </div>
   )
}

export default MovieCard;