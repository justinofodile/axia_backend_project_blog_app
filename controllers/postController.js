const Post = require("../models/Post");

const createPost = async (req, res) => {
  const { title, content } = req.body;

  try {
    if (!title || !content) {
      return res.status(404).json({ message: "Please provide all fields!!!" });
    } else {
      const post = new Post({ ...req.body, user: req.user.id });
      await post.save();
      res.status(200).json({ message: post });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

// Controller to get all post
const getAllPost = async (req, res) => {
  try {
    const post = await Post.find().populate().populate("user", "-password");
    if (!post)
      return res
        .status(201)
        .json({ message: "Unable to get a post. No post available" });
    res.status(200).json({ message: post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePostByID = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content } = req.body;

    // Find task first
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        message: `No post with the id of ${id}`,
      });
    }

    // Checking for the owner
    if (post.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only update your own post",
      });
    }
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content },
      { new: true },
    );
    if (!updatedPost)
      return res.status(400).json({
        message: `Unable to update any post!!! No post with the id of ${id}`,
      });
    res
      .status(200)
      .json({ message: "Post updated successfully!!!", date: updatedPost });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};
const deletePostByID = async (req, res) => {
  try {
    const id = req.params.id;

    // Find post first
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        message: `No post with the id of ${id}`,
      });
    }

    // Checking for the owner
    if (post.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only delete your own post",
      });
    }
    const deletedPost = await Post.findByIdAndDelete(id);
    if (!deletedPost)
      return res.status(400).json({
        message: `Unable to delete any post!!! No post with the id of ${id}`,
      });
    res.status(200).json({ message: "Post deleted successfully!!!" });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

module.exports = { createPost, getAllPost, updatePostByID, deletePostByID };
