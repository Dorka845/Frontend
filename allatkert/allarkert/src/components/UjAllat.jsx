import { useState } from "react"

const currentDate = new Date().getFullYear();

const URES_ALLAT = {
  nev: "",
  faj: "",
  erkezes: currentDate,
  hely: "",
  gondozo: ""
};

export default function UjAllat(){
    const [inputAllat, setInputAllat] = useState(URES_ALLAT)
    const [mentes, setMentes] = useState(false);

    async function onSave(event) {
        event.preventDefault();

        const response = await fetch("http://localhost:5000/allatok",{
        method: "POST",
        header: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(inputAllat)
        })

        if(response.ok)

        setMentes(true);
    }

    function inputsChange(inputTarget, inputValue){
    setInputAllat(prevInput=>{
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
                    <td>Új állat neve:</td>
                    <td>
                        <input
                            type="text"
                            id="input-nev"
                            required
                            value={inputAllat.nev}
                            onChange={(event)=>inputsChange('nev', event.target.value)}
                        />
                    </td>
                </tr>
                <tr>
                    <td>Faja az állatnak:</td>
                    <td>
                        <input
                            type="text"
                            id="input-faj"
                            required
                            value={inputAllat.faj}
                            onChange={(event)=>inputsChange('faj', event.target.value)}
                        />
                    </td>
                </tr>
                <tr>
                    <td>Érkezés dátuma:</td>
                    <td>
                        <input
                            type="number"
                            id="input-erkezes"
                            required
                            value={inputAllat.erkezes}
                            onChange={(event)=>inputsChange('erkezes', event.target.value)}
                        />
                    </td>
                </tr>
                <tr>
                    <td>Helye az állatkertben:</td>
                    <td>
                        <input
                            type="text"
                            id="input-hely"
                            required
                            value={inputAllat.hely}
                            onChange={(event)=>inputsChange('hely', event.target.value)}
                        />
                    </td>
                </tr>
                <tr>
                    <td>Gondozója:</td>
                    <td>
                        <input
                            id="input-gondozo"
                            required
                            value={inputAllat.gondozo}
                            onChange={(event)=>inputsChange('gondozo', event.target.value)}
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
    </form>
    )
}