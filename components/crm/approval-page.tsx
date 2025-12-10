"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, X, Clock, Eye } from "lucide-react"

export default function ApprovalPage({ requests, setRequests, user }: any) {
  const [selectedRequest, setSelectedRequest] = useState<any>(null)

  if (selectedRequest) {
    const handleApprove = () => {
      setRequests(
        requests.map((r) => {
          if (r.id === selectedRequest.id) {
            if (user.role === "finance") {
              return { ...r, financeApproved: true, status: "pending_account_manager" }
            } else if (user.role === "account_manager") {
              return { ...r, accountManagerApproved: true, status: "approved" }
            }
          }
          return r
        }),
      )
      setSelectedRequest(null)
    }

    const handleReject = () => {
      setRequests(
        requests.map((r) => {
          if (r.id === selectedRequest.id) {
            return { ...r, status: "rejected" }
          }
          return r
        }),
      )
      setSelectedRequest(null)
    }

    const isAlreadyApproved =
      user.role === "finance"
        ? selectedRequest.financeApproved
        : user.role === "account_manager"
          ? selectedRequest.accountManagerApproved
          : false

    return (
      <div className="p-8">
        <Button variant="outline" onClick={() => setSelectedRequest(null)} className="mb-6 bg-transparent">
          ← Back to Approvals
        </Button>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{selectedRequest.position}</h1>
            <p className="text-muted-foreground">
              {selectedRequest.id} • Requested by {selectedRequest.requester}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="font-semibold text-lg mb-4">Request Details</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Position</p>
                  <p className="font-semibold text-lg">{selectedRequest.position}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-semibold">{selectedRequest.department}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Number of Positions</p>
                  <p className="font-semibold">{selectedRequest.quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Salary Range</p>
                  <p className="font-semibold">{selectedRequest.salary}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Experience Level</p>
                  <p className="font-semibold capitalize">{selectedRequest.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Accommodation Needed</p>
                  <p className="font-semibold">{selectedRequest.accommodation ? "Yes" : "No"}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-4">Requester Information</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-semibold">{selectedRequest.requester}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold">{selectedRequest.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold">{selectedRequest.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {selectedRequest.description && (
            <div className="mb-8 p-6 rounded-lg bg-secondary/30">
              <h2 className="font-semibold text-lg mb-2">Job Description</h2>
              <p>{selectedRequest.description}</p>
            </div>
          )}

          {!isAlreadyApproved && (
            <div className="flex gap-3">
              <Button onClick={handleApprove} className="flex-1 gap-2">
                <CheckCircle2 className="h-4 w-4" /> Approve Request
              </Button>
              <Button onClick={handleReject} variant="destructive" className="flex-1 gap-2">
                <X className="h-4 w-4" /> Reject Request
              </Button>
            </div>
          )}

          {isAlreadyApproved && (
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-green-900 dark:text-green-100">Already Approved</p>
                  <p className="text-sm text-green-700 dark:text-green-200">
                    {user.role === "finance" ? "Finance" : "Account Manager"} has already approved this request
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    )
  }

  let pendingRequests = requests

  if (user.role === "finance") {
    pendingRequests = requests.filter((r) => !r.financeApproved)
  } else if (user.role === "account_manager") {
    pendingRequests = requests.filter((r) => r.financeApproved && !r.accountManagerApproved)
  } else if (user.role === "management") {
    pendingRequests = requests
  }

  const approvedByYou = requests.filter((r) => {
    if (user.role === "finance") return r.financeApproved
    if (user.role === "account_manager") return r.accountManagerApproved
    return false
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {user.role === "finance" ? "Finance" : user.role === "account_manager" ? "Account Manager" : "Management"}{" "}
          Approvals
        </h1>
        <p className="text-muted-foreground">Review and approve job requests</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <Card className="p-6">
          <p className="text-muted-foreground text-sm">Pending Approvals</p>
          <p className="text-3xl font-bold mt-2">{pendingRequests.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm">Approved by You</p>
          <p className="text-3xl font-bold mt-2 text-green-600">{approvedByYou.length}</p>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Pending Approvals */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Pending Review ({pendingRequests.length})</h2>
          {pendingRequests.length === 0 ? (
            <Card className="p-8 text-center">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-semibold">No pending approvals</p>
              <p className="text-muted-foreground">All requests have been reviewed</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {pendingRequests.map((req) => (
                <Card key={req.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{req.position}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {req.id} • {req.department} • {req.quantity} positions
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Salary</p>
                          <p className="font-semibold text-sm">{req.salary}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Experience</p>
                          <p className="font-semibold capitalize text-sm">{req.experience}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Requester</p>
                          <p className="font-semibold text-sm">{req.requester}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <p className="font-semibold text-sm text-yellow-600 capitalize">{req.status || "pending"}</p>
                        </div>
                      </div>
                    </div>

                    <Button onClick={() => setSelectedRequest(req)} className="gap-2">
                      <Eye className="h-4 w-4" /> Review
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Already Approved */}
        {approvedByYou.length > 0 && user.role !== "management" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Approved by You ({approvedByYou.length})</h2>
            <div className="space-y-3">
              {approvedByYou.map((req) => (
                <Card
                  key={req.id}
                  className="p-4 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold">{req.position}</p>
                      <p className="text-sm text-muted-foreground">{req.id}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
