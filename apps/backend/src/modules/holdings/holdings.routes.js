const express = require('express');
const router = express.Router();
const holdingsController = require('./holdings.controller');

// Matches legacy '/allHoldings' route, but we will mount it properly
router.get('/allHoldings', holdingsController.getAllHoldings);

module.exports = router;
