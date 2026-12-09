import Auto from "./Auto";
import { useAuto } from "../AutoContext";

export default function Autok(){
  const {autok, setAutok} = useAuto();

  async function handleTorles(rendszam) {
    const response = await fetch("http://localhost:3000/autok", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({rendszam: rendszam})
    })

    if(response.ok){
        setAutok(prev =>{
            return prev.filter(a => a.rendszam != rendszam)
        })
    }
  }

  return (
    autok.length > 0 &&
    autok.map((a) => (
        <Auto
          key={a.rendszam}
          {...a}
          onTorles={() => handleTorles(a.rendszam)}
        />
      ))
  );
}
