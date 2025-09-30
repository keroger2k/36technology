import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import './BlogPost.css';
import { getBlogPost } from '../utils/blogLoader';

function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogPost(slug).then(loadedPost => {
      setPost(loadedPost);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="blog-post-page">
        <div className="container">
          <p>Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="container">
          <h1>Post Not Found</h1>
          <p>The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn btn-secondary">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <article className="blog-post">
        <div className="container">
          <Link to="/blog" className="back-link">← Back to Blog</Link>

          <header className="post-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span className="post-date">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="post-author">By {post.author}</span>
            </div>
          </header>

          <div className="post-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <footer className="post-footer">
            <Link to="/blog" className="btn btn-secondary">← Back to Blog</Link>
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </footer>
        </div>
      </article>
    </div>
  );
}

export default BlogPost;