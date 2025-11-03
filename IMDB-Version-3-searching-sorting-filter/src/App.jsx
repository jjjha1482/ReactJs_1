import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Movie from './components/Movie'
import Watchlist from './components/Watchlist'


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
      <div>
        <BrowserRouter>
          <div className='bg-black'>
            <Navbar />
          </div>
          <Routes>
            <Route path='/' element={<Movie handleAddtoWatchList={handleAddtoWatchList} watchList={watchList} />} />
            <Route path='/watchlist' element={<Watchlist watchList={watchList} setWatchList={setWatchList} />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
