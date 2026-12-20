import express from "express";
import { Blog } from "../model/blog.model.js";

const router = express.Router();
// get all blog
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
// get single blog
router.get("/:id", async (req, res)=>{
  try {
    const {id} = req.params;
    const blog = await Blog.findById(id);
    if(!blog){
      return res.status(404).send({message: "Blog Not Found!"})
    }
    res.status(200).json({
      success: true,
      message: "Blog Find successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blog Not Found",
      message: error.message,
    });
  }
})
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
// delete blog
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleteBlog = await Blog.findByIdAndDelete(id);
    if (!deleteBlog) {
      return res.status(404).send({ message: "Blog Not Found!" });
    }
    res.status(200).json({
      success: true,
      message: "Blog Delete successfully",
      deleteBlog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blog Not Found",
      message: error.message,
    });
  }
});
// update blog
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateBlog = await Blog.findByIdAndUpdate(id, req.body, {new: true});
    if (!updateBlog) {
      return res.status(404).send({ message: "Blog Not Update!" });
    }
    res.status(200).json({
      success: true,
      message: "Blog Update successfully",
      updateBlog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blog Update Failed",
      message: error.message,
    });
  }
});

export const blogRouters = router; 
