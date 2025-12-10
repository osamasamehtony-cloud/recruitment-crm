"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  BarChart3,
  Shield,
  Settings,
  Trash2,
  Edit2,
  Plus,
  Clock,
  AlertCircle,
  TrendingUp,
  Download,
  FileText,
} from "lucide-react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AdminCPanel({ user, requests, candidates }: any) {
  const [activeTab, setActiveTab] = useState("overview")
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Sarah Admin",
      email: "manager@elmaaly.com",
      role: "account_manager",
      status: "active",
      lastLogin: "2 hours ago",
    },
    {
      id: 2,
      name: "Ahmed Finance",
      email: "finance@elmaaly.com",
      role: "finance",
      status: "active",
      lastLogin: "1 hour ago",
    },
    {
      id: 3,
      name: "Fatima Ops",
      email: "ops@elmaaly.com",
      role: "operations",
      status: "active",
      lastLogin: "30 mins ago",
    },
    {
      id: 4,
      name: "Hassan Manager",
      email: "top@elmaaly.com",
      role: "management",
      status: "active",
      lastLogin: "5 mins ago",
    },
  ])
  const [editingUser, setEditingUser] = useState<any>(null)
  const [newUserForm, setNewUserForm] = useState({ name: "", email: "", role: "account_manager" })
  const [dateRange, setDateRange] = useState({ start: "", end: "" })
  const [selectedAccount, setSelectedAccount] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const calculateSLA = () => {
    const slaDefinitions = {
      pending_finance: { hours: 48, color: "text-yellow-600" },
      pending_account_manager: { hours: 48, color: "text-orange-600" },
      pending_operations: { hours: 72, color: "text-red-600" },
      interview: { hours: 120, color: "text-purple-600" },
    }

    return requests.map((req: any) => {
      const createdTime = new Date(req.createdAt).getTime()
      const now = Date.now()
      const elapsedHours = (now - createdTime) / (1000 * 60 * 60)

      let currentStatus = "pending_finance"
      let currentSLAHours = 48

      if (req.financeApproved && !req.accountManagerApproved) {
        currentStatus = "pending_account_manager"
        currentSLAHours = 48
      } else if (req.financeApproved && req.accountManagerApproved && !req.operationsStarted) {
        currentStatus = "pending_operations"
        currentSLAHours = 72
      } else if (req.operationsStarted) {
        currentStatus = "interview"
        currentSLAHours = 120
      }

      const remainingHours = Math.max(0, currentSLAHours - elapsedHours)
      const percentage = Math.round((remainingHours / currentSLAHours) * 100)
      const isBreached = remainingHours <= 0
      const isAlertLevel = remainingHours <= 12

      return {
        ...req,
        currentStatus,
        remainingHours: remainingHours.toFixed(1),
        percentage,
        isBreached,
        isAlertLevel,
        slaColor: isBreached ? "red" : isAlertLevel ? "orange" : "green",
      }
    })
  }

  const getAuditLog = () => {
    const logs: any[] = []

    requests.forEach((req: any) => {
      logs.push({
        id: `${req.id}-created`,
        type: "REQUEST_CREATED",
        user: "User",
        action: `Created job request for ${req.position}`,
        timestamp: req.createdAt,
        status: "created",
      })

      if (req.financeApproved) {
        logs.push({
          id: `${req.id}-finance`,
          type: "REQUEST_APPROVED",
          user: "Finance Manager",
          action: `Approved request ${req.id}`,
          timestamp: req.financeApprovedAt || req.createdAt,
          status: "approved",
        })
      }

      if (req.accountManagerApproved) {
        logs.push({
          id: `${req.id}-account`,
          type: "REQUEST_APPROVED",
          user: "Account Manager",
          action: `Approved request ${req.id}`,
          timestamp: req.accountManagerApprovedAt || req.createdAt,
          status: "approved",
        })
      }

      if (req.operationsStarted) {
        logs.push({
          id: `${req.id}-ops`,
          type: "OPERATIONS_STARTED",
          user: "Operations",
          action: `Started operations for ${req.id}`,
          timestamp: req.operationsStartedAt || req.createdAt,
          status: "in_progress",
        })
      }
    })

    candidates.forEach((cand: any) => {
      logs.push({
        id: `${cand.id}-added`,
        type: "CANDIDATE_ADDED",
        user: "Operations",
        action: `Added candidate ${cand.name} for ${cand.position}`,
        timestamp: cand.addedAt || new Date().toLocaleDateString(),
        status: "created",
      })

      if (cand.interviewStatus) {
        let statusType = "pending"
        if (cand.interviewStatus === "Accepted") statusType = "success"
        if (cand.interviewStatus === "Rejected") statusType = "failed"
        if (cand.interviewStatus === "Waiting List") statusType = "pending"

        logs.push({
          id: `${cand.id}-interview`,
          type: "INTERVIEW_RESULT",
          user: "Operations",
          action: `Set ${cand.name}'s interview result to ${cand.interviewStatus}`,
          timestamp: cand.interviewResultAt || new Date().toLocaleDateString(),
          status: statusType,
        })
      }
    })

    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }

  const generateStats = () => {
    const totalRequests = requests.length
    const approvedRequests = requests.filter((r: any) => r.financeApproved && r.accountManagerApproved).length
    const pendingRequests = requests.filter((r: any) => !r.financeApproved || !r.accountManagerApproved).length
    const operationsRequests = requests.filter((r: any) => r.operationsStarted).length

    const totalCandidates = candidates.length
    const acceptedCandidates = candidates.filter((c: any) => c.interviewStatus === "Accepted").length
    const rejectedCandidates = candidates.filter((c: any) => c.interviewStatus === "Rejected").length
    const waitingCandidates = candidates.filter((c: any) => c.interviewStatus === "Waiting List").length

    return {
      totalRequests,
      approvedRequests,
      pendingRequests,
      operationsRequests,
      totalCandidates,
      acceptedCandidates,
      rejectedCandidates,
      waitingCandidates,
      approvalRate: totalRequests > 0 ? Math.round((approvedRequests / totalRequests) * 100) : 0,
    }
  }

  const stats = generateStats()
  const slaRequests = calculateSLA()
  const auditLog = getAuditLog()

  const requestStatusData = [
    { name: "Pending", value: stats.pendingRequests },
    { name: "Approved", value: stats.approvedRequests },
    { name: "Operations", value: stats.operationsRequests },
  ]

  const candidateResultData = [
    { name: "Accepted", value: stats.acceptedCandidates },
    { name: "Rejected", value: stats.rejectedCandidates },
    { name: "Waiting", value: stats.waitingCandidates },
  ]

  const COLORS = ["#10b981", "#ef4444", "#f59e0b"]

  const rolePermissions = {
    account_manager: ["view_dashboard", "approve_requests", "view_pipeline", "view_candidates"],
    finance: ["view_dashboard", "approve_requests", "view_pipeline"],
    operations: ["view_pipeline", "manage_candidates", "set_interview_results"],
    management: ["view_dashboard", "view_all_approvals", "view_reports"],
    admin: ["all"],
  }

  const handleDeleteUser = (userId: number) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== userId))
    }
  }

  const handleEditUser = (user: any) => {
    setEditingUser(user)
  }

  const handleSaveUser = () => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? editingUser : u)))
      setEditingUser(null)
    }
  }

  const handleAddUser = () => {
    if (newUserForm.name && newUserForm.email) {
      const newUser = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        name: newUserForm.name,
        email: newUserForm.email,
        role: newUserForm.role,
        status: "active",
        lastLogin: "just now",
      }
      setUsers([...users, newUser])
      setNewUserForm({ name: "", email: "", role: "account_manager" })
      alert("User added successfully!")
    } else {
      alert("Please fill in all fields")
    }
  }

  const handleExportPDF = () => {
    const data = {
      generatedAt: new Date().toLocaleString(),
      dateRange: dateRange,
      stats: stats,
      auditLog: auditLog.slice(0, 50),
    }

    const csvContent = [
      ["EL-Maaly CRM Report"],
      ["Generated:", new Date().toLocaleString()],
      [""],
      ["System Statistics"],
      ["Total Requests", stats.totalRequests],
      ["Approved Requests", stats.approvedRequests],
      ["Pending Requests", stats.pendingRequests],
      ["Total Candidates", stats.totalCandidates],
      ["Accepted", stats.acceptedCandidates],
      ["Rejected", stats.rejectedCandidates],
      ["Waiting List", stats.waitingCandidates],
      [""],
      ["Audit Log (Last 50 entries)"],
      ["Action", "User", "Type", "Timestamp"],
      ...auditLog.slice(0, 50).map((log) => [log.action, log.user, log.type, log.timestamp]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(csvContent))
    element.setAttribute("download", `crm-report-${new Date().getTime()}.csv`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleExportExcel = () => {
    const data = [
      ["EL-Maaly CRM Report"],
      ["Generated:", new Date().toLocaleString()],
      [""],
      ["System Statistics"],
      ["Total Requests", stats.totalRequests],
      ["Approved Requests", stats.approvedRequests],
      ["Pending Requests", stats.pendingRequests],
      ["Total Candidates", stats.totalCandidates],
      ["Accepted", stats.acceptedCandidates],
      ["Rejected", stats.rejectedCandidates],
      ["Waiting List", stats.waitingCandidates],
      [""],
      ["Audit Log (Last 50 entries)"],
      ["Action", "User", "Type", "Timestamp"],
      ...auditLog.slice(0, 50).map((log) => [log.action, log.user, log.type, log.timestamp]),
    ]

    const csvContent = data.map((row) => row.join(",")).join("\n")
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(csvContent))
    element.setAttribute("download", `crm-report-${new Date().getTime()}.xlsx`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const renderCustomLabel = ({ name, value }: { name: string; value: number }) => {
    return value > 0 ? `${name}: ${value}` : ""
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Control Panel</h1>

      {/* System KPIs */}
      <div className="grid md:grid-cols-5 gap-4 mb-8">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Requests</p>
          <p className="text-2xl font-bold mt-2">{stats.totalRequests}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Approved</p>
          <p className="text-2xl font-bold mt-2 text-green-600">{stats.approvedRequests}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold mt-2 text-yellow-600">{stats.pendingRequests}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Candidates</p>
          <p className="text-2xl font-bold mt-2">{stats.totalCandidates}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Approval Rate</p>
          <p className="text-2xl font-bold mt-2 text-blue-600">{stats.approvalRate}%</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: "overview", label: "Dashboard Overview", icon: BarChart3 },
          { id: "sla", label: "SLA Tracking", icon: Clock },
          { id: "audit", label: "Audit Log", icon: FileText },
          { id: "users", label: "User Management", icon: Users },
          { id: "permissions", label: "Permissions", icon: Shield },
          { id: "reports", label: "Reports", icon: TrendingUp },
          { id: "settings", label: "Settings", icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-secondary/50 hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Request Pipeline Status</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={requestStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomLabel}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => value} />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Candidate Interview Results</h3>
              {stats.acceptedCandidates === 0 && stats.rejectedCandidates === 0 && stats.waitingCandidates === 0 ? (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  <p>No interview results yet. Candidates will appear after Operations sets interview outcomes.</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={candidateResultData.filter((d) => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => value} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* SLA Tracking Tab */}
      {activeTab === "sla" && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">SLA Tracking - Request Timeline</h2>
          <div className="space-y-3">
            {slaRequests.length === 0 ? (
              <p className="text-muted-foreground">No requests yet</p>
            ) : (
              slaRequests.map((req) => (
                <div key={req.id} className="p-4 rounded-lg bg-secondary/30 border border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold">{req.position}</p>
                      <p className="text-sm text-muted-foreground">{req.id}</p>
                    </div>
                    {req.isBreached && (
                      <div className="flex items-center gap-1 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-xs font-semibold">SLA BREACHED</span>
                      </div>
                    )}
                    {req.isAlertLevel && !req.isBreached && (
                      <div className="flex items-center gap-1 text-orange-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-xs font-semibold">12h WARNING</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm capitalize text-muted-foreground">{req.currentStatus.replace("_", " ")}</p>
                      <p
                        className={`text-sm font-semibold ${req.slaColor === "red" ? "text-red-600" : req.slaColor === "orange" ? "text-orange-600" : "text-green-600"}`}
                      >
                        {req.remainingHours} hours remaining
                      </p>
                    </div>

                    <div className="w-32 bg-secondary rounded-full h-2">
                      <div
                        className={`h-full rounded-full transition-all ${req.slaColor === "red" ? "bg-red-500" : req.slaColor === "orange" ? "bg-orange-500" : "bg-green-500"}`}
                        style={{ width: `${Math.min(req.percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

      {/* Audit Log Tab */}
      {activeTab === "audit" && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">System Audit Log</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                  <th className="text-left py-3 px-4 font-semibold">User</th>
                  <th className="text-left py-3 px-4 font-semibold">Type</th>
                  <th className="text-left py-3 px-4 font-semibold">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {auditLog.slice(0, 50).map((log) => (
                  <tr key={log.id} className="border-b border-border hover:bg-secondary/20">
                    <td className="py-3 px-4">{log.action}</td>
                    <td className="py-3 px-4">{log.user}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${log.status === "success" ? "bg-green-100 text-green-800" : log.status === "failed" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`}
                      >
                        {log.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Manage Users</h2>
            <Button onClick={() => setActiveTab("users-add")}>
              <Plus className="h-4 w-4 mr-2" /> Add User
            </Button>
          </div>

          {editingUser && (
            <div className="p-4 mb-4 rounded-lg bg-secondary/30 border border-border space-y-3">
              <p className="font-semibold">Editing {editingUser.name}</p>
              <input
                type="text"
                placeholder="Name"
                value={editingUser.name}
                onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border"
              />
              <select
                value={editingUser.role}
                onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-input border border-border"
              >
                <option value="account_manager">Account Manager</option>
                <option value="finance">Finance</option>
                <option value="operations">Operations</option>
                <option value="management">Management</option>
                <option value="admin">Admin</option>
              </select>
              <div className="flex gap-2">
                <Button onClick={handleSaveUser} className="flex-1">
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditingUser(null)} className="flex-1 bg-transparent">
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <div className="p-4 mb-4 rounded-lg bg-secondary/30 border border-border space-y-3">
            <h3 className="font-semibold">Add New User</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={newUserForm.name}
              onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-input border border-border"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={newUserForm.email}
              onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-input border border-border"
            />
            <select
              value={newUserForm.role}
              onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-input border border-border"
            >
              <option value="account_manager">Account Manager</option>
              <option value="finance">Finance</option>
              <option value="operations">Operations</option>
              <option value="management">Management</option>
              <option value="admin">Admin</option>
            </select>
            <Button onClick={handleAddUser} className="w-full">
              Create User
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 font-semibold">Email</th>
                  <th className="text-left py-3 px-4 font-semibold">Role</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Last Login</th>
                  <th className="text-left py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-border hover:bg-secondary/30">
                    <td className="py-3 px-4">{u.name}</td>
                    <td className="py-3 px-4">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {u.role.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{u.lastLogin}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditUser(u)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:text-destructive"
                          onClick={() => handleDeleteUser(u.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Permissions Tab */}
      {activeTab === "permissions" && (
        <div className="space-y-6">
          {Object.entries(rolePermissions).map(([role, permissions]) => (
            <Card key={role} className="p-6">
              <h3 className="text-lg font-semibold mb-4 capitalize">{role.replace("_", " ")} Permissions</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {permissions.map((perm) => (
                  <div key={perm} className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30">
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                    <span className="text-sm capitalize">{perm.replace("_", " ")}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Generate Reports</h2>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Filter by Account</label>
                <select
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border"
                >
                  <option value="all">All Accounts</option>
                  <option value="account_manager">Account Manager</option>
                  <option value="finance">Finance</option>
                  <option value="operations">Operations</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleExportPDF} className="flex items-center gap-2">
                <Download className="h-4 w-4" /> Export PDF
              </Button>
              <Button onClick={handleExportExcel} variant="outline" className="flex items-center gap-2 bg-transparent">
                <Download className="h-4 w-4" /> Export Excel
              </Button>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Requests Over Time</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={[
                    { name: "Week 1", requests: stats.totalRequests },
                    { name: "Week 2", requests: Math.round(stats.totalRequests * 0.8) },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="requests" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Department Breakdown</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={[
                    { name: "Tech", value: 5 },
                    { name: "Healthcare", value: 3 },
                    { name: "Finance", value: 2 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">System Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">System Name</label>
              <input
                type="text"
                defaultValue="EL-Maaly CRM"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">SLA Hours - Finance Approval</label>
              <input
                type="number"
                defaultValue="48"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">SLA Hours - Account Manager Approval</label>
              <input
                type="number"
                defaultValue="48"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">SLA Hours - Operations</label>
              <input
                type="number"
                defaultValue="72"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border"
              />
            </div>
            <Button className="w-full">Save Settings</Button>
          </div>
        </Card>
      )}
    </div>
  )
}
