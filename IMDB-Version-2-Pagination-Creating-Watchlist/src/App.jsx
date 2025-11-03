import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Movie from './components/Movie'
import Watchlist from './components/Watchlist'


function App() {


  return (
    <>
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
    </>
  )
}

export default App
