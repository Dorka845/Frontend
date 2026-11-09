import Telefon from "./telefon";
import {listaz, torol} from "../data"

export default function Telefonok({ telefonok, setTelefon }){
    function handleTorles(id){
        torol(id);
        setTelefon(listaz())
    }

    return(
        telefonok.map(a => <Telefon key={a.id} {...a} onTorles={()=>handleTorles(a.id)} />)
    )
}
