var express = require('express');
var router = express.Router();
const ctrlMain = require('../controllers/travel');

/* GET travel page. */
router.get('/', AbortController.travel);

module.exports = router;
