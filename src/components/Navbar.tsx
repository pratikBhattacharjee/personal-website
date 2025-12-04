import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200/50 shadow-sm">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between h-14">
          <Link
            href="/"
            className="text-base font-semibold text-gray-900 hover:text-gray-600 transition-colors"
          >
            Pratik Bhattacharjee
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/#about"
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-all"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-all"
            >
              Blog
            </Link>
            <Link
              href="/#projects"
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-all"
            >
              Projects
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

