const express = require('express');
const router = express.Router();
const positionsController = require('./positions.controller');

router.get('/allPositions', positionsController.getAllPositions);

module.exports = router;
