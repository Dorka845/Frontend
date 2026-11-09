let BUTOR = [
    {
        fajta: "asztal",
        szin: "barna",
        ar: 150000
    },
    {
        fajta: "szék",
        szin: "barna",
        ar: 45000
    },
    {
        fajta: "ágy",
        szin: "fekete",
        ar: 300000
    },
]

export function lekerdez(){
    return BUTOR;
}

export function beszur(ujButor){
    if(BUTOR.find(a=>a.fajta == ujButor.fajta))
        return

    BUTOR = [...BUTOR, ujButor]
}

export function torol(fajta){
    BUTOR = BUTOR.filter(a=>a.fajta != fajta)
}