const jwt = require('jsonwebtoken');
const userTable = require('../model/users');
const { matchPassword } = require('../utils/Authentication');

exports.login = async (req, res, next) => {
    await userTable.sync();
    try{
        const user = await userTable.findOne({
            where: {
                user_name: req.body.userName
            }
        })
        if(user){
            if(await matchPassword(req.body.password,user.dataValues?.password)){
                const accessToken = jwt.sign({userId: user?.dataValues?.id, userName: user?.dataValues?.user_name, ip: req.ip},"ArrowFlashSupermanSupergirlAquamanBatman", {expiresIn: "2000m"} )
                const refreshToken = jwt.sign({userId: user?.dataValues?.id, userName: user?.dataValues?.user_name, ip: req.ip},"ArrowSupermanFlashSupergirlAquamanBatmanRefresh", {expiresIn: "10000m"} )
                res.status(200).json({accessToken: accessToken, refreshToken: refreshToken, userDetails: {userId: user.dataValues?.id, userName: user.dataValues?.user_name},message: "User Successfully Logged in."})
            }else{
                res.status(403).json({message: "Please provide a valid password."})
            }
        }else{
            res.status(401).json({message: 'User does not exist!'})
        }
    }catch(err){
        res.status(500).json({messege: err.message});
    }
}