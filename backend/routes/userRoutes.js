const express = require("express");
const { getUsers, seedUsers, addUser } = require("../controller/UserController");

const router = express.Router();

router.get("/users",getUsers);
router.get("/seedData",seedUsers);
router.post("/createUser",addUser);

module.exports = router;