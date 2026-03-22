const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createPost,
  getAllPost,
  updatePostByID,
  deletePostByID,
} = require("../controllers/postController");

const postRouter = express.Router();

// Router to create task
postRouter
  .post("/create", authMiddleware, createPost)

  // Router to get all task by user
  .get("/getAllPost", getAllPost)

  // Router to update task by user
  .put("/updatePost/:id", authMiddleware, updatePostByID)

  // Router to delete task by user
  .delete("/deleteTask/:id", authMiddleware, deletePostByID);

module.exports = postRouter;
