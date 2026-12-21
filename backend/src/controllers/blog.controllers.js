import { Blog } from "../model/blog.model.js";
// get all blog
export const getAllBlogs = async (req, res) => {
  try {
    const getBlogs = await Blog.find().sort({ createdAt: -1 });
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
};
// get single blog
export const getSingleBlog = async (req, res)=>{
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
}
// add new Blog
export const addNewBlog = async (req, res)=>{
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
}
// delete Blog
export const deleteBlog = async (req, res) => {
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
}
// update Blog
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updateBlog = await Blog.findByIdAndUpdate(id, req.body, {
      new: true,
    });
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
};
