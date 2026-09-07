import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateId, filterData } from './utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = process.env.NODE_ENV === 'test' 
    ? path.join(__dirname, '..', 'db.test.json') 
    : path.join(__dirname, '..', 'db.json');

if (process.env.NODE_ENV === 'test' && !fs.existsSync(DB_FILE)) {
    fs.copyFileSync(path.join(__dirname, '..', 'db.json'), DB_FILE);
}

const app = express();

app.use(cors());
app.use(express.json());

const readDB = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));

const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');

app.get('/:resource', (req, res) => {
    const { resource } = req.params;
    const db = readDB();
    
    if (!db[resource]) {
        return res.status(404).json({ error: "Resurs nije pronađen" });
    }
    
    let result = db[resource];
    
    result = filterData(result, req.query);

    res.json(result);
});

app.get('/:resource/:id', (req, res) => {
    const { resource, id } = req.params;
    const db = readDB();
    
    if (!db[resource]) return res.status(404).json({ error: "Resurs nije pronađen" });

    const item = db[resource].find(i => String(i.id) === String(id));
    if (!item) return res.status(404).json({ error: "Stavka nije pronađena" });

    res.json(item);
});

app.post('/:resource', (req, res) => {
    const { resource } = req.params;
    const db = readDB();
    
    if (!db[resource]) return res.status(404).json({ error: "Resurs nije pronađen" });

    const newItem = { id: req.body.id || generateId(), ...req.body };
    db[resource].push(newItem);
    writeDB(db);

    res.status(201).json(newItem);
});

const updateResource = (req, res) => {
    const { resource, id } = req.params;
    const db = readDB();
    
    if (!db[resource]) return res.status(404).json({ error: "Resurs nije pronađen" });

    const index = db[resource].findIndex(i => String(i.id) === String(id));
    if (index === -1) return res.status(404).json({ error: "Stavka nije pronađena" });

    db[resource][index] = { ...db[resource][index], ...req.body, id: db[resource][index].id };
    writeDB(db);

    res.json(db[resource][index]);
};

app.put('/:resource/:id', updateResource);
app.patch('/:resource/:id', updateResource);

app.delete('/:resource/:id', (req, res) => {
    const { resource, id } = req.params;
    const db = readDB();
    
    if (!db[resource]) return res.status(404).json({ error: "Resurs nije pronađen" });

    const index = db[resource].findIndex(i => String(i.id) === String(id));
    if (index === -1) return res.status(404).json({ error: "Stavka nije pronađena" });

    db[resource].splice(index, 1);
    writeDB(db);

    res.json({}); 
});

const PORT = 3000;
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Backend Express server je uspešno pokrenut na http://localhost:${PORT}`);
    });
}

export default app;
