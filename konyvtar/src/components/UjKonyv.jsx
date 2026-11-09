import { hozzaad, lekerdez } from "../data";

export default function ujKonyv({setKonyv}){
    function onSave(){
        const szerzo = document.getElementById("form-szerzo").value

        hozzaad({szerzo: szerzo})

        setKonyv(lekerdez())
    }

    return(
        <form>
            <td>
                <input type="text" id="form-szerzo"></input>
            </td>
            <button type="button" onClick={onSave}>Mentes</button>
        </form>
    )
}