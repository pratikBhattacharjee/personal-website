import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';

export default function Home() {
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 3);

  return (
    <main className="space-y-20">
      {/* Hero Section */}
      <section className="space-y-6 pt-8">
        <div className="space-y-3">
          <h1 className="text-6xl font-bold leading-tight tracking-tight text-gray-900">
            Pratik Bhattacharjee
          </h1>
          <p className="text-xl leading-relaxed text-gray-600">
            Computer Engineer · Tech-Enthusiast · Writer
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <div className="group relative">
            <button className="cursor-pointer underline underline-offset-2 transition-colors hover:text-gray-900">
              Email
            </button>
            <div className="invisible absolute left-0 top-full z-10 mt-2 w-72 rounded-lg border border-gray-200 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="space-y-2 p-3">
                <a
                  href="mailto:pratikbhattacharjee09@gmail.com"
                  className="block rounded-md p-3 transition-colors hover:bg-gray-50"
                >
                  <div className="mb-1 text-xs font-medium text-gray-500">
                    Personal
                  </div>
                  <div className="text-sm text-gray-900">
                    pratikbhattacharjee09@gmail.com
                  </div>
                </a>
                <a
                  href="mailto:pratik@santry.app"
                  className="block rounded-md p-3 transition-colors hover:bg-gray-50"
                >
                  <div className="mb-1 text-xs font-medium text-gray-500">
                    Santry Work
                  </div>
                  <div className="text-sm text-gray-900">pratik@santry.app</div>
                </a>
                <a
                  href="mailto:pratik@mealflowbd.com"
                  className="block rounded-md p-3 transition-colors hover:bg-gray-50"
                >
                  <div className="mb-1 text-xs font-medium text-gray-500">
                    Mealflow Work
                  </div>
                  <div className="text-sm text-gray-900">
                    pratik@mealflowbd.com
                  </div>
                </a>
              </div>
            </div>
          </div>
          <span className="text-gray-300">·</span>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-gray-900"
          >
            Twitter
          </a>
          <span className="text-gray-300">·</span>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-gray-900"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">About</h2>
        <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />

        <div className="space-y-6">
          {/* Introduction */}
          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-gray-700">
              Hi, I'm{' '}
              <span className="font-semibold text-gray-900">
                Pratik Bhattacharjee
              </span>{' '}
              — a computer engineer and entrepreneur from Chittagong,
              Bangladesh, now living in Hong Kong. My mind has always been a
              little restless, constantly jumping between ideas, thoughts, and
              possibilities. Strangely, building things — writing code,
              designing systems, turning ideas into something real — is the one
              place where everything slows down and I feel at peace.
            </p>
          </div>

          {/* Background */}
          <div className="space-y-4">
            <p className="leading-relaxed text-gray-700">
              I studied Computer Science at{' '}
              <span className="font-medium text-gray-900">
                The University of Hong Kong
              </span>
              , and since then I've been working across different areas of
              technology, not because I'm trying to prove anything, but because
              I genuinely enjoy learning and creating. Earlier in my journey, I
              co-founded{' '}
              <span className="font-medium text-gray-900">
                GridFlow HK Limited
              </span>
              , where I worked on EV and energy-optimization technology. It
              taught me a lot about real-world engineering, teamwork, and the
              patience required to build something meaningful.
            </p>
          </div>

          {/* Current Projects */}
          <div className="space-y-4">
            <p className="leading-relaxed text-gray-700">
              These days, I'm building two projects close to my heart:
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border-2 border-gray-900 bg-white p-6">
                <h3 className="mb-2 font-semibold text-gray-900">Santry</h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  An AI-powered kitchen assistant helping households reduce food
                  waste.
                </p>
              </div>

              <div className="rounded-lg border-2 border-gray-900 bg-white p-6">
                <h3 className="mb-2 font-semibold text-gray-900">
                  Mealflow Bangladesh
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  A three-app restaurant ecosystem designed for local
                  restaurants back home.
                </p>
              </div>
            </div>

            <p className="text-sm italic text-gray-600">
              Both started from simple problems I saw in everyday life.
            </p>
          </div>

          {/* Personal Life */}
          <div className="space-y-4">
            <p className="leading-relaxed text-gray-700">
              Outside of work, I'm just a normal guy trying to enjoy the little
              things. I love football, I play Battlefield 6 when I want to turn
              my brain off for a while, and I really value spending time with my
              friends — those are the moments that remind me to breathe and just
              be present.
            </p>
          </div>

          {/* Closing */}
          <div className="pt-4">
            <p className="leading-relaxed text-gray-700">
              At the end of the day, I'm someone who likes to build, stay
              curious, and grow a little every year. If any of this resonates or
              you'd like to connect, I'm always open to conversations.
            </p>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section id="projects" className="space-y-5">
        <h2 className="text-3xl font-bold text-gray-900">Companies</h2>
        <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />
        <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Santry Card */}
          <div className="notion-card group cursor-pointer rounded-xl border border-gray-200 bg-white p-7 transition-all duration-200 hover:border-gray-400 hover:shadow-lg">
            <h3 className="mb-3 text-xl font-semibold text-gray-900 transition-colors group-hover:text-gray-600">
              Santry
            </h3>
            <p className="leading-relaxed text-gray-600">
              AI kitchen intelligence app that helps optimize food preparation
              and reduce waste.
            </p>
          </div>

          {/* Mealflow Bangladesh Card */}
          <div className="notion-card group cursor-pointer rounded-xl border border-gray-200 bg-white p-7 transition-all duration-200 hover:border-gray-400 hover:shadow-lg">
            <h3 className="mb-3 text-xl font-semibold text-gray-900 transition-colors group-hover:text-gray-600">
              Mealflow Bangladesh
            </h3>
            <p className="leading-relaxed text-gray-600">
              QR-based restaurant ecosystem connecting diners with seamless
              ordering and payment experiences.
            </p>
          </div>

          {/* GraphIt Card */}
          <div className="notion-card group relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white p-7 transition-all duration-200 hover:border-gray-400 hover:shadow-lg">
            <div className="absolute right-3 top-3">
              <span className="inline-block rounded-full border border-gray-200 bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                Coming Soon
              </span>
            </div>
            <h3 className="mb-3 text-xl font-semibold text-gray-900 transition-colors group-hover:text-gray-600">
              GraphIt
            </h3>
            <p className="leading-relaxed text-gray-600">
              AI chart generator that transforms data into beautiful, insightful
              visualizations.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="space-y-5">
        <h2 className="text-3xl font-bold text-gray-900">Recent Writing</h2>
        <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />
        <div className="space-y-3">
          {recentPosts.length > 0 ? (
            <>
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article className="rounded-xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:border-gray-400 hover:shadow-md">
                    <h3 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-gray-600">
                      {post.title}
                    </h3>
                    <p className="mb-3 leading-relaxed text-gray-600">
                      {post.summary}
                    </p>
                    <time className="text-sm text-gray-500">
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
                className="group inline-flex items-center rounded-lg bg-gray-900 px-5 py-3 font-medium text-white shadow-sm transition-all hover:bg-gray-800 hover:shadow-md"
              >
                <span>View all posts</span>
                <span className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
              <p className="text-gray-600">No posts yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
