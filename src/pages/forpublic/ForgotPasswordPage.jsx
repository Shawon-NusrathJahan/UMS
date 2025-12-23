// src/pages/public/ForgotPasswordPage.jsx
import AuthLayout from "../../layouts/AuthLayout";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Forgot Password">
      <p className="text-sm text-gray-500 mb-4">
        Enter your email below and we’ll send you instructions to reset your
        password.
      </p>

      <form className="space-y-4">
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

        <button
          type="submit"
          className="btn w-full bg-red-700 hover:bg-red-800 text-white"
        >
          Send Reset Link
        </button>
      </form>

      <div className="mt-4 text-sm text-gray-500 text-center">
        Remember your password?{" "}
        <a className="link link-hover text-gray-700" href="/login">
          Login
        </a>
      </div>
    </AuthLayout>
  );
}
