"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Phone, Mail, MapPin, Briefcase, CheckCircle2, X, Clock } from "lucide-react"

export default function CandidateManagement({ user, requests, candidates, setCandidates }: any) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [showAddCandidate, setShowAddCandidate] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<any>(null)
  const [newCandidateForm, setNewCandidateForm] = useState({
    name: "",
    phone: "",
    email: "",
    experience: "",
    location: "",
  })

  if (user.role !== "operations") {
    return (
      <div className="p-8">
        <Card className="p-8 text-center">
          <p className="text-lg font-semibold text-destructive">Access Denied</p>
          <p className="text-muted-foreground">Only Operations team can manage candidates</p>
        </Card>
      </div>
    )
  }

  const approvedRequests = requests.filter((r) => r.financeApproved && r.accountManagerApproved)

  const statusColors: any = {
    waiting: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
    interview: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  }

  const interviewStatusColors: any = {
    accepted: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    waiting_list: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  }

  const interviewStatusIcons: any = {
    accepted: <CheckCircle2 className="h-4 w-4" />,
    rejected: <X className="h-4 w-4" />,
    waiting_list: <Clock className="h-4 w-4" />,
  }

  const handleAddCandidate = (e: any) => {
    e.preventDefault()
    if (!selectedRequest) {
      alert("Please select a request")
      return
    }

    const newCandidate = {
      id: Math.random(),
      ...newCandidateForm,
      position: selectedRequest.position,
      requestId: selectedRequest.id,
      status: "waiting",
      interviewStatus: null,
      rating: 4,
    }

    setCandidates([...candidates, newCandidate])
    setNewCandidateForm({ name: "", phone: "", email: "", experience: "", location: "" })
    setShowAddCandidate(false)
    setSelectedRequest(null)
    alert(`Candidate ${newCandidate.name} added to ${newCandidate.position} request`)
  }

  const updateInterviewStatus = (candidateId: number, status: string) => {
    setCandidates(
      candidates.map((c) => (c.id === candidateId ? { ...c, interviewStatus: status, status: "interview" } : c)),
    )
    setSelectedCandidate(null)
  }

  const filteredCandidates = candidates.filter(
    (c) =>
      (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.position.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === "all" || c.status === filterStatus),
  )

  if (selectedCandidate) {
    return (
      <div className="p-8">
        <Button variant="outline" onClick={() => setSelectedCandidate(null)} className="mb-6 bg-transparent">
          ← Back to Candidates
        </Button>

        <Card className="p-8">
          <div className="mb-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold">{selectedCandidate.name}</h1>
                <p className="text-muted-foreground mt-2">{selectedCandidate.position}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-8 pb-8 border-b border-border">
              <div>
                <p className="text-sm text-muted-foreground">Experience</p>
                <p className="font-semibold text-lg">{selectedCandidate.experience}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${statusColors[selectedCandidate.status]}`}
                >
                  {selectedCandidate.status.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold mt-2">{selectedCandidate.location}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Contact</p>
                <p className="font-semibold mt-2">{selectedCandidate.phone}</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Set Interview Result</h2>
            {selectedCandidate.status === "waiting" || selectedCandidate.status === "interview" ? (
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => updateInterviewStatus(selectedCandidate.id, "accepted")}
                  className={`p-6 rounded-lg border-2 text-center transition-all ${
                    selectedCandidate.interviewStatus === "accepted"
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : "border-border hover:border-green-500"
                  }`}
                >
                  <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="font-semibold">1. Accepted</p>
                  <p className="text-sm text-muted-foreground">Passed interview</p>
                </button>

                <button
                  onClick={() => updateInterviewStatus(selectedCandidate.id, "rejected")}
                  className={`p-6 rounded-lg border-2 text-center transition-all ${
                    selectedCandidate.interviewStatus === "rejected"
                      ? "border-red-500 bg-red-50 dark:bg-red-950"
                      : "border-border hover:border-red-500"
                  }`}
                >
                  <X className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="font-semibold">2. Rejected</p>
                  <p className="text-sm text-muted-foreground">Did not pass</p>
                </button>

                <button
                  onClick={() => updateInterviewStatus(selectedCandidate.id, "waiting_list")}
                  className={`p-6 rounded-lg border-2 text-center transition-all ${
                    selectedCandidate.interviewStatus === "waiting_list"
                      ? "border-orange-500 bg-orange-50 dark:bg-orange-950"
                      : "border-border hover:border-orange-500"
                  }`}
                >
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="font-semibold">3. Waiting List</p>
                  <p className="text-sm text-muted-foreground">Future consideration</p>
                </button>
              </div>
            ) : (
              <div className="p-6 rounded-lg bg-muted/50">
                <p className="text-center text-muted-foreground">Interview result already set</p>
              </div>
            )}

            {selectedCandidate.interviewStatus && (
              <div
                className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${interviewStatusColors[selectedCandidate.interviewStatus]}`}
              >
                {interviewStatusIcons[selectedCandidate.interviewStatus]}
                <div>
                  <p className="font-semibold">
                    Status: {selectedCandidate.interviewStatus.replace("_", " ").toUpperCase()}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <a href={`tel:${selectedCandidate.phone}`} className="flex-1">
              <Button className="w-full gap-2">
                <Phone className="h-4 w-4" /> Call
              </Button>
            </a>
            <a href={`mailto:${selectedCandidate.email}`} className="flex-1">
              <Button variant="outline" className="w-full gap-2 bg-transparent">
                <Mail className="h-4 w-4" /> Email
              </Button>
            </a>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Candidate Management</h1>
        <p className="text-muted-foreground">Operations: Add candidates and manage interview results</p>
      </div>

      <Button onClick={() => setShowAddCandidate(!showAddCandidate)} className="mb-6">
        {showAddCandidate ? "Cancel" : "+ Add Candidate"}
      </Button>

      {showAddCandidate && (
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Candidate</h2>
          <form onSubmit={handleAddCandidate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Select Request</label>
              <select
                value={selectedRequest?.id || ""}
                onChange={(e) => setSelectedRequest(approvedRequests.find((r) => r.id === e.target.value))}
                required
                className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Choose a request...</option>
                {approvedRequests.map((req) => (
                  <option key={req.id} value={req.id}>
                    {req.position} ({req.id})
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              placeholder="Candidate Name"
              value={newCandidateForm.name}
              onChange={(e) => setNewCandidateForm({ ...newCandidateForm, name: e.target.value })}
              required
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              placeholder="Email"
              value={newCandidateForm.email}
              onChange={(e) => setNewCandidateForm({ ...newCandidateForm, email: e.target.value })}
              required
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={newCandidateForm.phone}
              onChange={(e) => setNewCandidateForm({ ...newCandidateForm, phone: e.target.value })}
              required
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Years of Experience"
              value={newCandidateForm.experience}
              onChange={(e) => setNewCandidateForm({ ...newCandidateForm, experience: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Location"
              value={newCandidateForm.location}
              onChange={(e) => setNewCandidateForm({ ...newCandidateForm, location: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button type="submit" className="w-full">
              Add Candidate
            </Button>
          </form>
        </Card>
      )}

      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search candidates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Status</option>
          <option value="waiting">Waiting</option>
          <option value="interview">Interview</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-4">
        {filteredCandidates.map((candidate) => (
          <Card key={candidate.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{candidate.name}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {candidate.position}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {candidate.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
              <div>
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="font-semibold">{candidate.experience}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${statusColors[candidate.status]}`}
                >
                  {candidate.status.toUpperCase()}
                </span>
              </div>
            </div>

            {candidate.interviewStatus && (
              <div className="mb-4 p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Interview Result</p>
                <div className="flex items-center gap-2">
                  {interviewStatusIcons[candidate.interviewStatus]}
                  <span className="text-sm font-semibold">
                    {candidate.interviewStatus.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <a
                href={`tel:${candidate.phone}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-sm"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={`mailto:${candidate.email}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-sm"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>

            <Button className="w-full" onClick={() => setSelectedCandidate(candidate)}>
              {candidate.interviewStatus ? "View Profile" : "Set Interview Result"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
