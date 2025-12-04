import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-12 py-8">
      <header className="space-y-4">
        <h1 className="text-5xl font-bold text-gray-900">Blog</h1>
        <p className="text-lg text-gray-600">Thoughts on technology, startups, and building products.</p>
        <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <article className="notion-card h-full p-7 rounded-xl border border-gray-200 bg-white hover:border-gray-400 hover:shadow-lg transition-all duration-200 space-y-4">
                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold text-gray-900 group-hover:text-gray-600 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 text-sm text-gray-500">
                  <time>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12">
          <div className="p-12 rounded-xl border border-gray-200 bg-gray-50 text-center">
            <p className="text-gray-600 text-lg">No posts yet. Check back soon!</p>
          </div>
        </div>
      )}
    </div>
  );
}
