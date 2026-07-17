import { useState } from "react";

function App() {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const [blogs, setBlogs] = useState([]);

  const addBlog = () => {

    if (!title || !author) {
      alert("Fill all fields");
      return;
    }

    const newBlog = {
      id: Date.now(),
      title,
      author
    };

    setBlogs([...blogs, newBlog]);

    setTitle("");
    setAuthor("");
  };

  const deleteBlog = (id) => {
    setBlogs(
      blogs.filter(blog => blog.id !== id)
    );
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Blog Management App</h1>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <br /><br />

      <button onClick={addBlog}>
        Add Blog
      </button>

      <hr />

      {blogs.map(blog => (

        <div key={blog.id}>

          <h3>{blog.title}</h3>

          <p>
            Author: {blog.author}
          </p>

          <button
            onClick={() => deleteBlog(blog.id)}
          >
            Delete
          </button>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default App;