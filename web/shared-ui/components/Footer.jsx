
export default function Footer() {
  
  return (
    <footer className="bg-gray-900 px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <h3 className="text-xl font-semibold">Energy Solutions</h3>

        <p className="mt-2 text-sm text-gray-400">
          Smarter energy solutions for a sustainable future.
        </p>

        <p className="mt-6 border-t border-gray-700 pt-4 text-sm text-gray-400">
          © {new Date().getFullYear()} Energy Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
