import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-12 py-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">Blog</h1>
        <div className="h-px w-16 bg-gray-200" />
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <article className="h-full p-6 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-200 space-y-4">
                <div className="space-y-3">
                  <h2 className="text-xl font-semibold text-gray-900 group-hover:text-gray-700 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
                <time className="text-xs text-gray-500 block pt-2 border-t border-gray-100">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12">
          <p className="text-gray-600">No posts yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
