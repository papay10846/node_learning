const jwt = require('jsonwebtoken');

module.exports = async (req,res,next)=> {
    const authen = await req.headers.authorization;
    if(authen){
        jwt.verify(authen,"ArrowFlashSupermanSupergirlAquamanBatman",(err,user)=>{
            if(err){
                return res.status(403).json({
                    status:"failed",
                    msg:"Token is not valid!"
                })
            }
            req.user=user;
            next();
        });
    }
    else{
        return res.status(401).json({
            status:"failed",
            msg:"You are not authenticated!"
        })
    }
} 