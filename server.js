require("dotenv").config();
// const { configDotenv } = require("dotenv");
const express = require("express");
const connectDB = require("./config/db");
const userRouter = require("./routes/userRouter");
const authRouter = require("./routes/authRouters");
const postRouter = require("./routes/postRoutes");
const cookieParser = require("cookie-parser");
const commentRouter = require("./routes/commentRoutes");
connectDB();

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// app.get("/", (req, res) => {
//   res.send("App stated working");
// });

app.use("/api/users", userRouter);
app.use("/api/user", authRouter);
app.use("/api/posts", postRouter);
app.use("/api/comments", commentRouter);

app.listen(port, () => {
  console.log(`App listerning on port ${port}`);
});
