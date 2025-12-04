import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
      <div className="mx-auto max-w-3xl px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors"
          >
            Pratik
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/#about"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/#projects"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Projects
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

