import { lekerdez, beszur } from "../data";

export default function UjButor({setButor}){
    function onSave(){
        const fajta = document.getElementById("input-fajta").value;
        const szin = document.getElementById("input-szin").value;
        const ar = document.getElementById("input-ar").value*1;

        beszur({
            fajta: fajta,
            szin: szin,
            ar: ar
        })

        setButor(lekerdez());
    }

    return (
        <div className="ujbutorok">
            <tbody>
                <tr>
                    <td>Fajta:</td>
                    <td>
                        <input type="text" id="input-fajta"></input>
                    </td>
                </tr>
                <tr>
                    <td>Szín:</td>
                    <td>
                        <input type="text" id="input-szin"></input>
                    </td>
                </tr>
                <tr>
                    <td>Ár:</td>
                    <td>
                        <input type="text" id="input-ar"></input>
                    </td>
                </tr>
                <tr>
                    <td>
                        <button onClick={onSave} id="gomb2">Mentés</button>
                    </td>
                </tr>
            </tbody>
        </div>
    )
}