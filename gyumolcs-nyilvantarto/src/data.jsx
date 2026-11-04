let GYUMOLCSOK = [
    {
        nev: "alma",
        rost: 4,
        cukor: 6
    },
    {
        nev: "körte",
        rost: 4,
        cukor: 6
    },
    {
        nev: "banán",
        rost: 4,
        cukor: 6
    }
]

export function listazgyumi(){
    return GYUMOLCSOK;
}

export function felvesz(ujgyumi){
    if(GYUMOLCSOK.find(a=>a.name == ujgyumi.nev))
        return;

    GYUMOLCSOK=[...GYUMOLCSOK, ujgyumi]
}

export function torol(gyumolcsnev){
    GYUMOLCSOK = GYUMOLCSOK.filter(a=>a.nev != gyumolcsnev)
}