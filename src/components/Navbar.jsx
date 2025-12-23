import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <div className="navbar mx-2xl px-6 sm:px-8 lg:px-12 bg-white">
      {/* Left: Logo */}
      <div className="flex-1">
        <Link to="/" className="cursor-pointer">
          <img src={logo} alt="UMS Logo" className="h-8 w-auto" />
        </Link>
      </div>

      {/* Right: Buttons / Menu */}
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 items-center gap-2">
          {!user && (
            <>
              {/* Enroll Button */}
              <li>
                <Link
                  to="/register"
                  className="bg-orange-700 hover:bg-orange-800 text-white btn btn-sm"
                >
                  Enroll
                </Link>
              </li>

              {/* Login Dropdown */}
              <li className="relative">
                <details className="group">
                  <summary className="cursor-pointer btn btn-sm bg-white hover:bg-orange-700 hover:text-white">
                    Login
                  </summary>
                  <ul className="absolute right-0 mt-2 bg-base-100 shadow-lg rounded-md p-2 w-36 z-50 opacity-0 group-open:opacity-100 invisible group-open:visible transition-opacity duration-200">
                    <li>
                      <Link
                        to="/login?role=admin"
                        className="block px-4 py-2 hover:bg-orange-100 rounded"
                      >
                        Admin
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/login?role=faculty"
                        className="block px-4 py-2 hover:bg-orange-100 rounded"
                      >
                        Faculty
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/login?role=student"
                        className="block px-4 py-2 hover:bg-orange-100 rounded"
                      >
                        Student
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>
            </>
          )}

          {/* Show user role if logged in */}
          {user && (
            <li>
              <span className="text-gray-700 font-semibold">{user.role.toUpperCase()}</span>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
