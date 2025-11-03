import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import Contact from './Components/Contact';
import About from './Components/About';
import Home from './Components/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
         {/*
          <Home />
          <About />
          <Contact />*/}
          <Route path='/' element={<Home/>}   />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
