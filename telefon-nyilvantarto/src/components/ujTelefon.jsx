import { useState } from 'react'
import { felvesz, listaz } from "../data"

export default function UjTelefon({ setTelefon }) {
    const [ujTelefon, setUjTelefon] = useState({
        tipus: '',
        gyartasi_ev: '',
        akkumulator_kapacitas: ''
    })

    function handleInputChange(event) {
        const { name, value } = event.target
        setUjTelefon((elozo) => ({
            ...elozo,
            [name]: value
        }))
    }

    function onSave() {
        felvesz({
            tipus: ujTelefon.tipus,
            gyartasi_ev: Number(ujTelefon.gyartasi_ev),
            akkumulator_kapacitas: Number(ujTelefon.akkumulator_kapacitas)
        })

        setTelefon(listaz())
        setUjTelefon({
            tipus: '',
            gyartasi_ev: '',
            akkumulator_kapacitas: ''
        })
    }

    return (
        <form>
            <table>
                <tbody>
                    <tr>
                        <td>Tipus</td>
                        <td>
                            <input
                                type="text"
                                name="tipus"
                                value={ujTelefon.tipus}
                                onChange={handleInputChange}
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>Gyartasi ev</td>
                        <td>
                            <input
                                type="number"
                                name="gyartasi_ev"
                                min="1980"
                                value={ujTelefon.gyartasi_ev}
                                onChange={handleInputChange}
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>Akkumulator kapacitas</td>
                        <td>
                            <input
                                type="number"
                                name="akkumulator_kapacitas"
                                min="1"
                                value={ujTelefon.akkumulator_kapacitas}
                                onChange={handleInputChange}
                            />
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