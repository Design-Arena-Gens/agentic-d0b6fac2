import { BlogPost } from '@/types/blog';

class BlogStorage {
  private posts: BlogPost[] = [];

  addPost(post: BlogPost): void {
    this.posts.push(post);
    this.posts.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  }

  getAllPosts(): BlogPost[] {
    return this.posts;
  }

  getPostBySlug(slug: string): BlogPost | undefined {
    return this.posts.find(post => post.slug === slug);
  }

  getRecentPosts(limit: number = 10): BlogPost[] {
    return this.posts.slice(0, limit);
  }
}

export const blogStorage = new BlogStorage();
