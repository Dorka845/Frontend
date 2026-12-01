import { useEffect, useState } from 'react'
import './App.css'

import Autok from './components/Autok'
import UjAuto from './components/UjAuto'
import { listaz } from './api'

function App() {
  const [autok, setAutok] = useState([]);
  const [betolt, setBetolt] = useState(true);
  const [hiba, setHiba] = useState(null);

  // Induláskor lekérjük az autókat a backendről
  useEffect(() => {
    listaz()
      .then(setAutok)
      .catch((error) => setHiba(error.message))
      .finally(() => setBetolt(false));
  }, []);

  return (
    <>
      <header>
        <h1>Autó nyilvántartó</h1>
      </header>
      <main>
        <section style={{width: "60%"}}>
          <h2>Autók listája</h2>
          {hiba && <p className="hiba">{hiba}</p>}
          {betolt && <p>Betöltés...</p>}
          {!betolt && !hiba && autok.length === 0 && <p>Nincs még autó a nyilvántartásban.</p>}
          <div id="autok">
            <Autok autok={autok} setAutok={setAutok} setHiba={setHiba} />
          </div>
        </section>
        <section>
          <h2>Új autó felvétele</h2>
          <div id="uj-autok">
            <UjAuto setAutok={setAutok} />
          </div>
        </section>
      </main>
    </>
  )
}

export default App
