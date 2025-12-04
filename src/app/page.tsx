import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';

export default function Home() {
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 3);

  return (
    <main className="space-y-16">
      {/* Hero Section */}
      <section className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Pratik Bhattacharjee
        </h1>
        <p className="text-lg text-gray-600">Computer Scientist · Founder · Builder</p>
        <div className="h-px w-16 bg-gray-200 mt-6" />
      </section>

      {/* About Section */}
      <section id="about" className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">About</h2>
        <div className="h-px bg-gray-100" />
        <p className="text-gray-700 leading-relaxed max-w-2xl">
          I'm a computer scientist passionate about building products that solve real
          problems. I work at the intersection of AI, technology, and entrepreneurship,
          creating tools that make complex systems more accessible and intuitive.
        </p>
      </section>

      {/* Companies Section */}
      <section id="projects" className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">Companies</h2>
        <div className="h-px bg-gray-100" />
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Santry Card */}
          <div className="group p-6 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
              Santry
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              AI kitchen intelligence app that helps optimize food preparation and reduce
              waste.
            </p>
          </div>

          {/* Mealflow Bangladesh Card */}
          <div className="group p-6 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
              Mealflow Bangladesh
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              QR-based restaurant ecosystem connecting diners with seamless ordering and
              payment experiences.
            </p>
          </div>

          {/* GraphIt Card */}
          <div className="group p-6 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
              GraphIt
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              AI chart generator that transforms data into beautiful, insightful
              visualizations. Coming soon.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">Blog</h2>
        <div className="h-px bg-gray-100" />
        <div className="space-y-6">
          {recentPosts.length > 0 ? (
            <>
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block group"
                >
                  <article className="py-4 border-b border-gray-100 group-hover:border-gray-200 transition-colors">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{post.summary}</p>
                    <time className="text-xs text-gray-500">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </article>
                </Link>
              ))}
              <Link
                href="/blog"
                className="inline-flex items-center text-gray-700 hover:text-gray-900 transition-colors group"
              >
                <span>View all posts</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </>
          ) : (
            <p className="text-gray-600">No posts yet. Check back soon!</p>
          )}
        </div>
      </section>
    </main>
  );
}
