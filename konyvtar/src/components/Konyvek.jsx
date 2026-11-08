import Konyv from "./Konyv";
import {lekerdez, torol} from "../data"

export default function Konyvek({konyvek, setKonyvek}){
    function handleTorles(id){
        torol(id),
        setKonyvek(lekerdez())
    }

    return (
        konyvek.map(a => <Konyv key={a.id} {...a} onTorol={()=> handleTorles(id)}></Konyv>))
}