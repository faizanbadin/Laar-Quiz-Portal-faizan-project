// backend/routes/questionRoutes.js - ULTIMATE FIX

const express = require('express');
const router = express.Router();

// NOTE: Koi bhi imports ya logic yahan mat likhein.
// Sirf router ko export karein, taaki server.js crash na ho.

// Dummy Routes (Jo abhi kuch nahi karenge)
router.get('/', (req, res) => {
    res.status(200).send('Question routes are working (dummy).');
});

// ZAROORI: Sirf router ko export karein
module.exports = router;