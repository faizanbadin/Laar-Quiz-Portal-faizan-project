// backend/routes/questionRoutes.js - CRASH FIX

const express = require('express');
const router = express.Router();
// Humne abhi questionController nahi banaya, isliye yahan dummy exports hain

// Dummy Routes (Jab tak asal controller nahi banta)
router.post('/', (req, res) => res.send('Question POST API is not ready.'));
router.get('/', (req, res) => res.send('Question GET API is not ready.'));

module.exports = router;