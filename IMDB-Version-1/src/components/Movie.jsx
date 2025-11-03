import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import MovieCard from "./MovieCard";
import axios from "axios";

//https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1

function movie() {
   const [movies, setMovies] = useState([]);

   useEffect(() => {
      (async () => {
         try {
            const response = await axios.get(
               `https://api.themoviedb.org/3/movie/now_playing?api_key=c51f5b467b6cac9f7924e3ad297b631d&language=en-US&page=1`
            );
            setMovies(response.data.results);
         } catch (error) {
            console.error("Error fetching movies:", error);
         }
      })();
   }, []);

   console.log(movies)
   return (
      <>
         <Banner />
         <div>
            <h1 className="text-2xl font-bold text-center m-5">Trending Movies</h1>
         </div>
         <div className="flex flex-wrap gap-8 m-8">
            {
               movies && movies.map((movie) => (
                  //<MovieCard movieTitle={movie.title} />
                  <MovieCard movie={movie} />
               ))
            }
         </div>
      </>
   )
}

export default movie;