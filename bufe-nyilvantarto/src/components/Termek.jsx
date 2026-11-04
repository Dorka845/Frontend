export default function Termek({termek, onTorol}) {
    return(
        <div className="termek">
            <h3>{termek.termeknev}</h3>

            <p>Ár: {termek.ar} Ft</p>
            <p>Kalória: {termek.kaloria} kcal</p>

            <button onClick={()=>onTorol(termek.id)}>Törlés</button>
        </div>
    )
}