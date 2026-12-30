import { useContext, useEffect, useState} from "react";
import { Link } from "react-router-dom";
import axios from "axios"
import { BlogContext } from "../../context/BlogContext";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [showBlog, setShowBlog] = useState(6);
  const {searchTerm} = useContext(BlogContext)

  useEffect(() => {
    const getAllBlogs = async ()=>{
      try {
        const response = await axios.get("http://localhost:3000/blogs");
        setBlogs(response.data.blogs)
      } catch (error) {
        console.log(error)
      }
    }
    getAllBlogs()
  }, []);
 

  const handleShowBlog = () => {
    setShowBlog((prev) => prev + 3);
  };

  const filterBLogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
      blog.description.toLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
      blog.author.name.toLowerCase().includes(searchTerm.toLocaleLowerCase()),
  );

  return (
    <section className="container-section py-12 md:py-16">
      {/* Blog Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filterBLogs.slice(0, showBlog).map((blog, index) => (
          <Link to={`/blogs/${blog?._id}`}>
            <article
              key={`${blog._id}-${index}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Blog Image */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="aspect-[1.45/1] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Blog Content */}
              <div className="px-3 pb-4 pt-5 sm:px-4">
                {/* Category Badge */}
                <span className="inline-flex rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-500">
                  Blog
                </span>

                {/* Blog Title */}
                <h3 className="mt-4 line-clamp-3 min-h-[84px] text-xl font-bold leading-7 text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                  {blog.title}
                </h3>

                {/* Author & Date */}
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-slate-100 pt-4">
                  {/* Author */}
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={blog.author.image}
                      alt={blog.author.name}
                      loading="lazy"
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />

                    <span className="truncate text-sm font-medium text-slate-600">
                      {blog.author.name}
                    </span>
                  </div>

                  {/* Date */}
                  <time
                    dateTime={blog.date}
                    className="ml-auto text-sm text-slate-400"
                  >
                    {new Date(`${blog.date}T00:00:00`).toLocaleDateString(
                      "en-US",
                      {
                        month: "long",
                        day: "2-digit",
                        year: "numeric",
                      },
                    )}
                  </time>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
      {showBlog < blogs.length && (
        <div className="mx-auto py-3 text-center">
          <button
            onClick={handleShowBlog}
            className="bg-blue-700 text-white font-bold rounded-full px-4 py-2 cursor-pointer"
          >
            View More...
          </button>
        </div>
      )}
    </section>
  );
};

export default BlogList;
