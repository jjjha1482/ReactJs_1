import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import Navbar from './components/NavBar';

/*creating app we can check in inspect -> network -> bundle.js
having all components when we are ate anyb link like home about insted of perticular page data
so for big project web app is take time to load called lazy loading that's why we need to do
code spliting {use dynamic imports}so only once we are at home only home page can go in bundle and about then only 
about in bundle so web become fats*/


function App() {
  return (
    <><BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
