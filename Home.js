import React from "react";

function Home() {
  const posts = [
    { id: 1, user: "Aditya", text: "Hello, this is my first post 🎉" },
    { id: 2, user: "Guest", text: "Loving this new app 😍" }, // ✅ added id and user
  ];

  return (
    <div className="container">
      <h2>Home Feed</h2>
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <strong>{post.user}</strong>
          <p>{post.text}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
