const express = require('express');

const app = express();
app.use(express.json());

var Pool = require('pg-pool');


const food = require('./router/router_for_food');
const users = require ('./router/router_for_user');
const login = require('./router/router_for_login')
const player = require('./router/router_for_players')
const sequelize = require('./model');
const Authenticator = require('./middlewares/Authenticator');


var pool2 = new Pool({
    database: 'postgres',
    user: 'postgres',
    password: 'qwerty78',
    port: 5010,
    ssl: false,
    max: 5,
    idleTimeoutMillis: 5000,
    connectionTimeoutMillis: 2000,
    maxUses: 8000
});




app.delete('/hard_delete_player', async(req, res) => {
    try{
        const pool = await pool2.connect()
        const req_body = await req.body
        const data = await pool.query(`delete from players where id=${req_body.id}`)
        return res.status(200).json({msg: 'Player record deleted successfully.'})
    }catch(error){
        return res.status(400).json({msg: error.message})
    }
})

app.delete('/soft_delete_player', async(req, res) => {
    try{
        const pool = await pool2.connect()
        const req_body = await req.body
        const data = await pool.query(`update players set delete_flag=true where id=${req_body.id}`)
        return res.status(200).json({msg: 'Player record deleted successfully.'})
    }catch(error){
        return res.status(400).json({msg: error.message})
    }
})

app.put('/activate_player', async(req, res) => {
    try{
        const pool = await pool2.connect()
        const req_body = await req.body
        const data = await pool.query(`update players set delete_flag=false where id=${req_body.id}`)
        return res.status(200).json({msg: 'Player record revoked successfully.'})
    }catch(error){
        return res.status(400).json({msg: error.message})
    }
})


function routes(){
    app.use('/food', Authenticator, food)
    app.use('/users', Authenticator, users)
    app.use('/user', login)
    app.use(Authenticator,player)
}

sequelize.sync().then(()=> {
    routes();
    app.listen(5432, () => console.log('listening on port'))
})

