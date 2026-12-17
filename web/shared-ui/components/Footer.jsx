export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-900 px-6 py-10 text-zinc-300">
      <div className="mx-auto max-w-6xl">
        <h3 className="text-base font-semibold text-white">Energy Solutions</h3>

        <p className="mt-1.5 text-sm text-zinc-400">
          Smarter energy solutions for a sustainable future.
        </p>

        <p className="mt-8 border-t border-zinc-800 pt-6 text-xs text-zinc-500">
          © {new Date().getFullYear()} Energy Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
