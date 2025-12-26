import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Hero from './components/hero';
import SpeechTo from './components/speechTo';
import SignTo from './components/signTo';


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/speech-to-sign" element={<SpeechTo />} />
        <Route path="/sign-to-speech" element={<SignTo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
