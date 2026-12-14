import { createContext, useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

const AllatContext = createContext(null)

export const AllatProvider = ({children}) =>{
    const [allatok, setAllatok] = useState([])

    useEffect(()=>{
        async function getAllatok() {
            const response = await fetch("http://localhost:5000")
            const data = await response.json()
            setAllatok(data.allatok)
        }
        getAllatok()
    }, [])

    return(
        <AllatContext.Provider value={{allatok, setAllatok}}>
            {children}
        </AllatContext.Provider>
    )
}
export const useAllat = ()=>{
    const context = useContext(AllatContext)
    return context
}