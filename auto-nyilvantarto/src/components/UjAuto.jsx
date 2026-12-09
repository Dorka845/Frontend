import { useState } from "react";

const currentYear = new Date().getFullYear();

const URES_AUTO = {
  rendszam: "",
  evjarat: currentYear,
  fogyasztas: 5.0
};

function validateForm(values){
  const {rendszam, evjarat, fogyasztas} = values;
  if(!rendszam || !evjarat || !fogyasztas){
    return {hiba: 'Minden mező kitöltése kötelező!'};
  }

  const errors = {};
  const trimmedRendszam = rendszam.trim();
  const rendszamPattern = /^[A-Z]{3,4}-[0-9]{3}$/i;

  if(trimmedRendszam.length === 0){
    errors.rendszam = 'A rendszám nem lehet üres!';
  } else if(!rendszamPattern.test(trimmedRendszam)){
    errors.rendszam = 'A rendszám csak AAA-999 vagy AAAA-999 formátumú lehet!';
  }

  const trimmedEvjarat = Number(evjarat);
  if(!Number.isInteger(trimmedEvjarat) || trimmedEvjarat < 1960 || trimmedEvjarat > currentYear){
    errors.evjarat = `Az évjárat 1960 és ${currentYear} közötti egész szám legyen!`;
  }

  const trimmedFogyasztas = Number(String(fogyasztas).replace(',', '.'));
  if(!Number.isFinite(trimmedFogyasztas) || trimmedFogyasztas <= 2.0 || trimmedFogyasztas > 30.0){
    errors.fogyasztas = 'A fogyasztás 2.0 és 30.0 liter közötti szám legyen!';
  }

  return errors;
}

export default function UjAuto() {
  const [inputAuto, setInputAuto] = useState(URES_AUTO);
  const [hiba, setHiba] = useState(null);
  const [mentes, setMentes] = useState(false);

  async function onSave(event) {
    event.preventDefault();

    const response = await fetch("http://localhost:3000/autok",{
      method: "POST",
      header: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(inputAuto)
    })

    if(response.ok){
      //frissitjuk a frontendet
    }

    const errors = validateForm(inputAuto);
    if(errors.hiba){
      setHiba(errors.hiba);
      return;
    }
    if(errors.rendszam){
      setHiba(errors.rendszam);
      return;
    }
    if(errors.evjarat){
      setHiba(errors.evjarat);
      return;
    }
    if(errors.fogyasztas){
      setHiba(errors.fogyasztas);
      return;
    }

    setMentes(true);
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
    </form>
  );
}
