import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Movie from './components/Movie'
import Watchlist from './components/Watchlist'
import { MovieContext } from './components/MovieContext'


function App() {

  const [watchList, setWatchList] = useState([]);

  function handleAddtoWatchList(movieObject) {
    let updateWatchList = [...watchList, movieObject]
    setWatchList(updateWatchList);
    localStorage.setItem('wlmovies', JSON.stringify(updateWatchList));

  }

  useEffect(() => {
    const movies = localStorage.getItem("wlmovies");
    setWatchList(JSON.parse(movies) || []);
  }, [])

  return (
    <>
      <MovieContext.Provider value={{ watchList, setWatchList, handleAddtoWatchList }}>
        <div>
          <BrowserRouter>
            <div className='bg-black'>
              <Navbar />
            </div>
            <Routes>

              <Route path='/' element={<Movie />} />
              <Route path='/watchlist' element={<Watchlist />} />

            </Routes>
          </BrowserRouter>
        </div>
      </MovieContext.Provider>
    </>
  )
}

export default App
