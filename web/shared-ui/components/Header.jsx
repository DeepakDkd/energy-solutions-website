
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold text-green-800">
          Energy Solutions
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
