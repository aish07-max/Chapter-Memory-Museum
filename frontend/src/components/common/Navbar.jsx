import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="relative z-20 max-w-7xl mx-auto flex justify-between items-center px-6 py-6">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">

        <BookOpen size={34} />

        <h1 className="text-3xl font-bold">
          Chapter
        </h1>

      </Link>

      {/* Buttons */}
      <div className="flex gap-4">

        <Link
          to="/login"
          className="px-6 py-2 rounded-lg hover:bg-white/10 transition"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-cyan-500 px-6 py-2 rounded-lg hover:bg-cyan-600 transition"
        >
          Register
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;