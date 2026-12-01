import { useState } from "react";
import { felvesz } from "../api";

const URES_AUTO = {
  rendszam: "",
  evjarat: 2026,
  fogyasztas: 5.0
};

export default function UjAuto({setAutok}) {
  const [inputAuto, setInputAuto] = useState(URES_AUTO);
  const [uzenet, setUzenet] = useState(null);
  const [hiba, setHiba] = useState(null);
  const [mentes, setMentes] = useState(false);

  async function onSave(event) {
    event.preventDefault();
    setUzenet(null);
    setHiba(null);
    setMentes(true);

    try {
      const frissAutok = await felvesz({
        rendszam: inputAuto.rendszam.trim(),
        evjarat: Number(inputAuto.evjarat),
        fogyasztas: Number(String(inputAuto.fogyasztas).replace(",", ".")),
      });
      setAutok(frissAutok);
      setInputAuto(URES_AUTO);
      setUzenet("Autó felvéve!");
    } catch (error) {
      setHiba(error.message);
    } finally {
      setMentes(false);
    }
  }

  function inputsChange(inputTarget, inputValue){
    setInputAuto(prevInput=>{
      return{
        ...prevInput,
        [inputTarget]: inputValue
      }
    });
  }

  return (
    <form onSubmit={onSave}>
      <table>
        <tbody>
          <tr>
            <td>Rendszám:</td>
            <td>
              <input
                type="text"
                id="input-rendszam"
                required
                value={inputAuto.rendszam}
                onChange={(event)=>inputsChange('rendszam', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Évjárat:</td>
            <td>
              <input
                type="number"
                id="input-evjarat"
                min="1900"
                step="1"
                required
                value={inputAuto.evjarat}
                onChange={(event)=>inputsChange('evjarat', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Fogyasztás:</td>
            <td>
              <input
                type="number"
                id="input-fogyasztas"
                step="0.1"
                min="0.1"
                required
                value={inputAuto.fogyasztas}
                onChange={(event)=>inputsChange('fogyasztas', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <button type="submit" disabled={mentes}>
                {mentes ? "Mentés..." : "Mentés"}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      {hiba && <p className="hiba">{hiba}</p>}
      {uzenet && <p className="siker">{uzenet}</p>}
    </form>
  );
}
