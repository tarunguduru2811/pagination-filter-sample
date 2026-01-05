const User = require("../schema/User");


exports.seedUsers = async (req,res) => {
    try{
        await User.deleteMany({});
        let users = [];

        for(let i=1;i<=50;i++){
            users.push({name:`User${i}`,age:20+(i%30),role:i%2 === 0 ? "admin" : "user"});
        }
        await User.insertMany(users);
        return res.status(200).json({
            message:"Seeded 50 Users in DB"
        })
    }catch(err){
        return res.status(500).json({
            message:"Internal Server Error",
            error:err.message
        })
    }
}

exports.getUsers = async (req,res) => {
    try{
        const {search="",role,page=1,limit=10} = req.query;
        const filter = {};

        if(search){
            filter.name = {$regex:search,$options:"i"}
        }
        if(role){
            filter.role = role; 
        }

        const skip = (page-1)*limit;
        const totalPages = await User.countDocuments(filter);
        const users = await User.find(filter).skip(skip).limit(Number(limit));

        res.json({
            users,
            page:Number(page),
            totalPages:Math.ceil(totalPages/limit),
            totalUsers:totalPages,
        })
    }catch(err){
        return res.status(500).json({
            message:"Internal Server Error",
            error:err.message
        })
    }
}

exports.addUser = async (req,res) => {
    try{
        const {name,age,role} = req.body;

        if(!name || !age || !role){
            return res.status(400).json({
                message:"All fields are required"
            })
        }
        const user  = await User.findOne({name});

        if(user){
            return res.status(400).json({
                message:"User Already Exists"
            })
        }
        const newUser = await User.create({
            name,
            age,
            role
        })

        return res.status(200).json({
            message:"User Created Successfully",
            data:newUser
        })
    }catch(err){
        return res.status(500).json({
            message:"Internal Server Error",
            error:err.message
        })
    }
}