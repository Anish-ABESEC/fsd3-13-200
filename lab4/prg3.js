import express from 'express';
import path from 'path';
import { fileURLToPath } from 'node:url';


const app = express();
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename); 


app.use(express.static(path.join(dirname, 'public')));

// app.get("/", (req, res) => {
//     res.sendFile(path.join(dirname, "public", "index.html"));
// }); 