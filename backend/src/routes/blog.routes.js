import express from "express";
import { addNewBlog, deleteBlog, getAllBlogs, getSingleBlog, updateBlog } from "../controllers/blog.controllers.js";

const router = express.Router();
// get all blog
router.get("/", getAllBlogs);
// get single blog
router.get("/:id", getSingleBlog)
// post new blog
router.post("/add-post", addNewBlog)
// delete blog
router.delete("/:id", deleteBlog);
// update blog
router.put("/:id", updateBlog);

export const blogRouters = router; 
