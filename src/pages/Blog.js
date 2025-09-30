import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Blog.css';
import { loadBlogPosts } from '../utils/blogLoader';

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogPosts().then(loadedPosts => {
      setPosts(loadedPosts);
      setLoading(false);
    });
  }, []);

  return (
    <div className="blog-page">
      <section className="page-hero">
        <div className="container">
          <h1>Blog</h1>
          <p>Insights on IT, cybersecurity, cloud infrastructure, and AI for small businesses</p>
        </div>
      </section>

      <section className="blog-list">
        <div className="container">
          {loading ? (
            <p className="no-posts">Loading blog posts...</p>
          ) : posts.length === 0 ? (
            <p className="no-posts">No blog posts available yet. Check back soon!</p>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <article key={post.slug} className="post-card">
                  <div className="post-meta">
                    <span className="post-date">{new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                    <span className="post-author">By {post.author}</span>
                  </div>
                  <h2>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="read-more">
                    Read More →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Blog;