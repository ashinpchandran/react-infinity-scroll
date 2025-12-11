import React, { useState, useEffect } from 'react';
import './style.css';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [start, setStart] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;

  const loadPosts = () => {
    // prevent multiple calls
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);

    fetch(
      `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${limit}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length === 0) {
          setHasMore(false);
        } else {
          setPosts((prev) => [...prev, ...data]);
          setStart((prev) => prev + limit);
        }

        setInitialLoading(false);
        setLoadingMore(false);
      })
      .catch((err) => {
        console.error('Error Fetching posts :', err);
        setInitialLoading(false);
        setLoadingMore(false);
      });
  };

  useEffect(() => {
    loadPosts(); // first load
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const bottom = document.body.offsetHeight - 50;

      if (scrollPosition >= bottom) {
        loadPosts();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [start, loadingMore, hasMore]);

  if (initialLoading) return <div>Loading posts...</div>;

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id} className="post">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}

      {loadingMore && (
        <div style={{ textAlign: 'center' }}>Loading more...</div>
      )}

      {!hasMore && (
        <div style={{ textAlign: 'center', padding: 20 }}>
          <strong>No more posts</strong>
        </div>
      )}
    </div>
  );
}
