export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="flex flex-col items-center justify-center gap-2 text-sm text-gray-600">
          <p>Made with ❤️ in Hong Kong</p>
          <p>© {currentYear} Pratik Bhattacharjee</p>
        </div>
      </div>
    </footer>
  );
}

