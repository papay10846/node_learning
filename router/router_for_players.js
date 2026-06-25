const express = require('express')
const router = express.Router()

const crud_players = require('../controllers/crud_for_players')

router.post('/add_player', crud_players.create)

router.patch('/update_player', crud_players.update)

router.get('/get_players', crud_players.get)

module.exports = router;