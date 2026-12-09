# Autó nyilvántartó

React (Vite) frontend + Express backend, JSON fájlos adattárolással (`backend/data/autok.json`).

## Indítás

Két terminál kell:

```bash
# 1. backend (http://localhost:3000)
cd backend
npm install
npm start          # vagy: npm run dev (automatikus újraindítás mentéskor)

# 2. frontend (http://localhost:5173)
npm install
npm run dev
```

Ha a backend más címen fut, hozz létre egy `.env` fájlt a projekt gyökerében:
`VITE_API_URL=http://localhost:4000`

## API

| Metódus | Útvonal | Leírás |
|---|---|---|
| GET | `/autok` | Összes autó → `{ autok }` |
| GET | `/autok/:rendszam` | Egy autó → `{ auto }` |
| POST | `/autok` (vagy `/uj-autok`) | Új autó, törzs: `{ "auto": { rendszam, evjarat, fogyasztas } }` |
| PUT | `/autok/:rendszam` | Módosítás, törzs: `{ "auto": { evjarat, fogyasztas } }` |
| DELETE | `/autok/:rendszam` | Törlés |

A módosító végpontok a friss teljes listát adják vissza (`{ message, autok }`).
Hibánál `{ message }` jön: 400 (hibás adat), 404 (nincs ilyen autó), 409 (már létező rendszám).

Validálás: a rendszám kötelező és nagybetűsítve tárolódik, az évjárat 1900 és jövő év közötti egész,
a fogyasztás 0 és 50 közötti szám (tizedesvessző is elfogadott).
