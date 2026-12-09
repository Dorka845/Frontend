import { createContext, useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

//1.
const AutoContext = createContext(null);

//2.
export const AutoProvider = ({ children }) => {
  const [autok, setAutok] = useState([]);

  useEffect(() => {
    async function getAutok() {
      const response = await fetch("http://localhost:3000/autok");
      const data = await response.json();
      setAutok(data.autok);
    }
    getAutok();
  }, []);

  return (
    <AutoContext.Provider value={{ autok, setAutok }}>
      {children}
    </AutoContext.Provider>
  )
};

//3. sajat hook
export const useAuto = ()=>{
    const context = useContext(AutoContext);
    return context;
}
