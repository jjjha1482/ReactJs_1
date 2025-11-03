import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import MovieCard from "./MovieCard";
import axios from "axios";
import Pagination from "./Pagination";

//https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1

function movie({ handleAddtoWatchList, watchList }) {
   const [movies, setMovies] = useState([]);
   const [page, setPage] = useState(1);
   const [maxPage, setMaxPage] = useState(null);

   function pageNext() {
      if (page < maxPage) {
         setPage(page + 1);
      }
   }

   function pagePrevious() {
      if (page > 1) {
         setPage(page - 1)
      }
   }

   useEffect(() => {
      (async () => {
         try {
            const response = await axios.get(
               `https://api.themoviedb.org/3/movie/now_playing?api_key=c51f5b467b6cac9f7924e3ad297b631d&language=en-US&page=${page}`
            );
            setMovies(response.data.results);
            setMaxPage(response.data.total_pages)
         } catch (error) {
            console.error("Error fetching movies:", error);
         }
      })();
   }, [page]);

   return (
      <>
         <Banner />
         <div>
            <h1 className="text-2xl font-bold text-center m-5">Trending Movies</h1>
         </div>
         <div className="flex flex-wrap gap-8 m-8">
            {
               movies && movies.map((movie) => (
                  <MovieCard key={movie.id} movieObject={movie}
                     handleAddtoWatchList={handleAddtoWatchList}
                     watchList={watchList} />
               ))
            }
         </div>
         <Pagination prevFn={pagePrevious} nextFn={pageNext} pageNo={page} />
      </>
   )
}

export default movie;