import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './css/App.css'
import { Routes, Route } from 'react-router-dom'
import MovieCard from './components/MovieCard'
import Home from './pages/Home'
import Favorite from './pages/Favorite'
import Navbar from './components/Navbar'
import { MovieProvider } from './contexts/MovieContexts'
function App() {
  

  return (
    
    <main className='main-content'>
      
    <MovieProvider>
      <Navbar />
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path='Favorite' element={<Favorite /> }/>
    </Routes>
    </MovieProvider>
    </main>
    
  )
}






export default App


