import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTime = calculateReadingTime(post.content);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="space-y-12 py-8">
      <Link
        href="/blog"
        className="inline-flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm"
      >
        <span className="mr-2">←</span>
        <span>Back to blog</span>
      </Link>

      <header className="space-y-6 pb-10">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <time dateTime={post.date}>{formattedDate}</time>
          <span className="text-gray-300">·</span>
          <span>{readingTime} min read</span>
        </div>
        <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />
      </header>

      <div className="prose prose-lg max-w-none">
        <MDXRemote
          source={post.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [
                [
                  rehypePrettyCode,
                  {
                    theme: 'github-dark',
                    keepBackground: true,
                  },
                ],
              ],
            },
          }}
        />
      </div>

      <div className="pt-12 border-t border-gray-200">
        <Link
          href="/blog"
          className="inline-flex items-center px-5 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all group font-medium shadow-sm hover:shadow-md"
        >
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back to all posts</span>
        </Link>
      </div>
    </article>
  );
}
