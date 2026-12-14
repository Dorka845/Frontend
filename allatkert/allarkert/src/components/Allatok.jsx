import Allat from "./Allat.jsx"
import { useAllat } from "../AllatContext.jsx"

export default function Allatok(){
    const {allatok, setAllatok} = useAllat()

    async function handleTorles(nev) {
        const response = await fetch("http://localhost:5000/allatok", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({nev: nev})
        })

        if(response.ok){
            setAllatok(prev => {
                return prev.filter(a => a.nev != nev)
            })
        }
    }

    return (
        allatok.length > 0 &&
        allatok.map((a)=>{
            <Allat
                key={a.nev}
                {...a}
                onTorles={() => handleTorles(a.nev)}
            />
        })
    )
}