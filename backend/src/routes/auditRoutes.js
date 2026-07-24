const express = require('express');
const { handleAudit } = require('../controllers/auditController');

const router = express.Router();

// POST /api/audit
router.post('/audit', handleAudit);

module.exports = router;
