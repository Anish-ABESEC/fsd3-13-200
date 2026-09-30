import express from 'express';
import path from 'path';
import { fileURLToPath } from 'node:url';

const app = express();

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Serve static files from the public folder
app.use(express.static(path.join(dirname, 'public')));

// 404 page
// Using about.html as the 404 page
app.use((req, res) => {
    res.status(404).sendFile(
        path.join(dirname, 'HTMLpages', 'about.html')
    );
});

// Start the server
app.listen(3333, () => {
    console.log('prg3 is running on port 3333');
});