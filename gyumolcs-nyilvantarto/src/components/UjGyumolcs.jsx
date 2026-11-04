import { useState } from "react";
import { felvesz, listazgyumi } from "../data";

export default function UjGyumolcs({ setGyumolcsok }) {
  const [nev, setNev] = useState("");
  const [rost, setRost] = useState("");
  const [cukor, setCukor] = useState("");

  function mentes(e) {
    e.preventDefault();

    const ujGyumolcs = {
      nev: nev.trim(),
      rost: Number(rost),
      cukor: Number(cukor),
    };

    if (!ujGyumolcs.nev) return;

    felvesz(ujGyumolcs);
    setGyumolcsok(listazgyumi());

    setNev("");
    setRost("");
    setCukor("");
  }

  return (
    <div>
      <h2>Új gyümölcs hozzáadása</h2>

      <form onSubmit={mentes}>
        <label>Gyümölcs neve:</label>
        <input
          type="text"
          value={nev}
          onChange={(e) => setNev(e.target.value)}
          required
        />

        <label>Rosttartalom:</label>
        <input
          type="number"
          value={rost}
          onChange={(e) => setRost(e.target.value)}
          min="0"
          required
        />

        <label>CukorTartalom:</label>
        <input
          type="number"
          value={cukor}
          onChange={(e) => setCukor(e.target.value)}
          min="0"
          required
        />

        <button type="submit">Mentés</button>
      </form>
    </div>
  );
}
