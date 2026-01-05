const express = require("express");
const cors = require("cors");
const dbConnection = require("./config/dbConnection");
const userRoutes = require("./routes/userRoutes")

const app = express();

app.use(cors());
app.use(express.json())

dbConnection();

app.use("/api",userRoutes);

app.listen(5000,()=>{
    console.log("Server listening at port 5000")
});