import { useState } from 'react'
import './App.css'

import Konyvek from './components/Konyvek'
import ujKonyv from './components/UjKonyv'
import { lekerdez } from './data'

function App() {
  const [konyvek, setKonyv] = useState(lekerdez())

  return (
    <>
      <Konyvek konyvek={konyvek} setKonyv={setKonyv}/>
      <ujKonyv konyvek={konyvek} setKonyv={setKonyv}/>
    </>
  )
}

export default App
