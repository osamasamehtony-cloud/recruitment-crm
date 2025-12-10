"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

export default function TopManagementDashboard({ user, requests, candidates }: any) {
  const approvedRequests = requests.filter((r) => r.financeApproved && r.accountManagerApproved)
  const pendingRequests = requests.filter((r) => !r.financeApproved || !r.accountManagerApproved)

  const totalCandidates = candidates.length
  const acceptedCandidates = candidates.filter((c) => c.interviewStatus === "accepted").length
  const rejectedCandidates = candidates.filter((c) => c.interviewStatus === "rejected").length
  const waitingListCandidates = candidates.filter((c) => c.interviewStatus === "waiting_list").length

  const metrics = [
    { label: "Total Requests", value: requests.length, change: `+${requests.length}` },
    { label: "Approved Requests", value: approvedRequests.length, change: "Ready for Operations" },
    { label: "Total Candidates", value: totalCandidates, change: `+${totalCandidates}` },
    {
      label: "Placement Rate",
      value: acceptedCandidates > 0 ? `${Math.round((acceptedCandidates / (totalCandidates || 1)) * 100)}%` : "0%",
      change: `${acceptedCandidates} accepted`,
    },
  ]

  const departmentData = requests.reduce((acc: any, req: any) => {
    const existing = acc.find((d: any) => d.name === req.department)
    if (existing) {
      existing.value += 1
    } else {
      acc.push({ name: req.department, value: 1 })
    }
    return acc
  }, [])

  const candidateStatusData = [
    { name: "Waiting", value: candidates.filter((c) => c.status === "waiting").length, color: "#6b7280" },
    { name: "Interview", value: candidates.filter((c) => c.status === "interview").length, color: "#0ea5e9" },
    {
      name: "Accepted",
      value: acceptedCandidates,
      color: "#10b981",
    },
    { name: "Rejected", value: rejectedCandidates, color: "#ef4444" },
    { name: "Waiting List", value: waitingListCandidates, color: "#f59e0b" },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Management Dashboard</h1>
        <p className="text-muted-foreground">Executive overview and strategic insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((metric, i) => (
          <Card key={i} className="p-6">
            <p className="text-muted-foreground text-sm">{metric.label}</p>
            <p className="text-3xl font-bold mt-2">{metric.value}</p>
            <p className="text-sm mt-2 text-primary">{metric.change}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Requests by Department</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData.length > 0 ? departmentData : [{ name: "No Data", value: 0 }]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Candidate Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={candidateStatusData.filter((d) => d.value > 0)}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {candidateStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Status Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Request Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Pending Review</p>
              <span className="font-bold">{pendingRequests.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Approved</p>
              <span className="font-bold text-green-600">{approvedRequests.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Total</p>
              <span className="font-bold">{requests.length}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Candidate Pipeline</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Total Candidates</p>
              <span className="font-bold">{totalCandidates}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">In Interview</p>
              <span className="font-bold">{candidates.filter((c) => c.status === "interview").length}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Waiting Stage</p>
              <span className="font-bold">{candidates.filter((c) => c.status === "waiting").length}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Interview Results</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Accepted</p>
              <span className="font-bold text-green-600">{acceptedCandidates}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Rejected</p>
              <span className="font-bold text-red-600">{rejectedCandidates}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-muted-foreground">Waiting List</p>
              <span className="font-bold text-orange-600">{waitingListCandidates}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
