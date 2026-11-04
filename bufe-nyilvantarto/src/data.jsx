let TERMEKEK = [
    {
        id: 1,
        termeknev: "szendvics",
        ar: 800,
        kaloria: 550
    },
    {
        id: 2,
        termeknev: "hamburger",
        ar: 1200,
        kaloria: 700
    },
    {
        id: 3,
        termeknev: "coca-cola",
        ar: 250,
        kaloria: 25
    },
    {
        id: 4,
        termeknev: "viz",
        ar: 100,
        kaloria: 0
    }
]

export function lekerdez(){
    return [...TERMEKEK];
}

export function felvesz(ujTermek){
    const nextId = TERMEKEK.length
        ? Math.max(...TERMEKEK.map(t => t.id)) + 1
        : 1;

    TERMEKEK.push({ ...ujTermek, id: nextId });
}

export function torol(id){
    TERMEKEK = TERMEKEK.filter(t=>t.id !== id);
}