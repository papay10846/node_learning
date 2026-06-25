const FoodTable = require("../model/food");

exports.create = async (req, res) => {
    const req_body = await req.body
    const add_food = {
        name: req_body.name,
        veg_flag: req_body.veg_flag,
        food_type: req_body.food_type,
        created_by: req?.user?.userId
    }
    try{
        const response = await FoodTable.create(add_food);
        return res.status(200).json({message: 'Food added successfully!', data: response})
    }catch(err){
        // console.error(err)
        return res.status(400).json({message: err.message || err})
    }
}

exports.get = async (req, res) => {
    const req_Params = req?.query;
    try{
        const response = await FoodTable.findAll({
            where: {
                ...(req_Params?.food_type && {food_type: req_Params?.food_type})
            }
        });
        // console.log(response)
        return res.status(200).json({message: 'data found', data: response});
    }catch(err){
        console.error(err)
        return res.status(400).json({message: err.message});
    }
}

exports.update = async ( req, res ) => {
    const body = await req?.body;
    try{    
        const response = await FoodTable?.update({
            name: body.name,
            veg_flag: body.veg_flag,
            food_type: body.food_type,
            updated_by: req?.user?.userId   
        },
        {
            where : {
                id: body.id,
            }
        }
        )
        return res.status(200).json({msg: "Record updated successfully!", data: response})
    }catch(err){
        return res.status(400).json({msg: err.message})
    }
}
