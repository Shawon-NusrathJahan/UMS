import { useState, useEffect, useContext } from "react"
import UserPanel from "../../components/UserPanel"
import api from "../../api/axios"
import { AuthContext } from "../../context/AuthContext"
import { Icon } from "@iconify/react"

export default function FacultyPortal() {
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
          <p className="px-3 text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Faculty Portal</p>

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
            <Icon icon="lucide:user-circle" width="18" />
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
            onClick={() => switchView("grade-entry")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "grade-entry" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:clipboard-check" width="18" />
            Grade Entry
          </a>
          <a
            onClick={() => switchView("student-detail")}
            className={`nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors ${activeView === "student-detail" ? "active bg-slate-100 text-slate-900 font-medium" : ""}`}
          >
            <Icon icon="lucide:users-2" width="18" />
            Student Detail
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
              <span className="cursor-pointer">Faculty Portal</span>
              <Icon icon="lucide:chevron-right" width="12" />
              <span className="text-slate-900 font-medium">
                {activeView === "dashboard" && "Dashboard Overview"}
                {activeView === "profile" && "Faculty Profile"}
                {activeView === "courses" && "My Courses"}
                {activeView === "grade-entry" && "Grade Entry"}
                {activeView === "student-detail" && "Student Detail"}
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
          {activeView === "dashboard" && <FacultyDashboard user={user} />}
          {activeView === "profile" && <FacultyProfile user={user} />}
          {activeView === "courses" && <FacultyCourses switchView={switchView} />}
          {activeView === "grade-entry" && <FacultyGradeEntry />}
          {activeView === "student-detail" && <FacultyStudentDetail />}
        </div>
      </main>
    </div>
  )
}

function FacultyDashboard({ user }) {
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
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">
            Welcome back, {user?.name || 'Faculty Member'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">Here's an overview of your teaching activities today.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-normal normal-case gap-2">
            <iconify-icon icon="lucide:calendar" width="16"></iconify-icon> This Semester
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Courses</p>
              <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">5</h3>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Icon icon="lucide:book-open" width="20" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="text-slate-600">Teaching hours:</span>
            <span className="text-slate-900 font-medium">18h/week</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Students</p>
              <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">184</h3>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <Icon icon="lucide:users" width="20" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="text-slate-600">Across all courses</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Pending Grades</p>
              <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">27</h3>
            </div>
            <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
              <Icon icon="lucide:clipboard-check" width="20" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded font-medium">Urgent</span>
            <span className="text-slate-400">Due in 3 days</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Salary Status</p>
              <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">$8,500</h3>
            </div>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <Icon icon="lucide:dollar-sign" width="20" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-medium">Disbursed</span>
            <span className="text-slate-400">Oct 2025</span>
          </div>
        </div>
      </div>

      {/* Teaching Load Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-display font-medium text-slate-900">Teaching Load Balance</h3>
            <button className="text-xs text-indigo-600 font-medium hover:text-indigo-700">View Schedule</button>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Lecture Hours</span>
                  <span className="text-sm text-slate-500">12h/week</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Office Hours</span>
                  <span className="text-sm text-slate-500">6h/week</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-600 rounded-full" style={{ width: "40%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Research Time</span>
                  <span className="text-sm text-slate-500">8h/week</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: "53%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">Admin Tasks</span>
                  <span className="text-sm text-slate-500">4h/week</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-600 rounded-full" style={{ width: "27%" }}></div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-900">Total Working Hours</span>
                <span className="text-2xl font-bold text-slate-900">30h/week</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Notices & Announcements - Full Width Section */}
      <div className="space-y-4">
        <h3 className="font-display text-xl font-medium tracking-tight text-slate-900">Notices & Announcements</h3>

        {loadingNotices ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <div className="text-slate-500">Loading notices...</div>
          </div>
        ) : notices.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <Icon icon="lucide:bell-off" width="48" className="text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No Notices Available</h3>
            <p className="text-sm text-slate-500">There are no notices for faculty at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {notices.slice(0, 3).map((notice) => (
              <div key={notice._id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex gap-3 mb-3">
                    <span className="badge badge-sm bg-indigo-50 text-indigo-700 border-indigo-200">
                      {notice.target === 'both' ? 'ALL' : notice.target.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400 ml-auto">
                      {new Date(notice.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{notice.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{notice.content}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Icon icon="lucide:user" width="14" />
                    <span>Posted by {notice.author?.name || 'Admin'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FacultyProfile({ user }) {
  const [tab, setTab] = useState("bio")

const [profile, setProfile] = useState(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await api.get("/faculty/profile")
      setProfile(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  fetchProfile()
}, [])

const handleUpdateProfile = async () => {
  try {
    await api.put("/faculty/profile", profile)
    alert("Profile updated successfully")
  } catch (err) {
    console.error(err)
  }
}

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Faculty Profile</h2>
          <p className="text-sm text-slate-500 mt-1">Your academic credentials and professional information.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 font-normal normal-case gap-2">
            <iconify-icon icon="lucide:download" width="16"></iconify-icon> Download CV
          </button>
          <button onClick={handleUpdateProfile} className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2">
            <iconify-icon icon="lucide:edit" width="16"></iconify-icon> Edit Profile
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600" />

        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-6 -mt-16">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-xl border-4 border-white bg-slate-100 overflow-hidden flex items-center justify-center">
                <Icon icon="lucide:user" width="48" className="text-slate-400" />
              </div>
            </div>

            <div className="flex-1 mt-16 md:mt-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{profile?.name || 'Faculty Member'}</h3>
                  <p className="text-slate-600 mt-1">{profile?.designation || 'Faculty'} of {profile?.department || 'Department'}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Icon icon="lucide:mail" width="14" />
                      {profile?.email || 'faculty@university.edu'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon icon="lucide:phone" width="14" />
                      +1 (555) 123-4567
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                  <span className="badge badge-sm bg-indigo-50 text-indigo-700 border-indigo-200">Full-Time</span>
                  <span className="badge badge-sm bg-emerald-50 text-emerald-700 border-emerald-200">PhD</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">12</p>
                  <p className="text-xs text-slate-500 mt-1">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">45</p>
                  <p className="text-xs text-slate-500 mt-1">Publications</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">28</p>
                  <p className="text-xs text-slate-500 mt-1">Thesis Supervised</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">4.8</p>
                  <p className="text-xs text-slate-500 mt-1">Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="border-b border-slate-200">
          <div className="flex gap-1 p-2">
            <button onClick={() => setTab('bio')} className={`profile-tab px-4 py-2 text-sm font-medium rounded-md ${tab==='bio' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>Biography</button>
            <button onClick={() => setTab('education')} className={`profile-tab px-4 py-2 text-sm font-medium rounded-md ${tab==='education' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>Education</button>
            <button onClick={() => setTab('research')} className={`profile-tab px-4 py-2 text-sm font-medium rounded-md ${tab==='research' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>Research Interests</button>
            <button onClick={() => setTab('publications')} className={`profile-tab px-4 py-2 text-sm font-medium rounded-md ${tab==='publications' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>Publications</button>
            <button onClick={() => setTab('supervision')} className={`profile-tab px-4 py-2 text-sm font-medium rounded-md ${tab==='supervision' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>Supervision</button>
          </div>
        </div>

        <div className="p-6">
          {tab === 'bio' && (
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-3">About {profile?.name || 'Faculty Member'}</h4>
              <p className="text-slate-600 leading-relaxed mb-4">{profile?.name || 'Faculty Member'} is a distinguished {profile?.designation || 'Faculty'} of {profile?.department || 'Department'} with extensive experience in academia. Their expertise spans across various areas of study and they are committed to academic excellence and student success.</p>
              <p className="text-slate-600 leading-relaxed">Known for their dedication to education and research, {profile?.name?.split(' ')[0] || 'they'} actively contributes to the academic community and supports student development.</p>
            </div>
          )}

          {tab === 'education' && (
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Academic Qualifications</h4>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <iconify-icon icon="lucide:graduation-cap" className="text-indigo-600" width="24"></iconify-icon>
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-semibold text-slate-900">Ph.D. in Computer Science</h5>
                    <p className="text-sm text-slate-600">Massachusetts Institute of Technology (MIT)</p>
                    <p className="text-xs text-slate-500 mt-1">2010 - 2014 • Dissertation: "Advanced Graph Algorithms for Big Data"</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <iconify-icon icon="lucide:book-open" className="text-purple-600" width="24"></iconify-icon>
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-semibold text-slate-900">M.S. in Computer Science</h5>
                    <p className="text-sm text-slate-600">Stanford University</p>
                    <p className="text-xs text-slate-500 mt-1">2008 - 2010 • GPA: 3.95/4.0</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon icon="lucide:award" width="24" className="text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-semibold text-slate-900">B.S. in Computer Science</h5>
                    <p className="text-sm text-slate-600">University of California, Berkeley</p>
                    <p className="text-xs text-slate-500 mt-1">2004 - 2008 • Summa Cum Laude</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'research' && (
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Research Areas</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md text-sm font-medium">Algorithms</span>
                <span className="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-md text-sm font-medium">Data Structures</span>
                <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-sm font-medium">Database Systems</span>
                <span className="px-3 py-1.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-md text-sm font-medium">Computational Complexity</span>
                <span className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-md text-sm font-medium">Machine Learning</span>
                <span className="px-3 py-1.5 bg-pink-50 text-pink-700 border border-pink-200 rounded-md text-sm font-medium">Distributed Systems</span>
              </div>

              <h4 className="text-md font-semibold text-slate-900 mb-3">Current Research Projects</h4>
              <div className="space-y-3">
                <div className="p-4 border border-slate-200 rounded-lg">
                  <h5 className="text-sm font-semibold text-slate-900 mb-1">Efficient Graph Processing on Modern Hardware</h5>
                  <p className="text-xs text-slate-600 mb-2">Funded by NSF • 2023 - 2026</p>
                  <p className="text-sm text-slate-600">Developing novel algorithms for large-scale graph processing using GPU acceleration and distributed computing.</p>
                </div>
                <div className="p-4 border border-slate-200 rounded-lg">
                  <h5 className="text-sm font-semibold text-slate-900 mb-1">Query Optimization in NoSQL Databases</h5>
                  <p className="text-xs text-slate-600 mb-2">Industry Partnership • 2024 - Present</p>
                  <p className="text-sm text-slate-600">Collaborating with tech companies to improve query performance in modern NoSQL database systems.</p>
                </div>
              </div>
            </div>
          )}

          {tab === 'publications' && (
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Selected Publications</h4>
              <div className="space-y-4">
                <div className="p-4 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="text-sm font-semibold text-slate-900 flex-1">Scalable Graph Algorithms for Social Network Analysis</h5>
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 flex-shrink-0 ml-2">
                      <Icon icon="lucide:external-link" width="16" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">S. Mitchell, J. Chen, A. Patel</p>
                  <p className="text-xs text-slate-500">Proceedings of ACM SIGMOD 2024 • Citations: 87</p>
                </div>

                <div className="p-4 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="text-sm font-semibold text-slate-900 flex-1">Optimal Index Selection in Distributed Databases</h5>
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 flex-shrink-0 ml-2">
                      <Icon icon="lucide:external-link" width="16" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">S. Mitchell, K. Lee</p>
                  <p className="text-xs text-slate-500">IEEE Transactions on Knowledge and Data Engineering 2023 • Citations: 124</p>
                </div>

                <div className="p-4 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="text-sm font-semibold text-slate-900 flex-1">A Survey of Modern Query Processing Techniques</h5>
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 flex-shrink-0 ml-2">
                      <Icon icon="lucide:external-link" width="16" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">S. Mitchell, R. Williams, M. Taylor</p>
                  <p className="text-xs text-slate-500">ACM Computing Surveys 2022 • Citations: 203</p>
                </div>

                <button className="w-full py-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All 45 Publications →</button>
              </div>
            </div>
          )}

          {tab === 'supervision' && (
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Thesis Supervision History</h4>

              <div className="mb-6">
                <h5 className="text-sm font-semibold text-slate-700 mb-3">Current Supervisions (4)</h5>
                <div className="space-y-3">
                  <div className="flex gap-3 p-3 border border-slate-200 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Icon icon="lucide:user" width="20" className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <h6 className="text-sm font-semibold text-slate-900">Michael Chen</h6>
                      <p className="text-xs text-slate-600">PhD Candidate • 2022 - Present</p>
                      <p className="text-xs text-slate-500 mt-1">Topic: "Distributed Query Processing in Cloud Environments"</p>
                    </div>
                    <span className="badge badge-xs bg-blue-50 text-blue-700 h-fit">In Progress</span>
                  </div>

                  <div className="flex gap-3 p-3 border border-slate-200 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Icon icon="lucide:user" width="20" className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <h6 className="text-sm font-semibold text-slate-900">Emily Rodriguez</h6>
                      <p className="text-xs text-slate-600">Masters Student • 2023 - Present</p>
                      <p className="text-xs text-slate-500 mt-1">Topic: "Machine Learning for Query Optimization"</p>
                    </div>
                    <span className="badge badge-xs bg-blue-50 text-blue-700 h-fit">In Progress</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-slate-700 mb-3">Completed Supervisions (24)</h5>
                <div className="space-y-2">
                  <div className="flex gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Icon icon="lucide:user" width="20" className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <h6 className="text-sm font-semibold text-slate-900">David Park</h6>
                      <p className="text-xs text-slate-600">PhD • Graduated 2023</p>
                      <p className="text-xs text-slate-500 mt-1">Now: Senior Research Scientist at Google</p>
                    </div>
                    <span className="badge badge-xs bg-emerald-50 text-emerald-700 h-fit">Completed</span>
                  </div>

                  <div className="flex gap-3 p-3 border border-slate-200 rounded-lg bg-slate-50">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Icon icon="lucide:user" width="20" className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <h6 className="text-sm font-semibold text-slate-900">Priya Sharma</h6>
                      <p className="text-xs text-slate-600">Masters • Graduated 2023</p>
                      <p className="text-xs text-slate-500 mt-1">Now: Software Engineer at Microsoft</p>
                    </div>
                    <span className="badge badge-xs bg-emerald-50 text-emerald-700 h-fit">Completed</span>
                  </div>

                  <button className="w-full py-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All Completed Supervisions →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function FacultyCourses({ switchView }) {
  const [courses, setCourses] = useState([])

  useEffect(() => {
  const fetchCourses = async () => {
    const res = await api.get("/faculty/courses")
    setCourses(res.data)
  }
  fetchCourses()
}, [])


  return (
    <div className="page-section max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">My Courses</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your teaching schedule and course materials.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 font-normal normal-case gap-2">
            <iconify-icon icon="lucide:filter" width="16"></iconify-icon> Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map(course => (
  <div key={course._id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden text-black">
    <div className="p-6">
      <h3 className="text-lg font-semibold">{course.title}</h3>
      <p className="text-sm text-slate-500">{course.code}</p>

      <div className="flex gap-2 mt-4">
        <button
          className="btn btn-sm bg-indigo-600 text-white flex-1"
          onClick={() => switchView("grade-entry")}
        >
          View Materials
        </button>
      </div>
    </div>
  </div>
))}
        {/* Additional course cards can remain similar (omitted for brevity) */}
      </div>
    </div>
  )
}

function FacultyGradeEntry() {

  const [courses, setCourses] = useState([])
const [selectedCourse, setSelectedCourse] = useState("")
const [students, setStudents] = useState([])

useEffect(() => {
  api.get("/faculty/courses").then(res => setCourses(res.data))
}, [])

useEffect(() => {
  if (!selectedCourse) return
  api.get(`/faculty/courses/${selectedCourse}/students`)
    .then(res => setStudents(res.data))
}, [selectedCourse])

  return (
    <div className="page-section max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Grade Entry</h2>
          <p className="text-sm text-slate-500 mt-1">Enter and manage student grades for your courses.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 font-normal normal-case gap-2">
            <iconify-icon icon="lucide:upload" width="16"></iconify-icon> Import CSV
          </button>
          <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2">
            <iconify-icon icon="lucide:save" width="16"></iconify-icon> Save Changes
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h3 className="font-medium text-black mb-4">Select Grade Assessment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-black mb-2">Course</label>
            <select
  onChange={(e) => setSelectedCourse(e.target.value)}
  className="select select-bordered w-full text-black bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500"
>
  <option value="">Select course</option>
  {courses.map(c => (
    <option key={c._id} value={c._id}>
      {c.code} - {c.title}
    </option>
  ))}
</select>

          </div>
          <div>
            <label className="block text-sm font-medium text-black mb-2">Assessment Type</label>
            <select className="select select-bordered w-full text-black bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500" defaultValue="Mid-Term Exam">
              <option>Mid-Term Exam</option>
              <option>Final Exam</option>
              <option>Assignment 1</option>
              <option>Assignment 2</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-slate-50 text-black">
              <tr>
                <th className="font-semibold text-black">ID</th>
                <th className="font-semibold text-black">Student Name</th>
                <th className="font-semibold text-black">Email</th>
                <th className="font-semibold text-center text-black">Attendance %</th>
                <th className="font-semibold text-center text-black">Grade</th>
                <th className="font-semibold text-center text-black">Status</th>
                <th className="font-semibold text-center text-black">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(enrollment => (
  <tr key={enrollment._id}>
    <td className="text-black">{enrollment.student._id}</td>
    <td className="text-black">{enrollment.student.name}</td>
    <td className="text-black">{enrollment.student.email}</td>
    <td>
      <input
        defaultValue={enrollment.grade || ""}
        onBlur={(e) =>
          api.put(`/faculty/enrollments/${enrollment._id}/grade`, {
            grade: e.target.value
          })
        }
        className="input text-black input-bordered input-sm w-20 text-center"
      />
    </td>
  </tr>
))}
              {/* Additional rows omitted for brevity, but could be added similarly */}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
          <span className="text-sm text-black">Showing {students.length} of {students.length} students</span>
          <div className="flex gap-2">
            <button className="btn btn-sm btn-outline border-slate-300">Previous</button>
            <button className="btn btn-sm btn-outline border-slate-300">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FacultyStudentDetail() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get("/faculty/students");
        setStudents(res.data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStudents();
  }, []);

  // Filter students based on search term
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-section max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Student Detail</h2>
          <p className="text-sm text-slate-500 mt-1">Search and view individual student academic records.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm text-black">
        <div className="relative">
          <Icon icon="lucide:search" width="18" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by student ID, name, or email..." 
            className="text-black input input-bordered w-full pl-12 bg-slate-50" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8 text-slate-500">Loading students...</div>
      ) : filteredStudents.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          {searchTerm ? "No students match your search." : "No students enrolled in your courses."}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredStudents.map(student => (
            <div key={student._id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div className="p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Icon icon="lucide:user" width="24" className="text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">{student.name}</h3>
                    <p className="text-sm text-slate-500">ID: {student._id || 'N/A'} • {student.department || 'N/A'}</p>
                    <p className="text-xs text-slate-400 mt-1">{student.email}</p>
                  </div>
                  <span className="badge badge-sm bg-emerald-50 text-emerald-700 h-fit">Active</span>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">GPA</p>
                    <p className="text-lg font-semibold text-slate-900">3.7</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Semester</p>
                    <p className="text-sm font-medium text-slate-700">6th</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Attendance</p>
                    <p className="text-lg font-semibold text-emerald-600">92%</p>
                  </div>
                </div>

          
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

