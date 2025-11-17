const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/travel');

// GET /travel
router.get('/', ctrlMain.travel);

module.exports = router;
