const { DataTypes } = require('sequelize');
const sequalize = require('./index');

let playerTable = sequalize.define('player', {
    first_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    last_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    id: {
        type: DataTypes.INTEGER(),
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    nationality: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    position: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    created_by: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        allowNull: false,
    },
    updated_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
    }
}, {freezeTableName: true})

playerTable.sync();

module.exports = playerTable;
