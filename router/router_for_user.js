const express = require('express');
const router = express.Router();

const crud_users = require('../controllers/crud_users');

router.post('/create_user',crud_users.create);

module.exports = router;