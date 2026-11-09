import {felvesz, listaz} from "../data"

export default function UjTelefon({ setTelefon }){
    function onSave(){
        const tipus = document.getElementById("form-tipus").value
        const gyartasi_ev = document.getElementById("form-gyartas").value*1
        const akkumulator_kapacitas = document.getElementById("form-akk").value*1

        felvesz({
            tipus: tipus,
            gyartasi_ev: gyartasi_ev,
            akkumulator_kapacitas: akkumulator_kapacitas
        })

        setTelefon(listaz())
    }

    return(
        <form>
            <table>
                <tbody>
                    <tr>
                        <td>Tipus</td>
                        <td>
                            <input type="text" id="form-tipus"/>
                        </td>
                    </tr>
                    <tr>
                        <td>Gyartasi ev</td>
                        <td>
                            <input type="text" id="form-gyartas" min="1980"/>
                        </td>
                    </tr>
                    <tr>
                        <td>Akkumulator kapacitas</td>
                        <td>
                            <input type="text" id="form-akk" min="1"/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button type="button" onClick={onSave}>Mentes</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </form>
    )
}