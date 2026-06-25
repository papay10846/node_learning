const sequelize = require('./index')
const {DataTypes} = require('sequelize')

let FoodTable = sequelize.define('food', {
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
    },
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
    },
    veg_flag: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    food_type: {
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

FoodTable.sync();

module.exports = FoodTable;
