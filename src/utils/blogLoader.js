import matter from 'gray-matter';

let cachedPosts = null;

export const loadBlogPosts = async () => {
  if (cachedPosts) {
    console.log('Returning cached posts:', cachedPosts.length);
    return cachedPosts;
  }

  try {
    console.log('Fetching blog index...');
    // Fetch the index of blog posts
    const indexResponse = await fetch('/blog/index.json');
    if (!indexResponse.ok) {
      throw new Error(`Failed to fetch index: ${indexResponse.status}`);
    }
    const { posts: postList } = await indexResponse.json();
    console.log('Found posts in index:', postList.length);

    // Fetch all blog post content
    const posts = await Promise.all(
      postList.map(async ({ slug, file }) => {
        console.log(`Fetching blog post: ${file}`);
        const response = await fetch(`/blog/${file}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch ${file}: ${response.status}`);
        }
        const content = await response.text();
        const { data, content: markdownContent } = matter(content);

        return {
          slug,
          title: data.title,
          date: data.date,
          author: data.author || 'Kyle Rogers',
          excerpt: data.excerpt || '',
          content: markdownContent,
          ...data
        };
      })
    );

    // Sort posts by date (newest first)
    cachedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    console.log('Successfully loaded posts:', cachedPosts.length);
    return cachedPosts;
  } catch (error) {
    console.error('Error loading blog posts:', error);
    return [];
  }
};

export const getBlogPost = async (slug) => {
  const posts = await loadBlogPosts();
  return posts.find(post => post.slug === slug);
};