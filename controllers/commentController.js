const Comment = require("../models/Comment");
const commentRouter = require("../routes/commentRoutes");

const createComment = async (req, res) => {
  const { comment, postId } = req.body;

  try {
    if (!comment || !postId) {
      return res.status(404).json({ message: "Please provide all fields!!!" });
    } else {
      const comment = new Comment({ ...req.body, user: req.user.id });
      await comment.save();
      res.status(200).json({ message: comment });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

// Controller to get all comment
const getAllComment = async (req, res) => {
  try {
    const comment = await Comment.find()
      .populate("user", "-password")
      .populate("postId");
    if (!comment)
      return res
        .status(201)
        .json({ message: "Unable to get a post. No post available" });
    res.status(200).json({ data: comment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Controller to get all comment by post
const getAllCommentByPostId = async (req, res) => {
  try {
    const { postId } = req.body;
    const comment = await Comment.find({ postId })
      .populate("user", "-password")
      .populate("postId");
    if (!comment)
      return res
        .status(201)
        .json({ message: "Unable to get a post. No post available" });
    res.status(200).json({ data: comment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createComment, getAllComment, getAllCommentByPostId };
