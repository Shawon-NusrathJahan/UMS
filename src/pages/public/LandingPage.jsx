import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
            <h1 className="text-5xl font-bold">UMS</h1>
            <p className="mt-3 text-gray-500 text-center">
                University Management System<br />
                Manage academics, users, and administration in one place.
            </p>

            <div className="mt-8 flex gap-4">
                <Link to="/login" className="btn btn-primary">
                Login
                </Link>
                <Link to="/register" className="btn btn-outline">
                Register
                </Link>
            </div>
        </div>
    );
}