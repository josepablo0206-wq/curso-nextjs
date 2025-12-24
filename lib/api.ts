import { BlogPost } from './data';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-url.com' 
  : 'http://localhost:3001';

export async function fetchPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/posts`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    // Fallback to empty array or handle error as needed
    return [];
  }
}

export async function fetchPostById(id: string): Promise<BlogPost | null> {
  try {
    const posts = await fetchPosts();
    return posts.find(post => post.id.toString() === id) || null;
  } catch (error) {
    console.error('Error fetching post by ID:', error);
    return null;
  }
}

export async function fetchRelatedPosts(currentPostId: number, limit: number = 6): Promise<BlogPost[]> {
  try {
    const posts = await fetchPosts();
    return posts
      .filter(post => post.id !== currentPostId)
      .slice(0, limit);
  } catch (error) {
    console.error('Error fetching related posts:', error);
    return [];
  }
}
