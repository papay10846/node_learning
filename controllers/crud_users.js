const userTable = require('../model/users');
const { encryptPassword } = require('../utils/Authentication');

exports.create = async (req, res)=> {
    const requestBody = await req.body;
    const create_user = {
        user_name: requestBody.userName,
        password: await encryptPassword(requestBody.password)
    }
    try{
        const response = await userTable.create(create_user)
        return res.status(200).json({msg: "User created successfully!", data: response})
    }catch(err){
        return res.status(400).json({msg: err.message})
    }
}