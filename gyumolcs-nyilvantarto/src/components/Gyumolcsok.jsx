import Gyumolcs from "./Gyumolcs";
import { torol, listazgyumi } from "../data";

export default function Gyumolcsok({gyumolcsok, setGyumolcsok}){
    function handleTorles(nev){
        // 1.: az eredeti tömbből törlök
        torol(nev);
        // 2.: frissítem a state-et!
        setGyumolcsok(listazgyumi());
    }

    return (
        gyumolcsok.map( a => <Gyumolcs key={a.nev} {...a} onTorles={ () => handleTorles(a.nev) } /> ) 
    );
}