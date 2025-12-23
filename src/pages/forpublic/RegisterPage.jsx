// src/pages/public/RegisterPage.jsx
import AuthLayout from "../../layouts/AuthLayout";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <AuthLayout title="Create Your Account">
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Role
          </label>
          <select className="select select-bordered w-full mt-1">
            <option disabled selected>
              Select Role
            </option>
            <option>Student</option>
            <option>Staff</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Department
          </label>
          <input
            type="text"
            placeholder="Enter your department"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="input input-bordered w-full mt-1"
          />
        </div>

        <button
          type="submit"
          className="btn w-full bg-red-700 hover:bg-red-800 text-white"
        >
          Register
        </button>
      </form>

      <div className="mt-4 text-sm text-gray-500 text-center">
        Already have an account?{" "}
        <Link className="link link-hover text-gray-700" to="/login">
          Login
        </Link>
      </div>
    </AuthLayout>
  );
}
