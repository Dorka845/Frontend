import { useState } from 'react'
import './App.css'

import { lekerdez } from './data'
import Butorok from './components/Butorok'
import UjButor from './components/UjButor'

function App() {
  const [butorok, setButor] = useState(lekerdez())

  return (
    <>
      <section>
        <table>
          <tbody>
            <tr>
              <td>
                <Butorok butorok={butorok} setButor={setButor}/>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section>
        <table>
          <tbody>
            <tr>
              <td>
                <UjButor butorok={butorok} setButor={setButor}/>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}

export default App
