"use client"
import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export default function InternalDashboard({ user, requests }: any) {
  const pendingFinance = requests.filter((r) => !r.financeApproved).length
  const pendingAccountManager = requests.filter((r) => r.financeApproved && !r.accountManagerApproved).length
  const approvedRequests = requests.filter((r) => r.financeApproved && r.accountManagerApproved).length

  const stats =
    user.role === "finance"
      ? {
          "Pending My Review": pendingFinance,
          "Awaiting Account Manager": pendingAccountManager,
          "Total Approved": approvedRequests,
          "Ready for Operations": approvedRequests,
        }
      : user.role === "account_manager"
        ? {
            "Pending My Review": pendingAccountManager,
            "Finance Approved": pendingFinance === 0 ? "Yes" : "In Progress",
            "Total Requests": requests.length,
            "Ready for Operations": approvedRequests,
          }
        : user.role === "management"
          ? {
              "Total Requests": requests.length,
              "Pending Finance": pendingFinance,
              "Pending Account Manager": pendingAccountManager,
              "Ready for Operations": approvedRequests,
            }
          : {
              "Finance Approvals": pendingFinance,
              "Account Manager Approvals": pendingAccountManager,
              "Ready for Operations": approvedRequests,
              "Total Requests": requests.length,
            }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {Object.entries(stats).map(([label, value], i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{label}</p>
                <p className="text-3xl font-bold mt-2">{value}</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Requests */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Requests</h2>
        <div className="space-y-3">
          {requests.slice(0, 5).map((req) => (
            <div
              key={req.id}
              className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex-1">
                <p className="font-semibold">{req.position}</p>
                <p className="text-sm text-muted-foreground">
                  {req.id} • {req.department}
                </p>
              </div>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                {req.financeApproved && req.accountManagerApproved ? "APPROVED" : "PENDING"}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
