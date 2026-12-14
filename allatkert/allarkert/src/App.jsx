import { useState, useEffect } from 'react'
import './App.css'

import Allatok from './components/Allatok'
import UjAllat from './components/UjAllat'
import { listaz } from './api'

function App() {
  const [allat, setAllat] = useState(0)
  const [betolt, setBetolt] = useState(true);
  const [hiba, setHiba] = useState(null);

  useEffect(() => {
    listaz()
      .then(setAllat)
      .catch((error) => setHiba(error.message))
      .finally(() => setBetolt(false));
  }, []);

  return (
    <>
      <header>
        <h1>Állatkertünk jelenlegi lakói</h1>
      </header>
      <main>
        <section style={{width: "60%"}}>
          <h2>Autók listája</h2>
          {hiba && <p className="hiba">{hiba}</p>}
          {betolt && <p>Betöltés...</p>}
          {!betolt && !hiba && allat.length === 0 && <p>Nincs még az állatkert rendszerében.</p>}
          <div id="autok">
            <Allatok allat={allat} setAllat={setAllat} setHiba={setHiba} />
          </div>
        </section>
        <section>
          <h2>Új autó felvétele</h2>
          <div id="uj-autok">
            <UjAllat setAllat={setAllat} />
          </div>
        </section>
      </main>
    </>
  )
}

export default App
