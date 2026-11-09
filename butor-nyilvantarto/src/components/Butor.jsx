export default function Butor({fajta, szin, ar, onTorol}){
    return(
        <div className="butorok">
            <p>Fajta: {fajta}</p>
            <p>Szín: {szin}</p>
            <p>Ár: {ar} Ft</p>
            <button onClick={onTorol} id="gomb1">Törlés</button>
        </div>
    )
}