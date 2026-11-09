import { useState } from 'react'
import './App.css'

import Telefonok from './components/telefonok'
import UjTelefon from './components/ujTelefon'
import {listaz} from "./data"

function App() {
  const [telefonok, setTelefon] = useState(listaz())

  return (
      <>
        <header>
          <h1>Telefon nyilvantarto</h1>
        </header>
        <main>
          <section>
            <h2>Telefonok listaja</h2>
            <div>
              <Telefonok telefonok={telefonok} setTelefon={setTelefon} />
            </div>
          </section>
          <section>
            <h2>Uj telefonok felvetele</h2>
            <div>
              <UjTelefon telefonok={telefonok} setTelefon={setTelefon} />
            </div>
          </section>
        </main>
      </>
  )
}

export default App
