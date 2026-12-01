import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';

// Az adatfájl útvonala a backend mappához képest, így bárhonnan indítható
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'autok.json');
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// ---------- Fájlkezelés ----------

async function beolvas() {
  try {
    const fileContent = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await ment([]);
      return [];
    }
    throw error;
  }
}

let irasLanc = Promise.resolve();
function ment(autok) {
  irasLanc = irasLanc.then(async () => {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(autok, null, 2));
  });
  return irasLanc;
}

// ---------- Validálás ----------

function normalizalRendszam(rendszam) {
  return String(rendszam ?? '').trim().toUpperCase();
}

function ellenoriz(adat) {
  if (!adat || typeof adat !== 'object') {
    return { hiba: 'Hiányzó autó adatok!' };
  }

  const rendszam = normalizalRendszam(adat.rendszam);
  const evjarat = Number(adat.evjarat);
  const fogyasztas = Number(String(adat.fogyasztas).replace(',', '.'));
  const maxEv = new Date().getFullYear() + 1;

  if (!rendszam) {
    return { hiba: 'A rendszám megadása kötelező!' };
  }
  if (!Number.isInteger(evjarat) || evjarat < 1900 || evjarat > maxEv) {
    return { hiba: `Az évjárat 1900 és ${maxEv} közötti egész szám legyen!` };
  }
  if (!Number.isFinite(fogyasztas) || fogyasztas <= 0 || fogyasztas > 50) {
    return { hiba: 'A fogyasztás 0 és 50 liter közötti szám legyen!' };
  }

  return { auto: { rendszam, evjarat, fogyasztas } };
}

// ---------- Végpontok ----------

// Összes autó lekérdezése
app.get('/autok', async (req, res) => {
  try {
    const autok = await beolvas();
    res.status(200).json({ autok });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült beolvasni az autókat.' });
  }
});

// Egy autó lekérdezése rendszám alapján
app.get('/autok/:rendszam', async (req, res) => {
  try {
    const rendszam = normalizalRendszam(req.params.rendszam);
    const autok = await beolvas();
    const auto = autok.find((a) => a.rendszam === rendszam);

    if (!auto) {
      return res.status(404).json({ message: 'Nincs ilyen rendszámú autó!' });
    }
    res.status(200).json({ auto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült beolvasni az autót.' });
  }
});

// Új autó felvétele (a /uj-autok útvonal a régebbi frontend kód miatt maradt meg)
async function ujAuto(req, res) {
  const { hiba, auto } = ellenoriz(req.body?.auto);
  if (hiba) {
    return res.status(400).json({ message: hiba });
  }

  try {
    const autok = await beolvas();

    if (autok.some((a) => a.rendszam === auto.rendszam)) {
      return res
        .status(409)
        .json({ message: 'Ilyen rendszámú autó már létezik!' });
    }

    const frissAutok = [...autok, auto];
    await ment(frissAutok);

    res.status(201).json({ message: 'Autó felvéve!', autok: frissAutok });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült menteni az autót.' });
  }
}
app.post('/autok', ujAuto);
app.post('/uj-autok', ujAuto);

// Autó módosítása rendszám alapján (a rendszám nem változik)
app.put('/autok/:rendszam', async (req, res) => {
  const rendszam = normalizalRendszam(req.params.rendszam);
  const { hiba, auto } = ellenoriz({ ...req.body?.auto, rendszam });
  if (hiba) {
    return res.status(400).json({ message: hiba });
  }

  try {
    const autok = await beolvas();

    if (!autok.some((a) => a.rendszam === rendszam)) {
      return res.status(404).json({ message: 'Nincs ilyen rendszámú autó!' });
    }

    const frissAutok = autok.map((a) => (a.rendszam === rendszam ? auto : a));
    await ment(frissAutok);

    res.status(200).json({ message: 'Autó módosítva!', autok: frissAutok });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült módosítani az autót.' });
  }
});

// Autó törlése rendszám alapján
app.delete('/autok/:rendszam', async (req, res) => {
  const rendszam = normalizalRendszam(req.params.rendszam);

  try {
    const autok = await beolvas();

    if (!autok.some((a) => a.rendszam === rendszam)) {
      return res.status(404).json({ message: 'Nincs ilyen rendszámú autó!' });
    }

    const frissAutok = autok.filter((a) => a.rendszam !== rendszam);
    await ment(frissAutok);

    res.status(200).json({ message: 'Autó törölve!', autok: frissAutok });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült törölni az autót.' });
  }
});

// Hibás JSON a kérés törzsében
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Hibás JSON formátum!' });
  }
  next(err);
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: '404 - Not Found' });
});

app.listen(PORT, () => {
  console.log(`Backend fut: http://localhost:${PORT}`);
});
