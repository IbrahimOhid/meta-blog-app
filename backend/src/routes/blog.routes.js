import express from "express";
import { Blog } from "../model/blog.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const getBlogs = await Blog.find().sort({ createdAt : -1});
    res.status(200).json({
      success: true,
      message: "Blog Fetched Successfully!",
      getBlogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blog Not Found",
      message: error.message,
    });
  }
});
// post new blog
router.post("/add-post", async (req, res)=>{
   try {
    const newBlog = new Blog({
      ...req.body,
    });
    const blog = await newBlog.save();
    res.status(200).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
   } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed Blog Creation",
      message: error.message,
    });
   }
})

export const blogRouters = router; 
