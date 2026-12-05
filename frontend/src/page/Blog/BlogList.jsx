import { useEffect, useState } from "react";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((error) => console.error("Blog Fetch Error:", error));
  }, []);

  return (
    <section className="container-section py-12 md:py-16">
      {/* Section Heading */}
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-500">
          Our Blog
        </p>
        <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
          Latest Articles
        </h2>
        <p className="mt-3 text-slate-500">
          Explore our latest articles, tutorials and insights.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog, index) => (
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
        ))}
      </div>
    </section>
  );
};

export default BlogList;
