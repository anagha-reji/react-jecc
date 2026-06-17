import React from 'react'
import { Routes , Route , Link , BrowserRouter } from 'react-router-dom';
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'


const App = () => {
  return (
    <>
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/about" element={<About></About>} />
        <Route path="/contact" element={<Contact></Contact>} />
      </Routes>
    </BrowserRouter>
    </>
    )
}

export default App