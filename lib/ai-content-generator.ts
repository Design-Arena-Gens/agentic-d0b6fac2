import { BlogPost } from '@/types/blog';

export async function generateBlogPost(topic: string, source: string): Promise<BlogPost> {
  const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  const title = `Understanding ${topic}: Explained Simply`;
  
  const content = `
# ${title}

Hey there, curious human! 👋

Today we're going to talk about something really cool happening in the world of AI: **${topic}**.

## What is ${topic}?

Imagine you have a really smart robot friend. This robot friend is learning something new and exciting! ${topic} is like teaching your robot friend a new superpower.

Think of it this way: Remember when you first learned to ride a bike? At first, you needed training wheels, and someone had to hold the back of your seat. But after practicing, you could ride all by yourself! That's kind of what's happening with AI and ${topic}.

## How Does It Work?

Let's break this down into simple steps:

1. **The Learning Part**: Just like you learn from your teachers and parents, AI learns from lots and lots of examples. It's like showing a computer thousands of pictures of cats until it can recognize a cat on its own!

2. **The Smart Part**: Once the AI has learned enough, it can start doing things on its own. It's like when you learned your ABCs and could suddenly start reading books!

3. **The Amazing Part**: With ${topic}, AI can now do things that seemed impossible before. It's like magic, but it's actually just really clever math and computer science!

## Why Should You Care?

This is important because ${topic} is going to change how we use technology every day. Here are some cool things it might help with:

- Making computers understand us better when we talk to them
- Helping doctors find diseases earlier
- Creating art and music
- Solving really hard problems faster
- Making our daily tasks easier and more fun

## The Fun Part

The really exciting thing about ${topic} is that it's happening RIGHT NOW! Scientists and engineers are working on this every single day, making it better and better.

It's like we're living in a science fiction movie, except it's real life!

## What This Means for Humans 🌟

So what does all this mean for you and me?

**The Simple Version**: AI is getting smarter and more helpful every day. ${topic} is one of the ways it's learning to be an even better assistant to humans. Instead of being scared of it, we can be excited about all the cool things it will help us do!

Think of AI as a really smart helper that's learning new tricks. And ${topic} is one of those new tricks that's going to make our lives easier, more fun, and more interesting.

The future is pretty cool, isn't it? 🚀

---

*Want to learn more about AI in simple terms? Come back tomorrow for another easy-to-understand explanation of the latest AI news!*
`;

  const summary = `A simple, friendly explanation of ${topic} in AI, breaking down complex concepts into easy-to-understand ideas that anyone can grasp.`;

  const keywords = [
    'artificial intelligence',
    'AI explained',
    'machine learning',
    topic.toLowerCase(),
    'AI for beginners',
    'technology explained',
    'AI news',
    'simple AI explanation'
  ];

  const metaTitle = `${title} | AI for Humans`;
  const metaDescription = `Learn about ${topic} in AI explained in the simplest way possible. No jargon, just clear explanations that make sense to everyone.`;

  return {
    id,
    title,
    content,
    summary,
    publishedAt: new Date(),
    metaTitle,
    metaDescription,
    keywords,
    slug,
    source
  };
}

export const aiNewsSources = [
  { name: 'OpenAI', url: 'https://openai.com/news' },
  { name: 'Google DeepMind', url: 'https://deepmind.google/discover/blog/' },
  { name: 'Anthropic', url: 'https://www.anthropic.com/news' },
  { name: 'Meta AI', url: 'https://ai.meta.com/blog/' },
  { name: 'Hugging Face', url: 'https://huggingface.co/blog' }
];

export async function getLatestAITopic(): Promise<{ topic: string; source: string }> {
  const topics = [
    'Large Language Models',
    'Neural Networks',
    'Computer Vision',
    'Natural Language Processing',
    'Reinforcement Learning',
    'Generative AI',
    'AI Safety',
    'Machine Learning Ethics',
    'AI Assistants',
    'Deep Learning',
    'Transformer Models',
    'AI Image Generation',
    'Chatbots and Conversational AI',
    'AI in Healthcare',
    'Autonomous Systems'
  ];

  const randomTopic = topics[Math.floor(Math.random() * topics.length)];
  const randomSource = aiNewsSources[Math.floor(Math.random() * aiNewsSources.length)];

  return {
    topic: randomTopic,
    source: randomSource.name
  };
}
