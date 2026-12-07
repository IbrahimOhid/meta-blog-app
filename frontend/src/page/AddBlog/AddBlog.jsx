const AddBlog = () => {
  return (
    <section className="min-h-screen bg-white px-4 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        {/* Heading */}
        <h2 className="mb-5 text-base font-bold text-slate-900">
          Add New Blog
        </h2>

        <form className="space-y-4">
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
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="rounded-md bg-blue-500 px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-600 active:scale-95"
          >
            Add Blog
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddBlog;
