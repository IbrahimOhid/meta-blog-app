import { useForm } from "react-hook-form";
import axios from "axios";
const AddBlog = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({});

  const onSubmit = async (data) => {
    const blogData = {
      title: data.blogTitle,
      description: data.blogDescription,
      image: data.blogImage,
      author: {
        name: data.authorName,
        image: data.authorImage,
      },
    };

    console.log(blogData);

    try {
      const response = await axios.post(
        "http://localhost:3000/blogs/add-post",
        blogData,
      );

      if (response.status === 200 || response.status === 201) {
        alert("Blog Added Successfully!");
      }
    } catch (error) {
      console.error("Server Error:", error.response?.data || error.message);
    }
  };
  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        {/* Heading */}
        <h2 className="mb-5 text-base font-bold text-slate-900">
          Add New Blog
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Blog Title */}
          <div>
            <label
              htmlFor="blogTitle"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Blog Title
            </label>

            <input
              type="text"
              id="blogTitle"
              name="title"
              placeholder="Blog Title"
              {...register("blogTitle", { required: "Blog Title is required" })}
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Blog Description */}
          <div>
            <label
              htmlFor="blogDescription"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Blog Description
            </label>

            <textarea
              id="blogDescription"
              name="description"
              rows={4}
              placeholder="Blog Description"
              {...register("blogDescription", {
                required: "Blog Description is required",
              })}
              className="w-full resize-y rounded-md border border-gray-300 px-3 py-2 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Author Name */}
          <div>
            <label
              htmlFor="authorName"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Author Name
            </label>

            <input
              type="text"
              id="authorName"
              name="authorName"
              placeholder="Author Name"
              {...register("authorName", {
                required: "Author Name is required",
              })}
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Author Image URL */}
          <div>
            <label
              htmlFor="authorImage"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Author Image URL
            </label>

            <input
              type="url"
              id="authorImage"
              name="authorImage"
              placeholder="Author Image URL"
              {...register("authorImage", {
                required: "Author Image is required",
              })}
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Blog Image URL */}
          <div>
            <label
              htmlFor="blogImage"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Blog Image URL
            </label>

            <input
              type="url"
              id="blogImage"
              name="image"
              placeholder="Blog Image URL"
              {...register("blogImage", {
                required: "Blog Image is required",
              })}
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="rounded-md cursor-pointer bg-blue-500 px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-600 active:scale-95"
          >
            Add Blog
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddBlog;
