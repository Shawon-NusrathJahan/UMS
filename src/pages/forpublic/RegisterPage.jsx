// src/pages/public/RegisterPage.jsx
import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { 
  AlertCircle, 
  User, 
  UserCircle, 
  Mail, 
  AtSign, 
  Shield, 
  UserCheck, 
  ChevronDown, 
  Building2, 
  School, 
  Lock, 
  Key, 
  Eye, 
  EyeOff, 
  Info, 
  UserPlus 
} from "lucide-react";
import AuthLayout from "../../layouts/AuthLayout";
import { AuthContext } from "../../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);

  useEffect(() => {
    const fetchDepts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/departments/public');
        if (response.ok) {
          const data = await response.json();
          setDepartments(data);
        }
      } catch (error) {
        console.error('Error fetching departments:', error);
      } finally {
        setLoadingDepts(false);
      }
    };
    fetchDepts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const result = await register(formData.name, formData.email, formData.password, formData.role, formData.department);
    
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
    <AuthLayout title="Create Your Account">
      <form className="space-y-4" onSubmit={handleSubmit}>
    {/* Error Alert */}
    {error && (
      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-r-lg flex items-start gap-3 animate-slideDown">
        <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium text-sm">Registration Failed</p>
          <p className="text-sm mt-0.5">{error}</p>
        </div>
      </div>
    )}
    
    {/* Full Name Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <User size={16} className="text-indigo-200" />
        Full Name
      </label>
      <div className="relative">
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pl-11 bg-white border border-indigo-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          autoComplete="name"
        />
        <UserCircle 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>

    {/* Email Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <Mail size={16} className="text-indigo-200" />
        Email Address
      </label>
      <div className="relative">
        <input
          type="email"
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pl-11 bg-white border border-indigo-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          autoComplete="email"
        />
        <AtSign 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>

    {/* Role Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <Shield size={16} className="text-indigo-200" />
        Select Role
      </label>
      <div className="relative">
        <select 
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pl-11 pr-10 bg-white border border-indigo-300 rounded-lg text-slate-900 text-sm appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent cursor-pointer"
        >
          <option value="" disabled>
            Choose your role
          </option>
          <option value="student">🎓 Student</option>
          <option value="faculty">👨‍🏫 Faculty</option>
          <option value="admin">👑 Admin</option>
        </select>
        <UserCheck 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <ChevronDown 
          size={16} 
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
      </div>
    </div>

    {/* Department Field */}
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-white">
        <Building2 size={16} className="text-indigo-200" />
        Department
      </label>
      <div className="relative">
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="w-full px-4 py-3 pl-11 pr-10 bg-white border border-indigo-300 rounded-lg text-slate-900 text-sm appearance-none transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent cursor-pointer"
          disabled={loadingDepts}
        >
          <option value="">
            {loadingDepts ? "Loading departments..." : "Select your department (Optional)"}
          </option>
          {departments.map((dept) => (
            <option key={dept._id} value={dept.name}>
              🏛️ {dept.name}
            </option>
          ))}
        </select>
        <School 
          size={18} 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <ChevronDown 
          size={16} 
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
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
          name="password"
          placeholder="Create a strong password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pl-11 pr-11 bg-white border border-indigo-300 rounded-lg text-slate-900 placeholder-slate-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          autoComplete="new-password"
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
      <p className="text-xs text-indigo-200 flex items-center gap-1.5">
        <Info size={12} />
        Use 8+ characters with letters and numbers
      </p>
    </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition-all text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-6"
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin"></span>
              Creating Account...
            </>
          ) : (
            <>
              <UserPlus size={18} />
              Create Account
            </>
          )}
        </button>
      </form>

      {/* Login Link */}
      <div className="mt-6 text-center">
        <p className="text-sm text-indigo-100">
          Already have an account?{" "}
          <Link 
            to="/login" 
            className="text-white font-semibold hover:underline transition-all"
          >
            Login Here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
