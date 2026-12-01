import Auto from "./Auto";
import { torol } from "../api";

export default function Autok({autok, setAutok, setHiba}){
    async function handleTorles(rendszam){
        try {
            // A backend a törlés utáni friss listát adja vissza
            const frissAutok = await torol(rendszam);
            setAutok(frissAutok);
            setHiba(null);
        } catch (error) {
            setHiba(error.message);
        }
    }

    return (
        autok.map( a => <Auto key={a.rendszam} {...a} onTorles={ () => handleTorles(a.rendszam) } /> )
    );
}
