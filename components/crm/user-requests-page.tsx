"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, AlertCircle, Eye } from "lucide-react"
import JobRequestWizard from "./job-request-wizard"

export default function UserRequestsPage({ requests, setRequests, user }: any) {
  const [showWizard, setShowWizard] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<any>(null)

  if (showWizard) {
    return (
      <JobRequestWizard
        onBack={() => setShowWizard(false)}
        onSubmit={(request: any) => {
          setRequests([
            ...requests,
            { ...request, id: `REQ${requests.length + 1}`, financeApproved: false, accountManagerApproved: false },
          ])
          setShowWizard(false)
        }}
      />
    )
  }

  if (selectedRequest) {
    return (
      <div className="p-8">
        <Button variant="outline" onClick={() => setSelectedRequest(null)} className="mb-6 bg-transparent">
          ← Back
        </Button>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{selectedRequest.position}</h1>
            <p className="text-muted-foreground">{selectedRequest.id}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="font-semibold text-lg mb-4">Request Details</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Position</p>
                  <p className="font-semibold">{selectedRequest.position}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-semibold">{selectedRequest.department}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Positions Needed</p>
                  <p className="font-semibold">{selectedRequest.quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Salary Range</p>
                  <p className="font-semibold">{selectedRequest.salary}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-4">Approval Status</h2>
              <div className="space-y-3">
                <div className="p-4 rounded-lg border-2 border-border">
                  <div className="flex items-center gap-3">
                    {selectedRequest.financeApproved ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-semibold">Finance Manager</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedRequest.financeApproved ? "✓ Approved" : "Pending Review"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border-2 border-border">
                  <div className="flex items-center gap-3">
                    {selectedRequest.accountManagerApproved ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-semibold">Account Manager</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedRequest.accountManagerApproved ? "✓ Approved" : "Pending Review"}
                      </p>
                    </div>
                  </div>
                </div>

                {selectedRequest.financeApproved && selectedRequest.accountManagerApproved && (
                  <div className="p-4 rounded-lg border-2 border-green-500 bg-green-50 dark:bg-green-950">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-semibold text-green-900 dark:text-green-100">Ready for Operations</p>
                        <p className="text-sm text-green-700 dark:text-green-200">
                          Operations team will now source candidates
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {selectedRequest.description && (
            <div className="mb-8">
              <h2 className="font-semibold text-lg mb-2">Job Description</h2>
              <p className="text-muted-foreground">{selectedRequest.description}</p>
            </div>
          )}
        </Card>
      </div>
    )
  }

  const userRequests = requests
  const statusIcon = (req: any) => {
    if (req.financeApproved && req.accountManagerApproved) {
      return <CheckCircle2 className="h-5 w-5 text-green-600" />
    }
    return <Clock className="h-5 w-5 text-yellow-600" />
  }

  const statusLabel = (req: any) => {
    if (req.financeApproved && req.accountManagerApproved) return "Approved"
    if (req.financeApproved) return "Awaiting Account Manager"
    return "Awaiting Finance"
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Job Requests</h1>
          <p className="text-muted-foreground">Submit and track your recruitment requests</p>
        </div>
        <Button onClick={() => setShowWizard(true)}>+ New Request</Button>
      </div>

      {userRequests.length === 0 ? (
        <Card className="p-12 text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-semibold">No requests yet</p>
          <p className="text-muted-foreground mb-6">Create your first job request to get started</p>
          <Button onClick={() => setShowWizard(true)}>Create Request</Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {userRequests.map((req) => (
            <Card key={req.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {statusIcon(req)}
                    <div>
                      <h3 className="text-lg font-semibold">{req.position}</h3>
                      <p className="text-sm text-muted-foreground">{req.id}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Department</p>
                      <p className="font-semibold">{req.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Positions</p>
                      <p className="font-semibold">{req.quantity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Salary</p>
                      <p className="font-semibold text-sm">{req.salary}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Status</p>
                      <p className="font-semibold text-sm">{statusLabel(req)}</p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent"
                  onClick={() => setSelectedRequest(req)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
