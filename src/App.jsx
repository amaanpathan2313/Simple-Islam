import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NoorQuranApp from './components/NoorQuranApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <NoorQuranApp/>
    </>
  )
}

export default App
