const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createComment,
  getAllComment,
  getAllCommentByPostId,
} = require("../controllers/commentController");

const commentRouter = express.Router();

commentRouter.post("/create", authMiddleware, createComment);
commentRouter.get("/getAllComment", authMiddleware, getAllComment);
commentRouter.get("/getAllCommentById", authMiddleware, getAllCommentByPostId);

module.exports = commentRouter;
