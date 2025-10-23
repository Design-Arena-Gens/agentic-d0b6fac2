import { NextResponse } from 'next/server';
import { blogScheduler } from '@/lib/scheduler';

export async function GET() {
  const status = blogScheduler.getStatus();
  return NextResponse.json(status);
}

export async function POST() {
  blogScheduler.start();
  return NextResponse.json({ message: 'Scheduler started' });
}
