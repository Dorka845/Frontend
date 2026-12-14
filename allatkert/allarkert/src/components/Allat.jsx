export default function Allat({nev, faj, gondozo, hely, erkezes, onTorles}){
    return (
        <div>
            <p>Új állat neve: {nev}</p>
            <p>Faja az állatnak: {faj}</p>
            <p>Érkezés dátuma: {erkezes}</p>
            <p>Helye az állatkertben: {hely}</p>
            <p>Gondozója: {gondozo}</p>
            <button onClick={onTorles}>Törlés</button>
        </div>
    )
}