export default function Konyv({leltari_szam, szerzo, cim, kiadas_eve, keszleten, onTorol}){
    return(
        <div>
            <p>Leltari szam: {leltari_szam}</p>
            <p>Szerzo: {szerzo}</p>
            <p>Cim: {cim}</p>
            <p>Kiadas eve: {kiadas_eve}</p>
            <p>Keszleten: {keszleten}</p>
            <button onClick={onTorol}>Torles</button>
        </div>
    )
}