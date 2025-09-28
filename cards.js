const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies in requests
app.use(express.json());

// --- In-Memory Card Storage ---
let cards = [
    { id: 1, suit: 'Hearts', value: 'Ace' },
    { id: 2, suit: 'Spades', value: 'King' },
    { id: 3, suit: 'Diamonds', value: 'Queen' }
];
let nextId = 4; // Start the next ID after the initial cards

// --- API Endpoints ---

// 1️⃣ GET /cards – Get all cards
app.get('/cards', (req, res) => {
    res.status(200).json(cards);
});

// 2️⃣ GET /cards/:id – Get a specific card by ID
app.get('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const card = cards.find(c => c.id === id);

    if (card) {
        res.status(200).json(card);
    } else {
        res.status(404).json({ message: 'Card not found' });
    }
});

// 3️⃣ POST /cards – Add a new card
app.post('/cards', (req, res) => {
    const { suit, value } = req.body;

    if (!suit || !value) {
        return res.status(400).json({ message: 'Missing suit or value in request body' });
    }

    const newCard = { id: nextId, suit, value };
    cards.push(newCard);
    nextId++;

    res.status(201).json(newCard);
});

// 4️⃣ DELETE /cards/:id – Delete a card by ID
app.delete('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const cardIndex = cards.findIndex(c => c.id === id);

    if (cardIndex !== -1) {
        const [deletedCard] = cards.splice(cardIndex, 1);
        res.status(200).json({
            message: `Card with ID ${id} removed`,
            card: deletedCard
        });
    } else {
        res.status(404).json({ message: 'Card not found' });
    }
});

// --- Server Setup ---
app.listen(port, () => {
    console.log(`Card Collection API running at http://localhost:${port}`);
});
