import React, { use, useEffect, useState } from "react";
import axios from "axios";
import BlogPreview from "./BlogPreview";

const BlogLisitng = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = () => {
    try {
      axios
        .get(`${import.meta.env.VITE_API_BASE_URL}/api/blogs`)
        .then((response) => {
          setBlogs(response.data);
        });
    } catch (error) {}
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="w-full max-w-[1200px] mx-auto my-0 px-4">
      {blogs.length === 0 ? (
        <p>No blogs available.</p>
      ) : (
        blogs.map((blog) => <BlogPreview content={blog.html} />)
      )}
    </div>
  );
};

export default BlogLisitng;
