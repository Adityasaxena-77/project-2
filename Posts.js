// src/pages/Posts.js
import React, { useState, useEffect } from "react";
import { api } from "../api";

function Posts() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState("");

  // ✅ Load all posts from backend
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get("/posts");
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchPosts();
  }, []);

  // ✅ Create new post
  const handlePost = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const response = await api.post("/posts", { text });
      setPosts([response.data, ...posts]); // add new post at top
      setText(""); // clear input
      setMessage("✅ Post created successfully!");
      setTimeout(() => setMessage(""), 2000); // hide after 2s
    } catch (error) {
      console.error("Error creating post:", error);
      setMessage("❌ Failed to create post.");
    }
  };

  return (
    <div className="container">
      <h2>Posts</h2>

      {/* Success / Error Message */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* Post Form */}
      <form onSubmit={handlePost}>
        <input
          type="text"
          placeholder="Write something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>

      {/* Posts Feed */}
      <div className="post-list">
        {posts.length === 0 ? (
          <p>No posts yet...</p>
        ) : (
          posts.map((post) => (
            <div key={post._id} className="post-card">
              <strong>{post.user?.username || "Anonymous"}</strong>
              <p>{post.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Posts;
