const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let notes = [];
let nextId = 1;

app.get('/api/notes', (req, res) => {
    res.json(notes);
});

app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: 'Title and content are required'
        });
    }

    const note = {
        id: nextId++,
        title,
        content,
        createdAt: new Date()
    };

    notes.push(note);
    res.status(201).json(note);
});

app.delete('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);
    const initialLength = notes.length;

    notes = notes.filter(note => note.id !== id);

    if (notes.length === initialLength) {
        return res.status(404).json({
            message: 'Note not found'
        });
    }

    res.json({ message: 'Note deleted successfully' });
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running!' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Notes backend running on port ${PORT}`);
});
