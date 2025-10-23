import { generateBlogPost, getLatestAITopic } from './ai-content-generator';
import { blogStorage } from './blog-storage';

export class BlogScheduler {
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning: boolean = false;

  async publishDailyPost(): Promise<void> {
    try {
      console.log('Publishing daily blog post...');
      const { topic, source } = await getLatestAITopic();
      const post = await generateBlogPost(topic, source);
      blogStorage.addPost(post);
      console.log(`Published: ${post.title}`);
    } catch (error) {
      console.error('Error publishing daily post:', error);
    }
  }

  start(): void {
    if (this.isRunning) {
      console.log('Scheduler is already running');
      return;
    }

    this.isRunning = true;
    console.log('Blog scheduler started');

    this.publishDailyPost();

    const now = new Date();
    const targetHour = 10;
    const targetMinute = 0;
    
    let nextRun = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      targetHour,
      targetMinute,
      0,
      0
    );

    if (now >= nextRun) {
      nextRun.setDate(nextRun.getDate() + 1);
    }

    const msUntilNextRun = nextRun.getTime() - now.getTime();
    
    setTimeout(() => {
      this.publishDailyPost();
      
      this.intervalId = setInterval(() => {
        this.publishDailyPost();
      }, 24 * 60 * 60 * 1000);
    }, msUntilNextRun);

    console.log(`Next post scheduled for: ${nextRun.toLocaleString()}`);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log('Blog scheduler stopped');
  }

  getStatus(): { isRunning: boolean } {
    return { isRunning: this.isRunning };
  }
}

export const blogScheduler = new BlogScheduler();
