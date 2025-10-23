import { NextResponse } from 'next/server';
import { blogStorage } from '@/lib/blog-storage';

export async function GET() {
  const posts = blogStorage.getAllPosts();
  return NextResponse.json(posts);
}
