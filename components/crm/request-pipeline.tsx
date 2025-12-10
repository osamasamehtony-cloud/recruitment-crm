"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import { useState } from "react"

export default function RequestPipeline({ user, requests }: any) {
  const [selectedRequest, setSelectedRequest] = useState<any>(null)

  let visibleRequests = requests

  if (user.role === "operations") {
    visibleRequests = requests.filter((r) => r.financeApproved && r.accountManagerApproved)
  }

  const columns = [
    {
      id: "pending_finance_approval",
      title: "Pending Finance",
      visible: ["account_manager", "finance"].includes(user.role),
    },
    {
      id: "pending_account_manager_approval",
      title: "Pending Account Manager",
      visible: ["account_manager", "finance"].includes(user.role),
    },
    { id: "approved", title: "Ready for Operations", visible: true },
  ]

  if (selectedRequest) {
    return (
      <div className="p-8">
        <Button variant="outline" onClick={() => setSelectedRequest(null)} className="mb-6 bg-transparent">
          ← Back to Requests
        </Button>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">{selectedRequest.position}</h1>
          <p className="text-muted-foreground mb-8">{selectedRequest.id}</p>

          <div className="grid md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-border">
            <div>
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-semibold mt-2">{selectedRequest.department}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Specialization</p>
              <p className="font-semibold mt-2">{selectedRequest.specialization}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Positions</p>
              <p className="font-semibold mt-2">{selectedRequest.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Salary Range</p>
              <p className="font-semibold mt-2">{selectedRequest.salary}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8 pb-8 border-b border-border">
            <div>
              <p className="text-sm text-muted-foreground">Experience Required</p>
              <p className="font-semibold mt-2">{selectedRequest.experience} years</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Accommodation Provided</p>
              <p className="font-semibold mt-2">{selectedRequest.accommodation === "yes" ? "Yes" : "No"}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Description</p>
            <p className="font-medium">{selectedRequest.description || "No description provided"}</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Request Pipeline</h1>
        <p className="text-muted-foreground">View job requests by status</p>
      </div>

      <div className="space-y-6">
        {columns
          .filter((col) => col.visible)
          .map((column) => {
            let columnRequests = []

            if (column.id === "pending_finance_approval") {
              columnRequests = visibleRequests.filter((r) => !r.financeApproved)
            } else if (column.id === "pending_account_manager_approval") {
              columnRequests = visibleRequests.filter((r) => r.financeApproved && !r.accountManagerApproved)
            } else {
              columnRequests = visibleRequests.filter((r) => r.financeApproved && r.accountManagerApproved)
            }

            return (
              <div key={column.id}>
                <h2 className="text-lg font-semibold mb-4">
                  {column.title} ({columnRequests.length})
                </h2>
                <div className="space-y-3">
                  {columnRequests.map((req) => (
                    <Card key={req.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold">{req.position}</p>
                          <p className="text-sm text-muted-foreground">
                            {req.id} • {req.department} • {req.quantity} positions
                          </p>
                          <p className="text-sm mt-2">{req.salary}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSelectedRequest(req)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                  {columnRequests.length === 0 && (
                    <p className="text-sm text-muted-foreground">No requests in this stage</p>
                  )}
                </div>
              </div>
            )
          })}
      </div>
    </div>
  )
}
