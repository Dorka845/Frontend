import { useState } from 'react'
import './App.css'
import Termekek from './components/Termekek'
import UjTermek from './components/UjTermek'
import {lekerdez, felvesz, torol} from './data'

function App() {
  const [termekek, setTermekek] = useState(lekerdez)

  function ujTermekHozzaadasa(ujTermek){
    felvesz(ujTermek);
    setTermekek(lekerdez());
  }

  function termekTorlese(id){
    torol(id);
    setTermekek(lekerdez());
  }

  return (
    <>
      <section id="center">
        <div className="container">
          <h1>Büfé nyilvántartó</h1>
          <div className='bal'>
            <UjTermek onHozzaad={ujTermekHozzaadasa}/>
          </div>

          <div className='jobb'>
            <Termekek termekek={termekek} onTorol={termekTorlese}/>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
