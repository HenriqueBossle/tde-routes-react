import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './Pages/Home'
import Sobre from './Pages/Sobre'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Contato from './Pages/Contato'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/contato" element={<Contato />}/>
          <Route path="/sobre" element={<Sobre/>}/>

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
