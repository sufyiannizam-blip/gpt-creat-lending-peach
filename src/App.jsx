import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navber from './components/navbar/Navber'
import Hero from './components/hero/Hero'
import Footres from './components/footres/Footres'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navber />
      <Hero />
      <Footres />
    </>
  )
}

export default App
