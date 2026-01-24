// src/pages/public/ForgotPasswordPage.jsx
"use client";

import AuthLayout from "../../layouts/AuthLayout";

export default function ForgotPasswordPage() {
 return (
  <AuthLayout title="Forgot Password">
    <p className="text-sm text-gray-200 mb-4">
      Enter your email below and we’ll send you instructions to reset your
      password.
    </p>

    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-100">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          className="input input-bordered w-full mt-1 bg-white text-black placeholder-gray-400"
        />
      </div>

      <button
        type="submit"
        className="btn w-full bg-red-600 hover:bg-red-700 text-white"
      >
        Send Reset Link
      </button>
    </form>

    <div className="mt-4 text-sm text-gray-200 text-center">
      Remember your password?{" "}
      <a className="link link-hover text-gray-100" href="/login">
        Login
      </a>
    </div>
  </AuthLayout>
);
}
