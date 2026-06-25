const { where } = require("sequelize");
const playerTable = require("../model/player");


exports.create = async (req, res)=> {
    const req_body = await req.body;
    const create_player = {
        first_name: req_body.firstname,
        last_name: req_body.lastname,
        nationality: req_body.nationality,
        position: req_body.position,
        created_by: req.user.userId
    }
    try{
        const response = await playerTable.create(create_player);
        return res.status(200).json({message: 'Player added successfully!', data: response})
    }catch(err){
        return res.status(400).json({message: err.message || err})
    }
}

exports.update = async (req, res)=> {
    const req_body = await req.body;
    const edit_player = {
        first_name: req_body.firstname,
        last_name: req_body.lastname,
        nationality: req_body.nationality,
        position: req_body.position,
        updated_by: req.user.userId
    }
    try{
        const response = await playerTable.update(edit_player, { where: { id: req_body.id }});
        return res.status(200).json({message: 'Player updated successfully!', data: response})
    }catch(err){
        return res.status(400).json({message: err.message || err})
    }
}

exports.get = async (req, res)=> {
    const params = await req.query;
    try{
        const response = await playerTable.findAll({
            // where: {
            //     nationality: params?.nationality
            // }
        })
        return res.status(200).json({message: 'Player data fetched successfully', data: response})
    }catch(err){
        return res.status(400).json({message: err.message || err})
    }
}