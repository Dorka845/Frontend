import Termek from "./Termek";

export default function Termekek({termekek, onTorol}){
    return(
        <div>
            <h2>Termékek</h2>

            {termekek.map(termek=>(
                <Termek
                    key={termek.id}
                    termek={termek}
                    onTorol={onTorol}
                />
            ))}
        </div>
    )
}