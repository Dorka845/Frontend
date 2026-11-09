import Butor from "./Butor";
import { lekerdez, torol } from "../data";

export default function Butorok({butorok, setButor}){
    function handleTorles(fajta){
        torol(fajta);
        setButor(lekerdez())
    }

    return (
        butorok.map(a => <Butor key={a.fajta} {...a} onTorol={()=>{handleTorles(a.fajta)}}/>)
    )
}