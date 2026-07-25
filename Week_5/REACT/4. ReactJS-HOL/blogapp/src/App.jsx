import { useState } from "react";

function App() {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const [blogs, setBlogs] = useState([]);

  const addBlog = () => {

    if (title === "" || author === "" || category === "") {
      alert("Please fill all fields");
      return;
    }

    const newBlog = {
      title,
      author,
      category
    };

    setBlogs([...blogs, newBlog]);

    setTitle("");
    setAuthor("");
    setCategory("");
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Blog Application</h1>

      <input
        type="text"
        placeholder="Enter Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <br /><br />

      <button onClick={addBlog}>
        Post Blog
      </button>

      <hr />

      <h2>Posted Blogs</h2>

      {blogs.map((blog, index) => (
        <div key={index}>
          <h3>{blog.title}</h3>
          <p>Author: {blog.author}</p>
          <p>Category: {blog.category}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default App;