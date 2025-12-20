// src/layouts/AuthLayout.jsx
import { Link } from "react-router-dom";

export default function AuthLayout({ children, title }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Column: Optional image */}
      <div
        className="hidden md:flex md:w-1/2 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596495577886-d920f1c6aa6f?auto=format&fit=crop&w=800&q=80')",
        }}
      ></div>

      {/* Right Column: Form / Content */}
      <div className="flex flex-1 items-center justify-center p-6 md:p-12 bg-base-100">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold mb-6 text-gray-900">{title}</h1>
          {children}

          <div className="mt-6 text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} UMS. All rights reserved.
          </div>

          <div className="mt-2 text-center text-gray-500 text-xs">
            <Link className="hover:underline" to="/">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
