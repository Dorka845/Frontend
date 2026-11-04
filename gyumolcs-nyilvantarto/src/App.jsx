import { useState } from 'react'
import './App.css'
import Gyumolcsok from './components/Gyumolcsok'
import UjGyumolcs from './components/UjGyumolcs'
import { listazgyumi } from './data'

function App() {
  const [gyumolcsok, setGyumolcsok] = useState(listazgyumi())

  return (
      <>
        <header>
          <h1>Gyümölcs nyilvántartó</h1>
        </header>
        <main>
          <section style={{width: "60%"}}>
            <h2>Gyümölcsök listája</h2>
            <div id="autok">
              <Gyumolcsok gyumolcsok={gyumolcsok} setGyumolcsok={setGyumolcsok} />
            </div>
          </section>
          <section>
            <h2>Új gyümölcs felvétele</h2>
            <div id="uj-autok">
              <UjGyumolcs gyumolcsok={gyumolcsok} setGyumolcsok={setGyumolcsok} />
            </div>
          </section>
        </main>
      </>   
    )
  }
  
  export default App
