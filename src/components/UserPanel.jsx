// src/components/UserPanel.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const UserPanel = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    // Redirect to login will be handled by the protected route
    window.location.href = '/login';
  };

  return (
    <div className="p-4 border-t border-slate-100">
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
        <div className="avatar placeholder">
          <div className="bg-neutral text-neutral-content rounded-full w-10 h-10">
            <span className="text-sm font-medium">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </span>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">
            {user.name}
          </p>
          <p className="text-xs text-slate-500 truncate">
            {user.email}
          </p>
          <p className="text-xs text-slate-400 capitalize">
            {user.role}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="w-full mt-3 flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-md transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
        Logout
      </button>
    </div>
  );
};

export default UserPanel;