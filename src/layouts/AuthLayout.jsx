import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* Left: Image / Branding */}
      <div
        className="hidden md:flex md:w-1/2 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596495577886-d920f1c6aa6f?auto=format&fit=crop&w=800&q=80')",
        }}
      />

      {/* Right: Auth Content */}
      <div className="flex flex-1 items-center justify-center p-6 md:p-12 bg-base-100">
        <div className="w-full max-w-md">

          {/* PAGE CONTENT GOES HERE */}
          <Outlet />

          {/* Footer inside auth */}
          <div className="mt-8 text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} UMS. All rights reserved.
          </div>

          <div className="mt-2 text-center text-gray-500 text-xs">
            <Link to="/" className="hover:underline">
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
