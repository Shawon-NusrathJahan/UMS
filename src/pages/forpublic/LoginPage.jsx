// src/pages/public/LoginPage.jsx
import AuthLayout from "../../layouts/AuthLayout";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <AuthLayout title="Login to Your Account">
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email / User ID
          </label>
          <input
            type="text"
            placeholder="Enter your email or ID"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <button type="submit" className="btn w-full bg-red-700 hover:bg-red-800 text-white">
          Login
        </button>
      </form>

      <div className="mt-4 flex justify-between text-sm">
        <Link className="link link-hover text-gray-500" to="/forgot-password">
          Forgot Password?
        </Link>
        <Link className="link link-hover text-gray-500" to="/register">
          Register
        </Link>
      </div>
    </AuthLayout>
  );
}
