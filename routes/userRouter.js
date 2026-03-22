const express = require("express");
const { createUserController } = require("../controllers/userController");

const userRouter = express.Router();

userRouter.post("/create", createUserController);

module.exports = userRouter;
