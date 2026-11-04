import { useState } from "react";

export default function UjTermek({ onHozzaad }) {
    const [nev, setNev] = useState("");
    const [ar, setAr] = useState("");
    const [kaloria, setKaloria] = useState("");

    function mentes(e) {
        e.preventDefault();

        const ujTermek = {
            termeknev: nev.trim(),
            ar: Number(ar),
            kaloria: Number(kaloria),
        };

        if (!ujTermek.termeknev) return;

        onHozzaad(ujTermek);

        setNev("");
        setAr("");
        setKaloria("");
    }

    return (
        <div>
            <h2>Új termék hozzáadása</h2>

            <form onSubmit={mentes}>
                <label>Termék neve:</label>
                <input
                    type="text"
                    value={nev}
                    onChange={e => setNev(e.target.value)}
                    required
                />

                <label>Ár:</label>
                <input
                    type="number"
                    value={ar}
                    onChange={e => setAr(e.target.value)}
                    min="0"
                    required
                />

                <label>Kalória:</label>
                <input
                    type="number"
                    value={kaloria}
                    onChange={e => setKaloria(e.target.value)}
                    min="0"
                    required
                />

                <button type="submit">Mentés</button>
            </form>
        </div>
    );
}