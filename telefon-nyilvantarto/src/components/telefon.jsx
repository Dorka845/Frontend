export default function Telefon({ id, tipus, gyartasi_ev, akkumulator_kapacitas, onTorles }){
    return(
        <div className="Telefon">
            <p>ID: {id}</p>
            <p>Tipus: {tipus}</p>
            <p>Gyartasi ev: {gyartasi_ev}</p>
            <p>Akkumulator kapacitas: {akkumulator_kapacitas}</p>
            <button onClick={onTorles}>Torles</button>
        </div>
    )
}
