import { Link } from "react-router-dom";

const Navbar = ({ role, setRole }) => {

  const handleLogout = () => {
    localStorage.clear();
    setRole(null);
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1 className="text-xl font-bold text-indigo-700">
        Shop<span className="text-purple-600">Score</span>
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Role Badge */}
        {role && (
          <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-semibold">
            {role.toUpperCase()}
          </span>
        )}

        {/* Navigation Links */}
        {!role ? (
          <>
            <Link to="/login" className="text-gray-600 hover:text-indigo-600">
              Login
            </Link>
            <Link to="/signup" className="text-gray-600 hover:text-indigo-600">
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
};

export default Navbar;