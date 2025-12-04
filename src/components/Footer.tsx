export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200/50 mt-24">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-6 text-sm">
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
                Email
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <div className="p-3 space-y-2">
                  <a 
                    href="mailto:pratikbhattacharjee09@gmail.com"
                    className="block p-3 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-500 mb-1">Personal</div>
                    <div className="text-sm text-gray-900">pratikbhattacharjee09@gmail.com</div>
                  </a>
                  <a 
                    href="mailto:pratik@santry.app"
                    className="block p-3 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-500 mb-1">Santry Work</div>
                    <div className="text-sm text-gray-900">pratik@santry.app</div>
                  </a>
                  <a 
                    href="mailto:pratik@mealflowbd.com"
                    className="block p-3 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-500 mb-1">Mealflow Work</div>
                    <div className="text-sm text-gray-900">pratik@mealflowbd.com</div>
                  </a>
                </div>
              </div>
            </div>
            <span className="text-gray-300">·</span>
            <a 
              href="https://twitter.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Twitter
            </a>
            <span className="text-gray-300">·</span>
            <a 
              href="https://linkedin.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-gray-300">·</span>
            <a 
              href="https://github.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              GitHub
            </a>
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">Made in Hong Kong</p>
            <p className="text-xs text-gray-500">© {currentYear} Pratik Bhattacharjee. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

