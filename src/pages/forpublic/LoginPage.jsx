// src/pages/forpublic/LoginPage.jsx

import { useState, useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { 
  AlertCircle, 
  Mail, 
  User, 
  Lock, 
  Key, 
  Eye, 
  EyeOff, 
  LogIn 
} from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import { AuthContext } from "../../context/AuthContext";

export default function LoginPage() {
  const params = new URLSearchParams(useLocation().search);
  const role = params.get("role"); // "admin" | "faculty" | "student"
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Load Iconify if not already loaded
    if (!customElements.get("iconify-icon")) {
      const s = document.createElement("script");
      s.src = "https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js";
      s.async = true;
      document.head.appendChild(s);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const result = await login(email, password);
    
    if (result.success) {
      // Redirect based on role
      if (result.role === 'student') {
        navigate('/student/dashboard');
      } else if (result.role === 'faculty') {
        navigate('/faculty/dashboard');
      } else if (result.role === 'admin') {
        navigate('/admin/dashboard');
      }
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <AuthLayout title={role ? `${role.charAt(0).toUpperCase() + role.slice(1)} Login` : "Welcome Back"}>
      <form className="space-y-5" onSubmit={handleSubmit}>
    {/* Error Alert */}
    {error && (
      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-r-lg flex items-start gap-3 animate-slideDown">
        <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium text-sm">Login Failed</p>
          <p className="text-sm mt-0.5">{error}</p>
        </div>
      </div>
    )}

    {/* Email/User ID Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <Mail size={16} className="text-indigo-200" />
        Email Address
      </label>
      <div className="relative">
        <input
          type="email"
          placeholder="Enter your email address"
          className="w-full px-4 py-3 pl-11 bg-white border border-indigo-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <User 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>

    {/* Password Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <Lock size={16} className="text-indigo-200" />
        Password
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className="w-full px-4 py-3 pl-11 pr-11 bg-white border border-indigo-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        <Key 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          tabIndex="-1"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>

        {/* Remember & Forgot Password */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-indigo-100 cursor-pointer hover:text-white transition-colors">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded border-indigo-300 text-indigo-600 focus:ring-2 focus:ring-indigo-400 focus:ring-offset-0 cursor-pointer"
            />
            <span>Remember me</span>
          </label>
          <Link 
            to="/forgot-password" 
            className="text-indigo-200 hover:text-white font-medium transition-colors"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full px-4 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition-all text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-6"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin"></span>
              Logging in...
            </>
          ) : (
            <>
              <LogIn size={18} />
              Login to Account
            </>
          )}
        </button>
      </form>

      {/* Register Link */}
      <div className="mt-6 text-center">
        <p className="text-sm text-indigo-100">
          Don't have an account?{" "}
          <Link 
            to="/register" 
            className="text-white font-semibold hover:underline transition-all"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
