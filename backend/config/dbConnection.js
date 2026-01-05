const mongoose = require("mongoose");


const dbConnection = async () => {
    mongoose.connect("mongodb+srv://root:123@cluster0.fckt2ni.mongodb.net/pagination-sample")
    .then(()=>{
        console.log("DB CONNECTED SUCCESSFULLY")
    }).catch((err)=>{
        console.log("Error in DB Connection",err);
    })
}

module.exports = dbConnection;