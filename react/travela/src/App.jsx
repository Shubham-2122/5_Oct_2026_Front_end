import React from 'react'
import Home from './website/Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './website/Pages/About'
import Services from './website/Pages/Services'
import Blog from './website/Pages/Blog'
import Packages from './website/Pages/Packages'
import Contact from './website/Pages/Contact'
import Gallery from './website/Pages/Gallery'
import Tour from './website/Pages/Tour'
import Destination from './website/Pages/Destination'
import Bookings from './website/Pages/Bookings'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/service' element={<Services />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/package' element={<Packages />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/tour' element={<Tour />} />
          <Route path='/desti' element={<Destination />} />
           <Route path='/book' element={<Bookings />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App