'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types/blog';

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/scheduler', { method: 'POST' })
      .then(() => console.log('Scheduler started'))
      .catch(err => console.error('Failed to start scheduler:', err));

    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/posts');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
    const interval = setInterval(fetchPosts, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-gray-900">
            🤖 AI for Humans
          </h1>
          <p className="text-lg text-gray-600 mt-2">
            Making AI simple, one post at a time
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mb-8 rounded">
          <p className="text-blue-900">
            <strong>Daily at 10:00 AM:</strong> Fresh AI explanations that anyone can understand!
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-gray-600">Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600 text-lg">
              No posts yet! The first post will be published at 10:00 AM.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
              >
                <Link href={`/post/${post.slug}`}>
                  <h2 className="text-2xl font-bold text-gray-900 hover:text-blue-600 mb-2">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-gray-600 mb-4">{post.summary}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  {post.source && (
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                      Source: {post.source}
                    </span>
                  )}
                </div>
                <Link
                  href={`/post/${post.slug}`}
                  className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-gray-100 mt-16 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600">
          <p>
            AI for Humans - Explaining AI like you&apos;re 5, every day at 10:00 AM
          </p>
        </div>
      </footer>
    </div>
  );
}
