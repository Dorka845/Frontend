import { useState } from "react";
import { felvesz, listaz } from "../data";

export default function UjAuto({setAutok}) {
  const [inputAuto, setInputAuto] = useState({
    rendszam: "",
    evjarat: 2026,
    fogyasztas: 5.0
  });

  async function onSave() {
    felvesz(inputAuto);
    setAutok(listaz());
    try {
    const response = await fetch("http://localhost:3000/uj-autok", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        auto: inputAuto,
      }),
    });

    if (!response.ok) {
      throw new Error("Az autó mentése sikertelen!");
    }

    const data = await response.json();
    setAutok(data.autok);
  } catch (error) {
    console.error(error);
  }
  }

  function inputsChange(inputTarget, inputValue){
    //console.log(`traget: ${inputTarget}, value: ${inputValue}`);
    setInputAuto(prevInput=>{
      return{
        ...prevInput,
        [inputTarget]: inputValue
      }
    });
  }

  return (
    <form>
      <table>
        <tbody>
          <tr>
            <td>Rendszám:</td>
            <td>
              <input
                type="text"
                id="input-rendszam"
                value={inputAuto.rendszam}
                onChange={(event)=>inputsChange('rendszam', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Évjárat:</td>
            <td>
              <input
                type="text"
                id="input-evjarat"
                min="1900"
                value={inputAuto.evjarat}
                onChange={(event)=>inputsChange('evjarat', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>Fogyasztás:</td>
            <td>
              <input
                type="text"
                id="input-fogyasztas"
                stop="0.1"
                min="0.1"
                value={inputAuto.fogyasztas}
                onChange={(event)=>inputsChange('fogyasztas', event.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <button type="button" onClick={onSave}>
                Mentés
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}
