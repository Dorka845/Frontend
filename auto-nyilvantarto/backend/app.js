import fs from 'node:fs/promises';
 
import bodyParser from 'body-parser';
import express from 'express';
 
const DATA_FILE = './data/autok.json';
 
const app = express();
 
app.use(bodyParser.json());
 
// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); // allow all domains
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
 
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
 
  next();
});
 
async function beolvas() {
  const fileContent = await fs.readFile(DATA_FILE);
  return JSON.parse(fileContent);
}
 
async function ment(autok) {
  await fs.writeFile(DATA_FILE, JSON.stringify(autok, null, 2));
}
 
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
 
// Új autó felvétele
app.post('/uj-autok', async (req, res) => {
  const ujAuto = req.body.auto;
 
  if (!ujAuto || !ujAuto.rendszam) {
    return res.status(400).json({ message: 'Hiányzó autó adatok!' });
  }
 
  try {
    const autok = await beolvas();
 
    if (autok.find((a) => a.rendszam === ujAuto.rendszam)) {
      return res
        .status(409)
        .json({ message: 'Ilyen rendszámú autó már létezik!' });
    }
 
    const frissAutok = [...autok, ujAuto];
    await ment(frissAutok);
 
    res.status(201).json({ message: 'Autó felvéve!', autok: frissAutok });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült menteni az autót.' });
  }
});
 
// Autó törlése rendszám alapján
app.delete('/autok/:rendszam', async (req, res) => {
  const rendszam = req.params.rendszam;
 
  try {
    const autok = await beolvas();
 
    if (!autok.find((a) => a.rendszam === rendszam)) {
      return res.status(404).json({ message: 'Nincs ilyen rendszámú autó!' });
    }
 
    const frissAutok = autok.filter((a) => a.rendszam !== rendszam);
    await ment(frissAutok);
 
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Nem sikerült törölni az autót.' });
  }
});
 
// 404
app.use((req, res) => {
  res.status(404).json({ message: '404 - Not Found' });
});
 
app.listen(3000, () => {
  console.log('Backend fut: http://localhost:3000');
});