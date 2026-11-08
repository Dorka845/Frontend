let KONYV = [
    {
        leltari_szam: 1,
        szerzo: "Petofi Sandor",
        cim: "Reszket a bokor mert",
        kiadas_eve: 1835,
        keszleten: true
    },
    {
        leltari_szam: 2,
        szerzo: "Petofi Sandor",
        cim: "Reszket a bokor mert",
        kiadas_eve: 1835,
        keszleten: true
    },
    {
        leltari_szam: 3,
        szerzo: "Petofi Sandor",
        cim: "Reszket a bokor mert",
        kiadas_eve: 1835,
        keszleten: true
    }
]

export function lekerdez(){
    return KONYV;
}

export function hozzaad(ujKonyv){
    const ujId = KONYV.length > 0 ? Math.max(...KONYV.map(a => a.id)) +1 : 1
    return [...KONYV, {...ujKonyv, leltari_szam: ujId}]
}

export function torol(leltari_szam){
    KONYV = KONYV.filter(a=> a.leltari_szam != leltari_szam)
}