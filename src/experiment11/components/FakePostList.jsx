import { useEffect, useState } from "react";
import axios from "axios";

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const fetchPosts = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ✅ FILTER FUNCTION
  const handleFilter = (value) => {
    if (value === "all") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(p => p.userId == value));
    }
  };

  return (
    <div>
      <h2>Fake Posts</h2>

      {/* ✅ DROPDOWN */}
      <select onChange={(e) => handleFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <button onClick={fetchPosts}>Refresh</button>

      {filtered.map(post => (
        <div key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default FakePostList;