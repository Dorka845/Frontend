let TELEFON = [
    {
        id: 1,
        tipus: "iPhone",
        gyartasi_ev: 2008,
        akkumulator_kapacitas: 80
    },
    {
        id: 2,
        tipus: "Samsung",
        gyartasi_ev: 2008,
        akkumulator_kapacitas: 80
    },
    {
        id: 3,
        tipus: "Nokia",
        gyartasi_ev: 2008,
        akkumulator_kapacitas: 80
    }
]

export function listaz(){
    return TELEFON;
}

export function felvesz(ujTelefon){
    const ujId = TELEFON.length > 0 ? Math.max(...TELEFON.map(a => a.id)) + 1 : 1
    TELEFON = [...TELEFON, { ...ujTelefon, id: ujId }]
}

export function torol(id){
    TELEFON = TELEFON.filter(a => a.id != id)
}