import { useParams } from "react-router-dom"
import authorImg from "../../assets/authors/author-1.png"
import blogImg from "../../assets/blogs/blog-1.png"
import { useState, useEffect } from "react";
import axios from "axios";

const BlogDetails = () => {
    const { id } = useParams();
    const [blogs, setBlogs] = useState(null);

    useEffect(() => {
        const singelBlog = async ()=>{
            try {
                const response = await axios.get(`http://localhost:3000/blogs/${id}`);
                setBlogs(response.data.blog)
                console.log(response.data.blog)
            } catch (error) {
                console.log(error)
            }
        }
        singelBlog()
        window.scrollTo(0,0)
    }, []);
    if (!blogs) {
      return <div>Loading...</div>;
    }
  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <div>
        <h2 className="text-3xl font-bold mb-4">{blogs.title}</h2>
        <div className="flex items-center mb-4">
          <img src={blogs.author.image} alt="" className="w-10 h-10 rounded-full mr-3" />
          <div>
            <p className="text-lg font-medium">{blogs.author.name}</p>
            <p className="text-gray-500">{blogs.date}</p>
          </div>
        </div>
        <img
          src={blogs.image}
          alt=""
          className="w-full md:h-[580px] rounded-md object-cover mb-4"
        />
        <div className="space-y-4">
          <p>
            {blogs.title}
          </p>
          <p>{blogs.description}</p>
        </div>
      </div>
    </div>
  );
}

export default BlogDetails