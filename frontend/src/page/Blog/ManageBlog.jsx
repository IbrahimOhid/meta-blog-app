import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const ManageBlog = () => {
  const [blogs, setBlogs] = useState([]);
    useEffect(() => {
      const getAllBlogs = async () => {
        try {
          const response = await axios.get("http://localhost:3000/blogs");
          setBlogs(response.data.blogs);
        } catch (error) {
          console.log(error);
        }
      };
      getAllBlogs();
    }, []);
    const handleDelete = (id)=>{
      try {
        axios.delete(`http://localhost:3000/blogs/${id}`);
        setBlogs(blogs.filter(blog => blog._id !== id))
      } catch (error) {
        console.log(error)
      }
    }
    
  return (
    <section className="min-h-screen bg-white ">
      <div className="mx-auto container-section">
        {/* Heading */}
        <h2 className="mb-5 text-xl font-bold text-gray-900">Manage Blogs</h2>

        {blogs.length > 0 ? (
          <div className="w-full overflow-x-auto rounded-md border border-gray-100 shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              {/* Table Header */}
              <thead className="bg-gray-200 text-gray-900">
                <tr>
                  <th className="w-[48%] px-4 py-3 text-center font-semibold">
                    Title
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Author
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">Date</th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 bg-white">
                {blogs.map((blog, index) => (
                  <tr
                    key={index}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-gray-700">
                      <span>{index + 1}.</span> {blog.title}
                    </td>

                    <td className="px-4 py-3 text-center text-gray-600">
                      {blog.author.name}
                    </td>

                    <td className="px-4 py-3 text-center text-gray-600">
                      {blog?.date ? (
                        <span>{new Date(blog.date).toLocaleDateString()}</span>
                      ) : (
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-2">
                      <div className="flex items-center justify-center gap-1.5">
                        <Link
                          to={`/blogs/${blog._id}`}
                          className="rounded-sm bg-blue-500 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-blue-600"
                        >
                          View
                        </Link>

                        <Link
                          to={`/blogs/edit/${blog._id}`}
                          className="rounded-sm bg-yellow-500 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-yellow-600"
                        >
                          Edit
                        </Link>

                        <Link
                          className="rounded-sm bg-red-500 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-red-600"
                          onClick={() => handleDelete(blog?._id)}
                        >
                          Delete
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div>Blog Not Found</div>
        )}
      </div>
    </section>
  );
};

export default ManageBlog;
