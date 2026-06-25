const express = require('express');
const router = express.Router();

const crud_food = require('../controllers/crud_food')


router.post('/add_food', crud_food.create)

router.get('/get_food', crud_food.get)

router.patch('/edit_food', crud_food.update)

module.exports = router;