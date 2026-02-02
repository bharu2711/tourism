// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        Explore South
      </Link>
      <div className="space-x-4">
        <Link to="/packages" className="text-gray-700 hover:text-blue-600">
          Packages
        </Link>
        <Link to="/login" className="text-gray-700 hover:text-blue-600">
          Login
        </Link>
        <Link to="/signup" className="text-gray-700 hover:text-blue-600">
          Signup
        </Link>
      </div>
    </nav>
  );
}
