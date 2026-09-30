import { products } from './data.js';
import express from 'express';

const app = express();

app.get("/", (req, res) => {
    res.send(`<h1>Home Page</h1>
        <a href="/api/products">Browse Products</a>`);
});

app.get("/api/products", (req, res) => {
    res.send(`<h1>Products (${products.length})</h1>
        ${products.map(p => `
            <p>ID: ${p.id}<br>
            Name: ${p.name}<br>
            Price: $${p.price}</p>
        `).join("")}`);
});

app.use((req, res) => {
    res.status(404).send("Route not found");
});

app.listen(3333, () => console.log("prg4 is running..."));