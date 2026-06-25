const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const encryptPassword = async (password)=> {
    const saltRound = 10;
    const encrypted = await bcrypt.hash(password, saltRound)
    return encrypted;
}

const matchPassword = async (password,password_db)=> {
    const encrypted = await bcrypt.compare(password, password_db)
    // console.log("Inside matchPassword", encrypted)
    return encrypted;
}

module.exports = {matchPassword,encryptPassword};