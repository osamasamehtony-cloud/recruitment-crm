"use client"

import { useState, useEffect } from "react"
import { LogOut, BarChart3, FileText, Users, Settings, Menu, X, ClipboardList } from "lucide-react"
import { Button } from "@/components/ui/button"
import PublicLanding from "@/components/crm/public-landing"
import InternalDashboard from "@/components/crm/internal-dashboard"
import RequestPipeline from "@/components/crm/request-pipeline"
import CandidateManagement from "@/components/crm/candidate-management"
import TopManagementDashboard from "@/components/crm/top-management-dashboard"
import AdminCPanel from "@/components/crm/admin-cpanel"
import UserRequestsPage from "@/components/crm/user-requests-page"
import ApprovalPage from "@/components/crm/approval-page"

export default function HomePage() {
  const [requests, setRequests] = useState<any[]>([])
  const [candidates, setCandidates] = useState<any[]>([])
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [currentPage, setCurrentPage] = useState("landing")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const savedRequests = localStorage.getItem("crm_requests")
    const savedCandidates = localStorage.getItem("crm_candidates")
    if (savedRequests) {
      setRequests(JSON.parse(savedRequests))
    }
    if (savedCandidates) {
      setCandidates(JSON.parse(savedCandidates))
    }
  }, [])

  useEffect(() => {
    if (requests.length > 0 || localStorage.getItem("crm_requests")) {
      localStorage.setItem("crm_requests", JSON.stringify(requests))
    }
  }, [requests])

  useEffect(() => {
    if (candidates.length > 0 || localStorage.getItem("crm_candidates")) {
      localStorage.setItem("crm_candidates", JSON.stringify(candidates))
    }
  }, [candidates])

  const handleLogin = (user: any) => {
    setCurrentUser(user)
    if (user.role === "admin") {
      setCurrentPage("admin")
    } else if (user.role === "management") {
      setCurrentPage("management")
    } else {
      setCurrentPage("dashboard")
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentPage("landing")
  }

  const handleRequestSubmit = (formData: any) => {
    const newRequest = {
      id: `REQ-${Date.now()}`,
      ...formData,
      status: "pending_finance", // Added granular status tracking
      financeApproved: false,
      accountManagerApproved: false,
      createdAt: new Date().toLocaleDateString(),
    }
    setRequests([...requests, newRequest])
  }

  const sidebarItems = currentUser
    ? [
        ...(currentUser.role === "user"
          ? [{ id: "requests", label: "My Requests", icon: ClipboardList }]
          : [{ id: "dashboard", label: "Dashboard", icon: BarChart3 }]),

        ...(["account_manager", "finance"].includes(currentUser.role)
          ? [{ id: "approvals", label: "Approvals", icon: FileText }]
          : []),

        ...(currentUser.role === "operations" ? [{ id: "candidates", label: "Candidates", icon: Users }] : []),

        ...(["account_manager", "finance", "operations"].includes(currentUser.role)
          ? [
              {
                id: "pipeline",
                label: "Request Pipeline",
                icon: FileText,
                badge:
                  currentUser.role === "operations"
                    ? requests.filter((r) => r.financeApproved && r.accountManagerApproved).length
                    : 0,
              },
            ]
          : []),

        ...(currentUser.role === "management" ? [{ id: "approvals", label: "All Approvals", icon: FileText }] : []),

        ...(currentUser.role === "management"
          ? [{ id: "management", label: "Management Dashboard", icon: BarChart3 }]
          : []),

        ...(currentUser.role === "admin" ? [{ id: "admin", label: "Admin Panel", icon: Settings }] : []),
      ]
    : []

  if (!currentUser) {
    return <PublicLanding onLogin={handleLogin} onSubmitRequest={handleRequestSubmit} />
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-card border-r border-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          {sidebarOpen && <h1 className="font-bold text-primary text-lg">EL-Maaly</h1>}
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto">
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all justify-between ${
                  currentPage === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </div>
                {item.badge && item.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold rounded-full px-2 py-1 min-w-6 text-center">
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
              {currentUser.name.charAt(0)}
            </div>
            {sidebarOpen && (
              <div>
                <p className="text-sm font-medium">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{currentUser.role.replace("_", " ")}</p>
              </div>
            )}
          </div>
          <Button variant="outline" className="w-full bg-transparent" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            {sidebarOpen && "Logout"}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentPage === "landing" && <PublicLanding onLogin={handleLogin} onSubmitRequest={handleRequestSubmit} />}
        {currentPage === "requests" && (
          <UserRequestsPage requests={requests} setRequests={setRequests} user={currentUser} />
        )}
        {currentPage === "approvals" && (
          <ApprovalPage requests={requests} setRequests={setRequests} user={currentUser} />
        )}
        {currentPage === "dashboard" && <InternalDashboard user={currentUser} requests={requests} />}
        {currentPage === "pipeline" && <RequestPipeline user={currentUser} requests={requests} />}
        {currentPage === "candidates" && (
          <CandidateManagement
            user={currentUser}
            requests={requests}
            candidates={candidates}
            setCandidates={setCandidates}
          />
        )}
        {currentPage === "management" && (
          <TopManagementDashboard user={currentUser} requests={requests} candidates={candidates} />
        )}
        {currentPage === "admin" && <AdminCPanel user={currentUser} requests={requests} candidates={candidates} />}
      </div>
    </div>
  )
}
