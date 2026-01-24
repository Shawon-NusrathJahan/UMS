"use client"

import { useState, useEffect, useContext } from "react"
import UserPanel from "../../components/UserPanel"
import { AuthContext } from "../../context/AuthContext"
import { Icon } from "@iconify/react"

export default function StudentPortal() {
  const [activeView, setActiveView] = useState("dashboard")
  const { user } = useContext(AuthContext)

  useEffect(() => {
    // Load Iconify web component if not already present
    if (!customElements.get("iconify-icon")) {
      const s = document.createElement("script")
      s.src = "https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"
      s.async = true
      document.head.appendChild(s)
    }
  }, [])

  const switchView = (view) => {
    setActiveView(view)
  }

  return (
    <div className="h-screen flex overflow-hidden bg-slate-50 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Icon icon="lucide:graduation-cap" width="18" />
            </div>
            <span className="font-display font-medium text-lg tracking-tight text-slate-900">UMS-TOOLS</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <p className="px-3 text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Student Portal</p>

          <a
            onClick={() => switchView("dashboard")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "dashboard" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:layout-dashboard" width="18" />
            Dashboard
          </a>
          <a
            onClick={() => switchView("profile")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "profile" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:user" width="18" />
            Profile
          </a>
          <a
            onClick={() => switchView("courses")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "courses" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:book-open" width="18" />
            My Courses
          </a>
          <a
            onClick={() => switchView("schedule")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "schedule" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:calendar-days" width="18" />
            Schedule
          </a>
          <a
            onClick={() => switchView("grades")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "grades" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <iconify-icon icon="lucide:graduation-cap" width="18"></iconify-icon>
            Grades
          </a>
        </nav>

        <UserPanel />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header - on all pages but minimal on non-dashboard */}
        <header className="h-16 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-500 hover:text-slate-700">
              <Icon icon="lucide:menu" width="24" />
            </button>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="cursor-pointer">Student Portal</span>
              <Icon icon="lucide:chevron-right" width="12" />
              <span className="text-slate-900 font-medium">
                {activeView === "dashboard" && "Dashboard Overview"}
                {activeView === "profile" && "My Profile"}
                {activeView === "courses" && "My Courses"}
                {activeView === "schedule" && "Schedule"}
                {activeView === "grades" && "Grades"}
              </span>
            </div>
          </div>

          {/* Show season + notifications only on dashboard */}
          {activeView === "dashboard" && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Spring 2025
            </div>
            <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
              <Icon icon="lucide:bell" width="20" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button className="text-slate-500 hover:text-slate-700 transition-colors">
              <Icon icon="lucide:help-circle" width="20" />
            </button>
          </div>
          )}
        </header>

        <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
          {activeView === "dashboard" && <StudentDashboard />}
          {activeView === "profile" && <StudentProfile />}
          {activeView === "courses" && <StudentCourses />}
          {activeView === "schedule" && <StudentSchedule />}
          {activeView === "grades" && <StudentGrades />}
        </div>
      </main>
    </div>
  )
}

function StudentDashboard() {
  const { user } = useContext(AuthContext)
  const [notices, setNotices] = useState([])
  const [loadingNotices, setLoadingNotices] = useState(true)

  useEffect(() => {
    fetchNotices()
  }, [])

  const fetchNotices = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/announcements', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setNotices(data)
      }
    } catch (error) {
      console.error('Error fetching notices:', error)
    } finally {
      setLoadingNotices(false)
    }
  }

  return (
    <div className="page-section max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Welcome back, {user?.name?.split(' ')[0] || 'Student'}</h2>
          <p className="text-sm text-slate-500 mt-1">Here's what's happening in your academic life today.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-normal normal-case gap-2">
            <iconify-icon icon="lucide:calendar" width="16"></iconify-icon> This Semester
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Attendance Tracker */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-sm font-semibold text-slate-900">Attendance</h3>
            <span className="text-xs text-slate-500">This Semester</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F1F5F9" strokeWidth="8"></circle>
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#111827"
                    strokeWidth="8"
                    strokeLinecap="round"
                    style={{ strokeDasharray: "213, 251" }}
                  ></circle>
                </svg>
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-semibold text-slate-900">
                  85%
                </span>
              </div>
              <span className="text-xs font-medium text-slate-600">CS-201</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F1F5F9" strokeWidth="8"></circle>
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#EF4444"
                    strokeWidth="8"
                    strokeLinecap="round"
                    style={{ strokeDasharray: "175, 251" }}
                  ></circle>
                </svg>
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-semibold text-slate-900">
                  70%
                </span>
              </div>
              <span className="text-xs font-medium text-slate-600">CS-305</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F1F5F9" strokeWidth="8"></circle>
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeLinecap="round"
                    style={{ strokeDasharray: "230, 251" }}
                  ></circle>
                </svg>
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-semibold text-slate-900">
                  92%
                </span>
              </div>
              <span className="text-xs font-medium text-slate-600">CS-400</span>
            </div>
          </div>
        </div>

        {/* Fee Tracker */}
        <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Tuition Fees</h3>
              <p className="text-xs text-slate-500 mt-1">Due: Oct 30, 2025</p>
            </div>
            <span className="badge badge-sm badge-warning badge-outline">Pending</span>
          </div>

          <div className="flex justify-between text-xs font-medium mb-2">
            <span className="text-slate-600">$3,500 Paid</span>
            <span className="text-slate-900">Total: $5,000</span>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full mb-5 overflow-hidden">
            <div className="h-full bg-slate-900 rounded-full" style={{ width: "70%" }}></div>
          </div>

          <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case">
            Pay Remaining $1,500
          </button>
        </div>

        {/* Notice Board - Student-Specific Notices */}
        <div className="lg:col-span-4 lg:row-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
            <h3 className="text-sm font-semibold text-slate-900">Notices for You</h3>
            <Icon icon="lucide:bell" className="text-slate-400" />
          </div>
          <div className="flex-1 p-4 bg-slate-50 space-y-3 overflow-y-auto">
            {loadingNotices ? (
              <div className="text-center py-8 text-slate-500 text-sm">Loading notices...</div>
            ) : notices.length === 0 ? (
              <div className="text-center py-8">
                <Icon icon="lucide:bell-off" width="48" className="text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No notices available</p>
              </div>
            ) : (
              notices.slice(0, 3).map((notice) => (
                <div key={notice._id} className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
                  <div className="flex gap-2 mb-2">
                    <span className="badge badge-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                      {notice.target === 'both' ? 'ALL' : notice.target.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(notice.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">{notice.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {notice.content.length > 100 ? notice.content.substring(0, 100) + '...' : notice.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Active Quizzes */}
        <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-sm font-semibold text-slate-900">Active Quizzes</h3>
            <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-blue-50 rounded-lg text-blue-600 flex items-center justify-center mb-3">
                <Icon icon="lucide:code-2" width="16" />
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1">Data Structures</h4>
              <p className="text-xs text-slate-500 mb-3">Topic: Binary Trees</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-red-600">Ends in 2h</span>
                <button className="btn btn-xs bg-slate-900 hover:bg-slate-800 text-white border-none normal-case">
                  Start
                </button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-purple-50 rounded-lg text-purple-600 flex items-center justify-center mb-3">
                <Icon icon="lucide:database" width="16" />
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1">Database Systems</h4>
              <p className="text-xs text-slate-500 mb-3">Topic: Normalization</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-600">Open until Fri</span>
                <button className="btn btn-xs btn-outline border-slate-300 text-slate-700 hover:bg-slate-50 normal-case">
                  Details
                </button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-orange-50 rounded-lg text-orange-600 flex items-center justify-center mb-3">
                <Icon icon="lucide:globe" width="16" />
              </div>
              <h4 className="text-sm font-semibold text-slate-900 mb-1">Web Technologies</h4>
              <p className="text-xs text-slate-500 mb-3">Topic: REST APIs</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-600">Open until Sun</span>
                <button className="btn btn-xs btn-outline border-slate-300 text-slate-700 hover:bg-slate-50 normal-case">
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StudentProfile() {
  const { user } = useContext(AuthContext)

  return (
    <div className="page-section max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Profile Settings</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your profile and account preferences.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 font-normal normal-case">Cancel</button>
          <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case">Save Changes</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Avatar */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
            <div className="relative w-32 h-32 mb-4">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Student')}&background=111827&color=fff&size=200`} alt="Profile" className="w-full h-full rounded-full object-cover border-4 border-slate-50" />
              <button className="absolute bottom-0 right-0 bg-white border border-slate-200 w-8 h-8 rounded-full flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-50 transition-colors">
                <Icon icon="lucide:camera" width="14" />
              </button>
            </div>
            <h3 className="text-base font-semibold text-slate-900">{user?.name || 'Student'}</h3>
            <p className="text-sm text-slate-500 mt-1">Student • {user?.department || 'Department'}</p>

            <div className="mt-6 w-full pt-6 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Member since</span>
                <span className="text-slate-900 font-medium">Aug 2021</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Last login</span>
                <span className="text-slate-900 font-medium">Today</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-8">
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 mb-6 pb-4 border-b border-slate-100">Personal Information</h2>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Full Name</label>
                  <input type="text" defaultValue={user?.name || 'Student'} readOnly className="input input-bordered w-full text-slate-900 bg-slate-100 cursor-not-allowed" />
                  <p className="text-xs text-slate-500">Name cannot be changed.</p>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <input type="email" defaultValue={user?.email || 'student@university.edu'} readOnly className="input input-bordered w-full text-slate-900 bg-slate-100 cursor-not-allowed" />
                  <p className="text-xs text-slate-500">Email cannot be changed.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Student ID */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Student ID</label>
                  <div className="relative">
                    <input type="text" defaultValue="2021-CS-0492" readOnly className="input input-bordered w-full text-slate-900 bg-slate-100 cursor-not-allowed" />
                    <Icon icon="lucide:lock" width="14" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Location</label>
                  <input type="text" defaultValue="Bahaddarhat, BD" className="input input-bordered w-full text-sm" />
                </div>
              </div>

              {/* Bio */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Student Bio</label>
                <textarea rows="4" className="textarea textarea-bordered w-full text-sm leading-relaxed" defaultValue="Third-year Computer Science student passionate about AI and Web Development. President of the University Coding Club."></textarea>
                <p className="text-xs text-slate-500">Brief description for your profile card. URLs are hyperlinked.</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

function StudentCourses() {
  const [courses, setCourses] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableLoading, setAvailableLoading] = useState(false);
  const [showAvailableCourses, setShowAvailableCourses] = useState(false); // State to toggle between views
  const { user } = useContext(AuthContext);
  
  const api = {
    get: async (endpoint) => {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      return response.json();
    },
    post: async (endpoint, data) => {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response.json();
    },
    delete: async (endpoint) => {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      return response.json();
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch enrolled courses
        const enrolledCourses = await api.get('/student/courses');
        setCourses(enrolledCourses);
        
        // Fetch available courses based on student's department
        setAvailableLoading(true);
        const available = await api.get('/student/available-courses');
        setAvailableCourses(available);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
        setAvailableLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      const result = await api.post('/student/enroll-course', { courseId });
      if (result.message && result.message.includes('Successfully')) {
        // Refresh both lists after successful enrollment
        const enrolledCourses = await api.get('/student/courses');
        setCourses(enrolledCourses);
        
        const available = await api.get('/student/available-courses');
        setAvailableCourses(available);
        
        alert('Successfully enrolled in course!');
      } else {
        alert(result.message || 'Error enrolling in course');
      }
    } catch (error) {
      console.error('Error enrolling:', error);
      alert('Error enrolling in course');
    }
  };

  const handleUnenroll = async (courseId) => {
    if (!window.confirm('Are you sure you want to unenroll from this course?')) {
      return;
    }
    
    try {
      const result = await api.delete(`/student/unenroll-course/${courseId}`);
      if (result.message && result.message.includes('Successfully')) {
        // Refresh both lists after successful unenrollment
        const enrolledCourses = await api.get('/student/courses');
        setCourses(enrolledCourses);
        
        const available = await api.get('/student/available-courses');
        setAvailableCourses(available);
        
        alert('Successfully unenrolled from course!');
      } else {
        alert(result.message || 'Error unenrolling from course');
      }
    } catch (error) {
      console.error('Error unenrolling:', error);
      alert('Error unenrolling from course');
    }
  };

  // Toggle between enrolled courses and available courses
  const toggleView = () => {
    setShowAvailableCourses(!showAvailableCourses);
  };

  // Prepare courses for display based on current view
  const displayedCourses = showAvailableCourses ? 
    availableCourses.map(course => ({ ...course, isAvailable: true })) : 
    courses.map(course => ({ ...course, isEnrolled: true }));

  return (
    <div className="page-section max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">
            {showAvailableCourses ? 'Available Courses' : 'My Courses'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {showAvailableCourses 
              ? `Courses available in ${user?.department || 'your'} department` 
              : 'Current Semester • Spring 2024'}
          </p>
        </div>
        <button 
          onClick={toggleView}
          className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2"
        >
          <iconify-icon icon="lucide:plus" width="16"></iconify-icon> 
          {showAvailableCourses ? 'My Courses' : 'Add Course'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedCourses.map((course) => (
          <div 
            key={course._id} 
            className={`group bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer ${
              course.isAvailable ? 'opacity-90' : ''
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Icon icon="lucide:book-open" width="20" />
              </div>
              <span className={`badge badge-sm ${
                course.isAvailable 
                  ? 'badge-info badge-outline' 
                  : 'badge-success badge-outline'
              }`}>
                {course.isAvailable ? 'Available' : 'Enrolled'}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">{course.title}</h3>
            <p className="text-xs text-slate-500 mb-4">{course.code} • {course.department}</p>
            
            {!course.isAvailable && (
              <>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium text-slate-500">
                    <span>Progress</span>
                    <span>75%</span>
                  </div>
                  <div className="relative w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-indigo-600" style={{ width: "75%" }}></div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50">
                  <button 
                    onClick={() => handleUnenroll(course._id)}
                    className="w-full btn btn-sm bg-red-600 hover:bg-red-700 text-white border-none font-normal normal-case"
                  >
                    Unenroll from Course
                  </button>
                </div>
              </>
            )}
            
            {course.isAvailable && (
              <div className="mt-4 pt-4 border-t border-slate-50">
                <button 
                  onClick={() => handleEnroll(course._id)}
                  className="w-full btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case"
                >
                  Enroll in Course
                </button>
              </div>
            )}
          </div>
        ))}
        
        {displayedCourses.length === 0 && !loading && !availableLoading && (
          <div className="col-span-full text-center py-12">
            <Icon icon="lucide:book-open" width="48" className="text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              {showAvailableCourses ? 'No Available Courses' : 'No Enrolled Courses'}
            </h3>
            <p className="text-sm text-slate-500">
              {showAvailableCourses 
                ? 'There are no courses available for your department at the moment.' 
                : 'You are not enrolled in any courses yet.'}
            </p>
          </div>
        )}
        
        {(loading || availableLoading) && (
          <div className="col-span-full text-center py-12">
            Loading courses...
          </div>
        )}
      </div>
    </div>
  )
}

function StudentSchedule() {
  return (
    <div className="page-section max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Weekly Schedule</h2>
          <p className="text-sm text-slate-500 mt-1">October 16 - October 22</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 font-normal normal-case">Previous</button>
          <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case">Next</button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-6 border-b border-slate-100 bg-slate-50">
          <div className="p-3 text-center text-xs font-medium text-slate-400 border-r border-slate-100">Time</div>
          <div className="p-3 text-center text-xs font-semibold text-slate-700 border-r border-slate-100">Mon</div>
          <div className="p-3 text-center text-xs font-semibold text-slate-700 border-r border-slate-100">Tue</div>
          <div className="p-3 text-center text-xs font-semibold text-slate-700 border-r border-slate-100">Wed</div>
          <div className="p-3 text-center text-xs font-semibold text-slate-700 border-r border-slate-100">Thu</div>
          <div className="p-3 text-center text-xs font-semibold text-slate-700">Fri</div>
        </div>

        {/* Schedule Row 09:00 */}
        <div className="grid grid-cols-6 border-b border-slate-50 min-h-[80px]">
          <div className="p-3 text-xs text-slate-400 text-center border-r border-slate-100 bg-slate-50/50">09:00 AM</div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-blue-50 border border-blue-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-blue-700 truncate">Algorithms</p>
              <p className="text-[10px] text-blue-500">Room 304</p>
            </div>
          </div>
          <div className="border-r border-slate-100"></div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-blue-50 border border-blue-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-blue-700 truncate">Algorithms</p>
              <p className="text-[10px] text-blue-500">Room 304</p>
            </div>
          </div>
          <div className="border-r border-slate-100"></div>
          <div className="p-1">
            <div className="bg-blue-50 border border-blue-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-blue-700 truncate">Algorithms</p>
              <p className="text-[10px] text-blue-500">Room 304</p>
            </div>
          </div>
        </div>

        {/* Schedule Row 10:00 */}
        <div className="grid grid-cols-6 border-b border-slate-50 min-h-[80px]">
          <div className="p-3 text-xs text-slate-400 text-center border-r border-slate-100 bg-slate-50/50">10:00 AM</div>
          <div className="border-r border-slate-100"></div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-purple-50 border border-purple-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-purple-700 truncate">Database Sys.</p>
              <p className="text-[10px] text-purple-500">Lab A</p>
            </div>
          </div>
          <div className="border-r border-slate-100"></div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-purple-50 border border-purple-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-purple-700 truncate">Database Sys.</p>
              <p className="text-[10px] text-purple-500">Lab A</p>
            </div>
          </div>
          <div></div>
        </div>

        {/* Schedule Row 11:00 */}
        <div className="grid grid-cols-6 border-b border-slate-50 min-h-[80px]">
          <div className="p-3 text-xs text-slate-400 text-center border-r border-slate-100 bg-slate-50/50">11:00 AM</div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-orange-50 border border-orange-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-orange-700 truncate">Web Dev</p>
              <p className="text-[10px] text-orange-500">Online</p>
            </div>
          </div>
          <div className="border-r border-slate-100"></div>
          <div className="border-r border-slate-100 p-1">
            <div className="bg-orange-50 border border-orange-100 p-2 rounded h-full hover:shadow-sm transition-shadow">
              <p className="text-xs font-semibold text-orange-700 truncate">Web Dev</p>
              <p className="text-[10px] text-orange-500">Online</p>
            </div>
          </div>
          <div className="border-r border-slate-100"></div>
          <div></div>
        </div>
      </div>
    </div>
  )
}

function StudentGrades() {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const api = {
    get: async (endpoint) => {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      return response.json();
    }
  };

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const gradesData = await api.get('/student/grades');
        setGrades(gradesData);
      } catch (error) {
        console.error('Error fetching grades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  if (loading) {
    return (
      <div className="page-section max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Grade Report</h2>
            <p className="text-sm text-slate-500 mt-1">Loading grades...</p>
          </div>
          <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2">
            <iconify-icon icon="lucide:download" width="16"></iconify-icon> Download Transcript
          </button>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center">
          Loading grades...
        </div>
      </div>
    );
  }

  return (
    <div className="page-section max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Grade Report</h2>
          <p className="text-sm text-slate-500 mt-1">Cumulative GPA: 3.85</p>
        </div>
        <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2">
          <iconify-icon icon="lucide:download" width="16"></iconify-icon> Download Transcript
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="table table-sm w-full">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="font-medium">Course Name</th>
              <th className="font-medium">Code</th>
              <th className="font-medium">Credits</th>
              <th className="font-medium">Semester</th>
              <th className="font-medium">Grade</th>
            </tr>
          </thead>
          <tbody>
            {grades.length > 0 ? (
              grades.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 border-b border-slate-50">
                  <td className="font-medium text-slate-900">{item.course?.title || 'N/A'}</td>
                  <td className="text-xs font-mono text-slate-500">{item.course?.code || 'N/A'}</td>
                  <td className="text-slate-600">{item.course?.credits || 'N/A'}</td>
                  <td className="text-slate-600">Spring 2024</td>
                  <td>
                    {item.grade ? (
                      <span className="font-semibold text-slate-900">{item.grade}</span>
                    ) : (
                      <span className="badge badge-xs badge-warning badge-outline">In Progress</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-8 text-slate-500">
                  No grades available yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
