"use client"

import React, { useEffect, useState, useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import { Icon } from "@iconify/react"
import { 
  Megaphone, 
  X, 
  AlertCircle, 
  Type, 
  Users, 
  Info, 
  FileText, 
  CheckCircle, 
  Send, 
  Trash2, 
  AlertTriangle,
  ChevronDown,
  Eye,
  MoreHorizontal
} from "lucide-react"

export default function AdminPortal() {
  const [activePage, setActivePage] = useState("dashboard")
  const { user, logout } = useContext(AuthContext)
  const [showNoticeModal, setShowNoticeModal] = useState(false)
  const [notices, setNotices] = useState([])
  const [loadingNotices, setLoadingNotices] = useState(false)
  const [students, setStudents] = useState([])
  const [loadingStudents, setLoadingStudents] = useState(false)
  const [faculty, setFaculty] = useState([])
  const [loadingFaculty, setLoadingFaculty] = useState(false)
  const [departments, setDepartments] = useState([])
  const [loadingDepartments, setLoadingDepartments] = useState(false)
  const [courses, setCourses] = useState([])
  const [loadingCourses, setLoadingCourses] = useState(false)
  const [showDeptModal, setShowDeptModal] = useState(false)
  const [deptEditData, setDeptEditData] = useState(null)
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [courseEditData, setCourseEditData] = useState(null)
  const [showStudentModal, setShowStudentModal] = useState(false)
  const [showFacultyModal, setShowFacultyModal] = useState(false)
  const [userEditData, setUserEditData] = useState(null)
  const [recentStudents, setRecentStudents] = useState([])
  const [stats, setStats] = useState({ students: 0, faculty: 0 })
  const [deleteModalData, setDeleteModalData] = useState({ show: false, noticeId: null, noticeTitle: '' })

  useEffect(() => {
    // Load Iconify web component if not already present
    if (!customElements.get("iconify-icon")) {
      const s = document.createElement("script")
      s.src = "https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"
      s.async = true
      document.head.appendChild(s)
    }
  }, [])

  // Initial data load - fetch common collections once
  useEffect(() => {
    fetchStats()
    fetchDepartments()
    fetchFaculty()
  }, [])

  // Fetch view-specific data when page changes
  useEffect(() => {
    if (activePage === "notices") {
      fetchNotices()
    } else if (activePage === "students") {
      fetchStudents()
    } else if (activePage === "courses") {
      fetchCourses()
    } else if (activePage === "dashboard") {
      fetchStats() // Refresh stats when returning to dashboard
    }
  }, [activePage])

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const users = await response.json()
        const allStudents = users.filter(u => u.role === 'student')
        const studentCount = allStudents.length
        const facultyCount = users.filter(u => u.role === 'faculty').length
        setStats({ students: studentCount, faculty: facultyCount })
        
        // Set recent students (last 5)
        const sorted = [...allStudents].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setRecentStudents(sorted.slice(0, 5))
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const fetchStudents = async () => {
    setLoadingStudents(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/admin/students', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setStudents(data)
      } else {
        console.error('Failed to fetch students')
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoadingStudents(false)
    }
  }

  const fetchFaculty = async () => {
    setLoadingFaculty(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/admin/faculty', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setFaculty(data)
      } else {
        console.error('Failed to fetch faculty')
      }
    } catch (error) {
      console.error('Error fetching faculty:', error)
    } finally {
      setLoadingFaculty(false)
    }
  }

  const fetchDepartments = async () => {
    setLoadingDepartments(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/admin/departments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setDepartments(data)
      }
    } catch (error) {
      console.error('Error fetching departments:', error)
    } finally {
      setLoadingDepartments(false)
    }
  }

  const fetchCourses = async () => {
    setLoadingCourses(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/admin/courses', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setCourses(data)
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoadingCourses(false)
    }
  }

  const fetchNotices = async () => {
    setLoadingNotices(true)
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
      } else {
        console.error('Failed to fetch notices')
      }
    } catch (error) {
      console.error('Error fetching notices:', error)
    } finally {
      setLoadingNotices(false)
    }
  }

  const handleDeleteClick = (noticeId, noticeTitle) => {
    setDeleteModalData({ show: true, noticeId, noticeTitle })
  }

  const handleDeleteConfirm = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost:5000/api/announcements/${deleteModalData.noticeId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        // Remove notice from local state immediately
        setNotices(notices.filter(notice => notice._id !== deleteModalData.noticeId))
        setDeleteModalData({ show: false, noticeId: null, noticeTitle: '' })
      } else {
        const data = await response.json()
        alert(data.message || 'Failed to delete notice')
      }
    } catch (error) {
      console.error('Error deleting notice:', error)
      alert('Network error. Please try again.')
    }
  }

  const handleDeleteCancel = () => {
    setDeleteModalData({ show: false, noticeId: null, noticeTitle: '' })
  }

  const navItemClass = (id) =>
    `nav-item cursor-pointer flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
      activePage === id ? "bg-slate-50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`

  const handleLogout = () => {
    logout()
    // Redirect to login page
    window.location.href = '/login'
  }

  return (
    <div className="bg-slate-50 font-sans text-slate-600 antialiased h-screen flex overflow-hidden selection:bg-indigo-100 selection:text-indigo-700">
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
          <p className="px-3 text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Main</p>

          <div onClick={() => setActivePage("dashboard")} className={navItemClass("dashboard")}>
            <Icon icon="lucide:layout-dashboard" width="18" />
            Dashboard
          </div>
          <div onClick={() => setActivePage("departments")} className={navItemClass("departments")}>
            <Icon icon="lucide:building-2" width="18" />
            Departments
          </div>
          <div onClick={() => setActivePage("courses")} className={navItemClass("courses")}>
            <Icon icon="lucide:book-open" width="18" />
            Courses
          </div>

          <p className="px-3 text-xs font-medium text-slate-400 uppercase tracking-wider mt-6 mb-2">People</p>

          <div onClick={() => setActivePage("students")} className={navItemClass("students")}>
            <Icon icon="lucide:users" width="18" />
            Students
          </div>
          <div onClick={() => setActivePage("faculty")} className={navItemClass("faculty")}>
            <Icon icon="lucide:presentation" width="18" />
            Faculty
          </div>

          <p className="px-3 text-xs font-medium text-slate-400 uppercase tracking-wider mt-6 mb-2">Finance &amp; Info</p>

          <div onClick={() => setActivePage("fees")} className={navItemClass("fees")}>
            <Icon icon="lucide:credit-card" width="18" />
            Fee Management
          </div>
          <div onClick={() => setActivePage("transactions")} className={navItemClass("transactions")}>
            <Icon icon="lucide:banknote" width="18" />
            Transactions
          </div>
          <div onClick={() => setActivePage("notices")} className={navItemClass("notices")}>
            <Icon icon="lucide:bell" width="18" />
            Notices
          </div>
        </nav>

        <div style={{ padding: 16, borderTop: "1px solid #F3F4F6" }}>
          <button 
            onClick={handleLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "8px 12px", fontSize: 14, color: "#6B7280" }}
            className="hover:bg-slate-50 rounded-md transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em" viewBox="0 0 24 24" data-stroke-width="1.5" style={{ fontSize: 18 }}><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m16 17l5-5l-5-5m5 5H9m0 9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path></svg>
            <span>Sign Out</span>
          </button>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <div className="avatar placeholder">
              <div className="bg-neutral text-neutral-content rounded-full w-8 h-8">
                <span className="text-sm font-medium">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {user?.name || 'Admin'}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {user?.email || 'admin@ums.edu'}
              </p>
            </div>
            <Icon icon="lucide:chevron-up" width="16" className="text-slate-400" />
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-full relative">
        <header className="h-16 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-500 hover:text-slate-700">
              <Icon icon="lucide:menu" width="24" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="cursor-pointer">Admin Portal</span>
              <Icon icon="lucide:chevron-right" width="12" />
              <span className="text-slate-900 font-medium">
                {activePage === "dashboard" && "Dashboard Overview"}
                {activePage === "students" && "Students"}
                {activePage === "departments" && "Departments"}
                {activePage === "courses" && "Course Management"}
                {activePage === "faculty" && "Faculty Members"}
                {activePage === "fees" && "Fee Structure & Payments"}
                {activePage === "transactions" && "Transaction History"}
                {activePage === "notices" && "Notices & Announcements"}
              </span>
            </div>
          </div>

          {/* Show season + notifications + search only on dashboard */}
          {activePage === "dashboard" && (
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Icon icon="lucide:search" width="16" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search anything..." className="pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 w-64 text-slate-600 placeholder:text-slate-400 transition-all" />
            </div>
            <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
              <Icon icon="lucide:bell" width="20" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </button>
            <button className="text-slate-500 hover:text-slate-700 transition-colors">
              <Icon icon="lucide:help-circle" width="20" />
            </button>
          </div>
          )}
        </header>

        <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "dashboard" ? "" : "hidden"}`}>
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Dashboard</h2>
                <p className="text-sm text-slate-500 mt-1">Overview of university metrics and activities.</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-sm btn-outline border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-normal normal-case gap-2">
                  <Icon icon="lucide:calendar" width="16" /> Last 30 Days
                </button>
                <button className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none font-normal normal-case gap-2">
                  <Icon icon="lucide:download" width="16" /> Report
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Students</p>
                    <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">{stats.students.toLocaleString()}</h3>
                  </div>
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                    <Icon icon="lucide:users" width="20" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                    <Icon icon="lucide:trending-up" width="12" /> 12%
                  </span>
                  <span className="text-slate-400">vs last semester</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Faculty Members</p>
                    <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">{stats.faculty.toLocaleString()}</h3>
                  </div>
                  <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                    <Icon icon="lucide:graduation-cap" width="20" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                    <Icon icon="lucide:trending-up" width="12" /> 4%
                  </span>
                  <span className="text-slate-400">vs last year</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Course Revenue</p>
                    <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">$2.4M</h3>
                  </div>
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <Icon icon="lucide:dollar-sign" width="20" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                    <Icon icon="lucide:trending-down" width="12" /> 1%
                  </span>
                  <span className="text-slate-400">vs last month</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">New Applications</p>
                    <h3 className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">1,204</h3>
                  </div>
                  <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                    <Icon icon="lucide:file-text" width="20" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Needs review:</span>
                  <span className="text-slate-700 font-medium">45</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-display font-medium text-slate-900">Recent Admissions</h3>
                  <button className="text-xs text-indigo-600 font-medium hover:text-indigo-700">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="table table-sm w-full">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                      <tr>
                        <th>Student</th>
                        <th>Department</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentStudents.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="text-center py-4 text-slate-500 text-xs">No recent admissions.</td>
                        </tr>
                      ) : (
                        recentStudents.map((student) => (
                          <tr key={student._id} className="hover:bg-slate-50 border-b border-slate-50">
                            <td>
                              <div className="flex items-center gap-3">
                                <div className="mask mask-squircle w-8 h-8 bg-slate-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                                  {student.name.charAt(0)}
                                </div>
                                <div>
                                  <div className="font-medium text-slate-900 text-xs">{student.name}</div>
                                  <div className="text-[10px] text-slate-500">{student.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="text-xs text-slate-600">{student.department || 'N/A'}</td>
                            <td className="text-xs text-slate-500">
                              {new Date(student.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                            <td><div className="badge badge-xs badge-success badge-outline">Admitted</div></td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 flex flex-col">
                <h3 className="font-display font-medium text-slate-900 mb-4">Department Distribution</h3>
                <div className="flex-1 space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700">Engineering</span>
                      <span className="text-slate-500">45%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700">Arts &amp; Humanities</span>
                      <span className="text-slate-500">25%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700">Business</span>
                      <span className="text-slate-500">20%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "20%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700">Medicine</span>
                      <span className="text-slate-500">10%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: "10%" }}></div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <button className="w-full py-2 text-xs text-slate-500 hover:text-indigo-600 border border-dashed border-slate-200 rounded hover:border-indigo-200 hover:bg-indigo-50 transition-all">Download Detailed PDF</button>
                </div>
              </div>
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "students" ? "" : "hidden"}`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Students</h2>
                <p className="text-sm text-slate-500 mt-1">Manage student records, enrollments, and status.</p>
              </div>
              <div className="flex gap-2">
                <div className="join">
                  <input className="input input-sm input-bordered join-item focus:outline-none" placeholder="Search students..." />
                  <select className="select select-sm select-bordered join-item focus:outline-none" defaultValue="">
                    <option value="">All Departments</option>
                    {departments.map(d => (
                      <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                  </select>
                  <button className="btn btn-sm join-item bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600 normal-case font-normal">Filter</button>
                </div>
                <button 
                  onClick={() => {
                    setUserEditData(null);
                    setShowStudentModal(true);
                  }}
                  className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
                >
                  <Icon icon="lucide:plus" width="16" /> Add Student
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead className="bg-slate-50 text-slate-500 font-medium text-xs uppercase">
                    <tr>
                      <th>
                        <label>
                          <input type="checkbox" className="checkbox checkbox-xs rounded-sm checkbox-primary" />
                        </label>
                      </th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Enrollment</th>
                      <th>Fees Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {loadingStudents ? (
                      <tr>
                        <td colSpan="6" className="text-center py-10 text-slate-500">Loading students...</td>
                      </tr>
                    ) : students.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-10 text-slate-500">No students found.</td>
                      </tr>
                    ) : (
                      students.map((student) => (
                        <tr key={student._id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <th>
                            <label>
                              <input type="checkbox" className="checkbox checkbox-xs rounded-sm checkbox-primary" />
                            </label>
                          </th>
                          <td>
                            <div className="flex items-center space-x-3">
                              <div className="avatar">
                                <div className="mask mask-squircle w-9 h-9 bg-slate-100 flex items-center justify-center text-indigo-600 font-bold">
                                  {student.name.charAt(0)}
                                </div>
                              </div>
                              <div>
                                <div className="font-medium text-slate-900 cursor-pointer hover:text-indigo-600" onClick={() => setActivePage("student-profile")}>{student.name}</div>
                                <div className="text-xs text-slate-500">{student.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="text-slate-600">{student.department || 'N/A'}</td>
                          <td>
                            <span className="text-xs text-slate-500">Sem 1</span>
                          </td>
                          <td><span className="badge badge-sm badge-success badge-outline">Paid</span></td>
                          <td>
                            <button className="btn btn-ghost btn-xs text-slate-400 hover:text-indigo-600" onClick={() => setActivePage("student-profile")}>
                              <Eye size={16} />
                            </button>
                            <button 
                              onClick={() => {
                                setUserEditData(student);
                                setShowStudentModal(true);
                              }}
                              className="btn btn-ghost btn-xs text-slate-400 hover:text-indigo-600"
                            >
                              <Icon icon="lucide:edit-2" width="16" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                  <tfoot className="bg-slate-50">
                    <tr>
                      <td colSpan="6" className="text-center py-2">
                        <div className="join">
                          <button className="join-item btn btn-xs btn-outline border-slate-300 text-slate-500 font-normal">«</button>
                          <button className="join-item btn btn-xs btn-outline border-slate-300 bg-white text-slate-900 font-medium">Page 1</button>
                          <button className="join-item btn btn-xs btn-outline border-slate-300 text-slate-500 font-normal">Page 2</button>
                          <button className="join-item btn btn-xs btn-outline border-slate-300 text-slate-500 font-normal">»</button>
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </section>

          <section className={`page-section max-w-5xl mx-auto ${activePage === "student-profile" ? "" : "hidden"}`}>
            <button onClick={() => setActivePage("students")} className="flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 mb-4 transition-colors">
              <Icon icon="lucide:arrow-left" width="16" /> Back to Students
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 text-center">
                  <div className="avatar mb-4">
                    <div className="w-24 rounded-full ring ring-indigo-50 ring-offset-base-100 ring-offset-2">
                      <img src="https://i.pravatar.cc/150?u=10" alt="Student" />
                    </div>
                  </div>
                  <h2 className="text-xl font-display font-medium text-slate-900">Nerdy Fellow</h2>
                  <p className="text-sm text-slate-500">Computer Science</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <button className="btn btn-sm btn-outline border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-normal normal-case w-full">Message</button>
                    <button className="btn btn-sm btn-square btn-outline border-slate-200 text-slate-600">
                      <Icon icon="lucide:edit-2" width="14" />
                    </button>
                  </div>
                  <div className="mt-6 text-left space-y-3">
                    <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Student ID</span>
                      <span className="font-medium text-slate-800">C233400</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Email</span>
                      <span className="font-medium text-slate-800 truncate w-32 text-right">nerdy@uni.edu</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                      <span className="text-slate-500">Phone</span>
                      <span className="font-medium text-slate-800">+1 234 567 89</span>
                    </div>
                    <div className="flex justify-between text-sm pb-2">
                      <span className="text-slate-500">Status</span>
                      <span className="badge badge-sm badge-success badge-outline">Active</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm min-h-[400px]">
                  <div className="border-b border-slate-100 px-6 pt-4">
                    <div className="tabs tabs-bordered">
                      <a className="tab tab-active tab-bordered border-indigo-600 text-indigo-600 font-medium">Academic</a>
                      <a className="tab text-slate-500 hover:text-slate-800">Schedule</a>
                      <a className="tab text-slate-500 hover:text-slate-800">Fees &amp; Payments</a>
                      <a className="tab text-slate-500 hover:text-slate-800">Documents</a>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="font-medium text-slate-900 mb-4">Current Semester Courses</h4>
                    <div className="overflow-x-auto border border-slate-100 rounded-lg">
                      <table className="table table-sm w-full">
                        <thead className="bg-slate-50 text-slate-500">
                          <tr>
                            <th>Code</th>
                            <th>Course Name</th>
                            <th>Credits</th>
                            <th>Midterm</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="font-mono text-xs">CS101</td>
                            <td>Intro to Programming</td>
                            <td>4.0</td>
                            <td className="text-emerald-600 font-medium">A</td>
                          </tr>
                          <tr>
                            <td className="font-mono text-xs">MATH202</td>
                            <td>Linear Algebra</td>
                            <td>3.0</td>
                            <td className="text-indigo-600 font-medium">B+</td>
                          </tr>
                          <tr>
                            <td className="font-mono text-xs">PHY101</td>
                            <td>Physics I</td>
                            <td>4.0</td>
                            <td className="text-amber-600 font-medium">B-</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-medium text-slate-900 mt-8 mb-4">Academic Progress</h4>
                    <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Credits Earned: 84</span>
                      <span>Required: 120</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "departments" ? "" : "hidden"}`}>
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Departments</h2>
                <p className="text-sm text-slate-500 mt-1">Manage university faculties and departments.</p>
              </div>
              <button 
                onClick={() => setShowDeptModal(true)}
                className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
              >
                <Icon icon="lucide:plus" width="16" /> New Department
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loadingDepartments ? (
                <div className="col-span-full text-center py-12 text-slate-500 text-sm">Loading departments...</div>
              ) : departments.length === 0 ? (
                <div className="col-span-full text-center py-12 bg-white border border-slate-200 rounded-xl">
                  <p className="text-slate-500 text-sm">No departments found. Create your first one!</p>
                </div>
              ) : (
                departments.map((dept) => (
                  <div key={dept._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                        <Icon icon="lucide:building-2" width="20" />
                      </div>
                      <div className="dropdown dropdown-end">
                        <label tabIndex="0" className="btn btn-ghost btn-xs btn-circle text-slate-400">
                          <Icon icon="lucide:more-vertical" width="16" />
                        </label>
                        <ul tabIndex="0" className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-32">
                          <li onClick={() => {
                            setDeptEditData(dept);
                            setShowDeptModal(true);
                          }}><a>Edit</a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-medium text-lg text-slate-900">{dept.name}</h3>
                      <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-mono uppercase">{dept.code}</span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1 mb-3">{dept.description || 'No description provided.'}</p>
                    <p className="text-sm text-slate-600 mb-4 flex items-center gap-2">
                      <Icon icon="lucide:user" width="14" className="text-slate-400" />
                      <span className="font-medium">Head:</span> {dept.facultyHead?.name || 'Unassigned'}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500 border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-1">
                        <Icon icon="lucide:users" width="14" /> Active Dept.
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "courses" ? "" : "hidden"}`}>
            <div className="flex justify-between items-end">
              <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Course Management</h2>
              <button 
                onClick={() => setShowCourseModal(true)}
                className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
              >
                <Icon icon="lucide:plus" width="16" /> Add Course
              </button>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <table className="table table-sm w-full">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th>Code</th>
                    <th>Course Name</th>
                    <th>Instructor</th>
                    <th>Credits</th>
                    <th>Department</th>
                    <th>Enrolled</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingCourses ? (
                    <tr>
                      <td colSpan="6" className="text-center py-8 text-slate-500 text-xs">Loading courses...</td>
                    </tr>
                  ) : courses.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-8 text-slate-500 text-xs">No courses found. Add your first course!</td>
                    </tr>
                  ) : (
                    courses.map((course) => (
                      <tr key={course._id} className="hover:bg-slate-50 border-b border-slate-50 last:border-0">
                        <td className="font-mono text-xs">{course.code}</td>
                        <td className="py-3">
                          <div className="font-medium text-slate-800">{course.title}</div>
                          {course.description && <div className="text-[10px] text-slate-400 truncate max-w-[200px]">{course.description}</div>}
                        </td>
                        <td className="text-xs">
                          {course.facultyId ? (
                            <div className="flex items-center gap-2 text-slate-700">
                              <Icon icon="lucide:user" width="12" className="text-slate-400" />
                              {course.facultyId.name}
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">Unassigned</span>
                          )}
                        </td>
                        <td>{course.credits}</td>
                        <td className="text-[10px] text-slate-500 uppercase">{course.department || 'N/A'}</td>
                        <td>{course.enrolledStudentsCount || 0}</td>
                        <td>
                          <button 
                            onClick={() => {
                              setCourseEditData(course);
                              setShowCourseModal(true);
                            }}
                            className="text-indigo-600 hover:text-indigo-800 text-xs font-medium px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "faculty" ? "" : "hidden"}`}>
            <div className="flex justify-between items-end">
              <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Faculty Members</h2>
              <button 
                onClick={() => {
                  setUserEditData(null);
                  setShowFacultyModal(true);
                }}
                className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
              >
                <Icon icon="lucide:plus" width="16" /> Add Faculty
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loadingFaculty ? (
                <div className="col-span-full text-center py-10 text-slate-500">Loading faculty...</div>
              ) : faculty.length === 0 ? (
                <div className="col-span-full text-center py-10 text-slate-500">No faculty found.</div>
              ) : (
                faculty.map((member) => (
                  <div key={member._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex gap-4 items-center">
                    <div className="avatar">
                      <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xl">
                        {member.name.charAt(0)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900">{member.name}</h4>
                      <p className="text-xs text-slate-500">{member.department || 'Faculty Member'}</p>
                      <p className="text-xs text-indigo-600 mt-1">{member.email}</p>
                    </div>
                    <button 
                      onClick={() => {
                        setUserEditData(member);
                        setShowFacultyModal(true);
                      }}
                      className="btn btn-ghost btn-xs text-slate-400 hover:text-indigo-600"
                    >
                      <Icon icon="lucide:edit-2" width="16" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "fees" ? "" : "hidden"}`}>
            <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Fee Structure &amp; Payments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                <h3 className="font-medium text-slate-900 mb-4">Fee Structure (Annual)</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Tuition Fee</span>
                    <span className="font-medium">$12,000</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Library Fee</span>
                    <span className="font-medium">$200</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Laboratory Fee</span>
                    <span className="font-medium">$500</span>
                  </div>
                  <div className="flex justify-between text-base font-medium pt-2">
                    <span className="text-slate-900">Total</span>
                    <span className="text-indigo-600">$12,700</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "transactions" ? "" : "hidden"}`}>
            <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Transaction History</h2>
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <table className="table table-sm w-full">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th>Transaction ID</th>
                    <th>Student</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono text-xs">TXN-9821</td>
                    <td>Maimuna</td>
                    <td>$4,000</td>
                    <td className="text-slate-500 text-xs">Oct 24, 2023</td>
                    <td><span className="badge badge-xs badge-success badge-outline">Completed</span></td>
                  </tr>
                  <tr>
                    <td className="font-mono text-xs">TXN-9822</td>
                    <td>Shawon</td>
                    <td>$2,500</td>
                    <td className="text-slate-500 text-xs">Oct 24, 2023</td>
                    <td><span className="badge badge-xs badge-warning badge-outline">Processing</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className={`page-section max-w-7xl mx-auto space-y-6 ${activePage === "notices" ? "" : "hidden"}`}>
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-slate-900">Notices & Announcements</h2>
                <p className="text-sm text-slate-500 mt-1">University-wide announcements and important notifications.</p>
              </div>
              <button 
                onClick={() => setShowNoticeModal(true)}
                className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
              >
                <Icon icon="lucide:plus" width="16" /> Post Notice
              </button>
            </div>

            {loadingNotices ? (
              <div className="flex justify-center items-center py-12">
                <div className="text-slate-500">Loading notices...</div>
              </div>
            ) : notices.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <Icon icon="lucide:bell-off" width="48" className="text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No Notices Yet</h3>
                <p className="text-sm text-slate-500 mb-4">Post your first notice to get started.</p>
                <button 
                  onClick={() => setShowNoticeModal(true)}
                  className="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white border-none normal-case font-normal gap-2"
                >
                  <Icon icon="lucide:plus" width="16" /> Post Notice
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {notices.map((notice) => (
                  <div key={notice._id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex gap-3">
                          <span className="badge badge-sm bg-indigo-50 text-indigo-700 border-indigo-200">
                            {notice.target === 'both' ? 'ALL' : notice.target.toUpperCase()}
                          </span>
                          <span className="text-xs text-slate-400">
                            Posted {new Date(notice.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteClick(notice._id, notice.title)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          title="Delete Notice"
                        >
                          <Trash2 size={18} />
                        </button>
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
          </section>
        </div>
      </main>

      {/* Post Notice Modal */}
      {showNoticeModal && <PostNoticeModal onClose={() => setShowNoticeModal(false)} onSuccess={fetchNotices} />}
      
      {/* Delete Confirmation Modal */}
      {deleteModalData.show && (
        <DeleteConfirmationModal 
          noticeTitle={deleteModalData.noticeTitle}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}

      {/* New/Edit Department Modal */}
      {showDeptModal && (
        <DepartmentModal 
          deptEditData={deptEditData} 
          faculty={faculty}
          onClose={() => {
            setShowDeptModal(false);
            setDeptEditData(null);
          }}
          onSuccess={() => {
            setShowDeptModal(false);
            setDeptEditData(null);
            fetchDepartments();
          }}
        />
      )}

      {/* New/Edit Course Modal */}
      {showCourseModal && (
        <CourseModal 
          courseEditData={courseEditData}
          departments={departments}
          faculty={faculty}
          onClose={() => {
            setShowCourseModal(false);
            setCourseEditData(null);
          }}
          onSuccess={() => {
            setShowCourseModal(false);
            setCourseEditData(null);
            fetchCourses();
          }}
        />
      )}

      {/* Add/Edit Student Modal */}
      {showStudentModal && (
        <UserModal 
          role="student"
          userEditData={userEditData}
          departments={departments}
          onClose={() => {
            setShowStudentModal(false);
            setUserEditData(null);
          }}
          onSuccess={() => {
            setShowStudentModal(false);
            setUserEditData(null);
            fetchStudents();
            fetchStats();
          }}
        />
      )}

      {/* Add/Edit Faculty Modal */}
      {showFacultyModal && (
        <UserModal 
          role="faculty"
          userEditData={userEditData}
          departments={departments}
          onClose={() => {
            setShowFacultyModal(false);
            setUserEditData(null);
          }}
          onSuccess={() => {
            setShowFacultyModal(false);
            setUserEditData(null);
            fetchFaculty();
            fetchStats();
          }}
        />
      )}
    </div>
  )
}

// Department Modal Component
function DepartmentModal({ deptEditData, faculty, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: deptEditData?.name || '',
    code: deptEditData?.code || '',
    description: deptEditData?.description || '',
    facultyHead: deptEditData?.facultyHead?._id || deptEditData?.facultyHead || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    const token = localStorage.getItem('token')
    const url = deptEditData 
      ? `http://localhost:5000/api/admin/departments/${deptEditData._id}`
      : 'http://localhost:5000/api/admin/departments'
    const method = deptEditData ? 'PUT' : 'POST'
    
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        onSuccess()
      } else {
        const data = await res.json()
        alert(data.message)
      }
    } catch (error) {
      console.error(error)
      alert('Error saving department')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideUp overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5 flex justify-between items-center text-white">
          <h3 className="text-xl font-semibold text-white">{deptEditData ? 'Edit Department' : 'New Department'}</h3>
          <button onClick={onClose} disabled={isSubmitting}><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Name</label>
              <input 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                required 
                className="w-full px-4 py-2 border rounded-lg text-sm" 
                placeholder="e.g., Computer Science" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Code</label>
              <input 
                value={formData.code} 
                onChange={e => setFormData({...formData, code: e.target.value})} 
                required 
                className="w-full px-4 py-2 border rounded-lg text-sm" 
                placeholder="e.g., CS" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})} 
              className="w-full px-4 py-2 border rounded-lg text-sm resize-none" 
              rows="2" 
              placeholder="Brief description..." 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Head of Department (Optional)</label>
            <div className="relative">
              <select 
                value={formData.facultyHead} 
                onChange={e => setFormData({...formData, facultyHead: e.target.value})} 
                className="w-full px-4 py-2 border rounded-lg text-sm appearance-none"
              >
                <option value="">Select Faculty Head (Optional)</option>
                {faculty.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            {isSubmitting ? 'Saving...' : (deptEditData ? 'Update Department' : 'Create Department')}
          </button>
        </form>
      </div>
    </div>
  )
}

// Course Modal Component
function CourseModal({ courseEditData, departments, faculty, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: courseEditData?.title || '',
    code: courseEditData?.code || '',
    department: courseEditData?.department || '',  // Changed to use department name directly
    description: courseEditData?.description || '',
    credits: courseEditData?.credits || '',
    facultyId: courseEditData?.facultyId?._id || courseEditData?.facultyId || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Transition from ID to Name if necessary
  useEffect(() => {
    if (formData.department && formData.department.length === 24 && departments.length > 0) {
      const found = departments.find(d => d._id === formData.department)
      if (found) {
        setFormData(prev => ({ ...prev, department: found.name }))
      }
    }
  }, [departments, formData.department])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    const token = localStorage.getItem('token')
    const url = courseEditData 
      ? `http://localhost:5000/api/admin/courses/${courseEditData._id}`
      : 'http://localhost:5000/api/admin/courses'
    const method = courseEditData ? 'PUT' : 'POST'

    // Find the selected department object to get the name
    const selectedDept = departments.find(d => d.name === formData.department || d._id === formData.department);
    const departmentToSend = selectedDept ? selectedDept.name : formData.department;

    const payload = {
      ...formData,
      department: departmentToSend
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      })
      if (res.ok) {
        onSuccess()
      } else {
        const data = await res.json()
        alert(data.message)
      }
    } catch (error) {
      console.error(error)
      alert('Error saving course')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full animate-slideUp overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5 flex justify-between items-center text-white">
          <h3 className="text-xl font-semibold text-white">{courseEditData ? 'Edit Course' : 'Add New Course'}</h3>
          <button onClick={onClose} disabled={isSubmitting}><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Course Code</label>
              <input value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} required className="w-full px-4 py-2 border rounded-lg text-sm" placeholder="CS101" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Credits</label>
              <input value={formData.credits} onChange={e => setFormData({...formData, credits: e.target.value})} type="number" required className="w-full px-4 py-2 border rounded-lg text-sm" placeholder="3" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Course Title</label>
            <input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required className="w-full px-4 py-2 border rounded-lg text-sm" placeholder="Introduction to Computer Science" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg text-sm resize-none" rows="2" placeholder="Brief course overview..." />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Department</label>
            <div className="relative">
              <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} required className="w-full px-4 py-2 border rounded-lg text-sm appearance-none">
                <option value="">Select Department</option>
                {departments.map(d => <option key={d._id} value={d.name}>{d.name}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Instructor (Optional)</label>
            <div className="relative">
              <select value={formData.facultyId} onChange={e => setFormData({...formData, facultyId: e.target.value})} className="w-full px-4 py-2 border rounded-lg text-sm appearance-none">
                <option value="">Select Instructor (Optional)</option>
                {faculty.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-4">
            {isSubmitting ? 'Saving...' : (courseEditData ? 'Update Course' : 'Add Course')}
          </button>
        </form>
      </div>
    </div>
  )
}

// User Modal Component (Student/Faculty)
function UserModal({ role, userEditData, departments, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: userEditData?.name || '',
    email: userEditData?.email || '',
    password: '',
    department: userEditData?.department || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Transition from ID to Name if necessary
  useEffect(() => {
    if (userEditData?.department && userEditData.department.length === 24 && departments.length > 0) {
      const found = departments.find(d => d._id === userEditData.department)
      if (found) {
        setFormData(prev => ({ ...prev, department: found.name }))
      }
    }
  }, [userEditData, departments])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    const token = localStorage.getItem('token')
    const payload = {
      name: formData.name,
      email: formData.email,
      department: formData.department || null
    }
    if (!userEditData) {
      payload.password = formData.password
    }

    const url = userEditData 
      ? `http://localhost:5000/api/admin/users/${userEditData._id}`
      : `http://localhost:5000/api/admin/${role === 'student' ? 'students' : 'faculty'}`
    const method = userEditData ? 'PUT' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      })
      if (res.ok) {
        onSuccess()
      } else {
        const data = await res.json()
        alert(data.message)
      }
    } catch (error) {
      console.error(error)
      alert(`Error saving ${role}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideUp overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5 flex justify-between items-center text-white">
          <h3 className="text-xl font-semibold text-white">{userEditData ? `Edit ${role === 'student' ? 'Student' : 'Faculty'}` : `Add New ${role === 'student' ? 'Student' : 'Faculty'}`}</h3>
          <button onClick={onClose} disabled={isSubmitting}><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Full Name</label>
            <input 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              required 
              className="w-full px-4 py-2 border rounded-lg text-sm" 
              placeholder={`Enter ${role} name`} 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Email Address</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              required 
              className="w-full px-4 py-2 border rounded-lg text-sm" 
              placeholder={`${role}@uni.edu`} 
            />
          </div>
          {!userEditData && (
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Temporary Password</label>
              <input 
                type="password" 
                value={formData.password} 
                onChange={e => setFormData({...formData, password: e.target.value})} 
                required 
                className="w-full px-4 py-2 border rounded-lg text-sm" 
                placeholder="••••••••" 
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Department (Optional)</label>
            <div className="relative">
              <select 
                value={formData.department} 
                onChange={e => setFormData({...formData, department: e.target.value})} 
                className="w-full px-4 py-2 border rounded-lg text-sm appearance-none"
              >
                <option value="">Select Department (Optional)</option>
                {departments.map(d => <option key={d._id} value={d.name}>{d.name}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-lg">
            {isSubmitting ? 'Saving...' : (userEditData ? `Update ${role === 'student' ? 'Student' : 'Faculty'} Account` : `Create ${role === 'student' ? 'Student' : 'Faculty'} Account`)}
          </button>
        </form>
      </div>
    </div>
  )
}

// Post Notice Modal Component
function PostNoticeModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    target: 'both'
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters'
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'Content is required'
    } else if (formData.content.trim().length < 10) {
      newErrors.content = 'Content must be at least 10 characters'
    }
    
    if (!formData.target) {
      newErrors.target = 'Please select a target audience'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        onSuccess() // Refresh the notices list
        onClose() // Close the modal
      } else {
        // Enhanced error message
        if (response.status === 403) {
          setSubmitError('Access Denied: Your account does not have admin privileges to post notices. Please contact the system administrator.')
        } else {
          setSubmitError(data.message || 'Failed to post notice')
        }
      }
    } catch (error) {
      console.error('Error posting notice:', error)
      setSubmitError('Network error. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-slideUp">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Megaphone size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">Post New Notice</h3>
              <p className="text-xs text-indigo-100 mt-0.5">Share important announcements with your community</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 transition-colors rounded-lg p-2"
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Error Alert */}
            {submitError && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-r-lg flex items-start gap-3 shadow-sm">
                <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Error</p>
                  <p className="text-sm mt-1">{submitError}</p>
                </div>
              </div>
            )}

            {/* Notice Title */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Type size={16} className="text-slate-500" />
                Notice Title
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.title 
                    ? 'border-red-300 focus:ring-red-200 bg-red-50' 
                    : 'border-slate-300 focus:ring-indigo-200 focus:border-indigo-500'
                }`}
                placeholder="e.g., Mid-term Examination Schedule"
                disabled={isSubmitting}
              />
              {errors.title && (
                <p className="text-red-600 text-xs flex items-center gap-1.5 mt-1.5">
                  <AlertCircle size={12} />
                  {errors.title}
                </p>
              )}
            </div>

            {/* Target Audience */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Users size={16} className="text-slate-500" />
                Target Audience
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  name="target"
                  value={formData.target}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg text-sm appearance-none transition-all focus:outline-none focus:ring-2 cursor-pointer ${
                    errors.target 
                      ? 'border-red-300 focus:ring-red-200 bg-red-50' 
                      : 'border-slate-300 focus:ring-indigo-200 focus:border-indigo-500'
                  }`}
                  disabled={isSubmitting}
                >
                  <option value="both">📢 Both (Faculty & Students)</option>
                  <option value="faculty">👨‍🏫 Faculty Only</option>
                  <option value="student">🎓 Students Only</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              {errors.target && (
                <p className="text-red-600 text-xs flex items-center gap-1.5 mt-1.5">
                  <AlertCircle size={12} />
                  {errors.target}
                </p>
              )}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2">
                <div className="flex items-start gap-2">
                  <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium mb-1">Audience Visibility:</p>
                    <ul className="space-y-0.5 text-blue-600">
                      <li>• <strong>Faculty Only:</strong> Visible only on faculty dashboards</li>
                      <li>• <strong>Students Only:</strong> Visible only on student dashboards</li>
                      <li>• <strong>Both:</strong> Visible on both faculty and student dashboards</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Notice Content */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FileText size={16} className="text-slate-500" />
                Notice Content
                <span className="text-red-500">*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="6"
                className={`w-full px-4 py-3 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 resize-none ${
                  errors.content 
                    ? 'border-red-300 focus:ring-red-200 bg-red-50' 
                    : 'border-slate-300 focus:ring-indigo-200 focus:border-indigo-500'
                }`}
                placeholder="Enter the detailed content of your notice. Be clear and concise."
                disabled={isSubmitting}
              />
              <div className="flex justify-between items-center">
                {errors.content ? (
                  <p className="text-red-600 text-xs flex items-center gap-1.5">
                    <AlertCircle size={12} />
                    {errors.content}
                  </p>
                ) : (
                  <p className="text-slate-500 text-xs flex items-center gap-1.5">
                    <CheckCircle size={12} className="text-green-500" />
                    Minimum 10 characters required
                  </p>
                )}
                <p className={`text-xs font-medium ${
                  formData.content.length < 10 
                    ? 'text-slate-400' 
                    : formData.content.length < 50 
                      ? 'text-yellow-600' 
                      : 'text-green-600'
                }`}>
                  {formData.content.length} characters
                </p>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors text-sm flex items-center justify-center gap-2"
              disabled={isSubmitting}
            >
              <X size={16} />
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Posting Notice...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Post Notice
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Delete Confirmation Modal Component
function DeleteConfirmationModal({ noticeTitle, onConfirm, onCancel }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleConfirm = async () => {
    setIsDeleting(true)
    await onConfirm()
    setIsDeleting(false)
  }

  return (
    <div className="fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideUp overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <AlertTriangle size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">Confirm Deletion</h3>
              <p className="text-xs text-red-100 mt-0.5">This action cannot be undone</p>
            </div>
          </div>
          <button 
            onClick={onCancel}
            className="text-white hover:bg-white hover:bg-opacity-20 transition-colors rounded-lg p-2"
            disabled={isDeleting}
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-slate-700 mb-2">
              Are you sure you want to delete this notice?
            </p>
            <p className="text-sm font-semibold text-slate-900 bg-white px-3 py-2 rounded border border-slate-200">
              "{noticeTitle}"
            </p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
            <div className="flex gap-3">
              <Info size={20} className="text-yellow-700 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-yellow-800 font-medium">Important</p>
                <p className="text-xs text-yellow-700 mt-1">
                  This notice will be permanently removed from all dashboards (Admin, Faculty, and Student).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors text-sm flex items-center justify-center gap-2"
            disabled={isDeleting}
          >
            <X size={16} />
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 px-4 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={16} />
                Delete Notice
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
