import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (  
<header class="text-gray-700 bg-blue-300">
  <div class="container flex flex-wrap p-5 flex-col md:flex-row ">
    <a class="flex font-bold items-center text-black ml-3 text-2xl mb-4 md:mb-0">
      Xemmery
    </a>
    <nav class="md:ml-auto flex flex-wrap items-center justify-center">
      <Link to='/' class="mr-5 hover:text-black p-0.5 border rounded">Home</Link>
      <Link to='/gallery' class="mr-5 hover:text-black p-0.5 border rounded">Gallery</Link>
      <Link to='/contact' class="mr-5 hover:text-black p-0.5 border rounded">Contact</Link>
      <Link to='/about' class="mr-5 hover:text-black p-0.5  border rounded">About</Link>
    </nav>
   <Link to='/login'>
    <button class=" items-center bg-gray-200 py-1 px-3 focus:outline hover:bg-blue-400 rounded font-bold">
      LOGIN
      
    </button>
   </Link>
  </div>
</header>
  )
}

export default Navbar