const sequelize = require('./index');
const {DataTypes} = require('sequelize');

const userTable = sequelize.define('users',{
    id: {
        primaryKey: true,
        allowNull: false,
        type: DataTypes.INTEGER,
        autoIncrement: true,
    },
    user_name: {
        allowNull: false,
        type: DataTypes.STRING(100),
        unique: true,
    },
    password: {
        allowNull: false,
        type: DataTypes.STRING(100),
    },
}, {freezeTableName: true});

module.exports = userTable;