import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Gallery from './components/Gallery'
import Login from './components/Login'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}>About</Route>
        <Route path='/contact' element={<Contact/>}>Contact</Route>
        <Route path='/gallery' element={<Gallery/>}>Gallery</Route>
        <Route path='/login' element={<Login/>}>Login</Route>
      
      </Routes>
    </div>
  )
}

export default App
