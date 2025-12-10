"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle } from "lucide-react"

export default function JobRequestWizard({ onBack, onSubmit }: any) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    position: "",
    department: "",
    specialization: "",
    experience: "mid",
    salary: "",
    accommodation: false,
    quantity: 1,
    description: "",
    requester: "",
    email: "",
    phone: "",
    languageRequired: false,
    englishLevel: "none",
    housingProvided: false,
  })
  const [errors, setErrors] = useState<any>({})

  const experienceLevels = [
    { value: "entry", label: "Entry Level (0-2 years)" },
    { value: "mid", label: "Mid Level (2-5 years)" },
    { value: "senior", label: "Senior Level (5-10 years)" },
    { value: "executive", label: "Executive (10+ years)" },
  ]

  const englishLevels = [
    { value: "none", label: "Not Required" },
    { value: "basic", label: "Basic" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced (Fluent)" },
  ]

  const departmentSpecializations: any = {
    tech: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "DevOps Engineer", "Data Scientist"],
    healthcare: ["Nurse", "Doctor", "Surgeon", "Pharmacist", "Medical Technician"],
    hospitality: ["Chef", "Hotel Manager", "Waiter", "Housekeeper", "Receptionist"],
    finance: ["Accountant", "Financial Analyst", "Auditor", "Tax Specialist", "Investment Manager"],
    education: ["Teacher", "Tutor", "Professor", "Trainer", "Curriculum Specialist"],
    engineering: [
      "Software Engineer",
      "Civil Engineer",
      "Mechanical Engineer",
      "Electrical Engineer",
      "Project Manager",
    ],
    other: ["Other Specialist"],
  }

  const steps = [
    { id: 1, title: "Position Details", fields: ["position", "department", "specialization"] },
    { id: 2, title: "Requirements", fields: ["experience", "salary", "quantity"] },
    {
      id: 3,
      title: "Additional Info",
      fields: ["accommodation", "description", "languageRequired", "englishLevel", "housingProvided"],
    },
    { id: 4, title: "Your Details", fields: ["requester", "email", "phone"] },
  ]

  const validateStep = () => {
    const currentStepFields = steps[step - 1].fields
    const newErrors: any = {}

    currentStepFields.forEach((field) => {
      const value = formData[field as keyof typeof formData]

      if (field === "salary") {
        if (!formData.salary || formData.salary.trim() === "") {
          newErrors[field] = "Salary range is required"
        }
      } else if (field === "description") {
        if (!formData.description || formData.description.trim() === "") {
          newErrors[field] = "Job description is required"
        }
      } else if (field === "position" || field === "requester" || field === "email" || field === "phone") {
        if (!value || (typeof value === "string" && value.trim() === "")) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
        }
      } else if (field === "department" || field === "specialization") {
        if (!value) {
          newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
        }
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      if (step < steps.length) setStep(step + 1)
    }
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    if (validateStep()) {
      onSubmit(formData)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Job Request Form</h1>
          <p className="text-muted-foreground">
            Step {step} of {steps.length}
          </p>
          <div className="flex gap-2 mt-4">
            {steps.map((s) => (
              <div
                key={s.id}
                className={`h-2 flex-1 rounded-full transition-all ${s.id <= step ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>

        <Card className="p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-6">{steps[step - 1].title}</h2>

          <div className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Position Title *</label>
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g., Software Engineer, Chef, Nurse"
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.position ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.position && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.position}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Department *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value, specialization: "" })}
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.department ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  >
                    <option value="">Select Department</option>
                    <option value="tech">Technology</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="hospitality">Hospitality</option>
                    <option value="finance">Finance</option>
                    <option value="education">Education</option>
                    <option value="engineering">Engineering</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.department && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.department}
                    </p>
                  )}
                </div>
                {formData.department && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Specialization *</label>
                    <select
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.specialization ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                    >
                      <option value="">Select Specialization</option>
                      {(departmentSpecializations[formData.department] || []).map((spec: string) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                    {errors.specialization && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.specialization}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Experience Level *</label>
                  <div className="space-y-2">
                    {experienceLevels.map((level) => (
                      <label key={level.value} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="experience"
                          value={level.value}
                          checked={formData.experience === level.value}
                          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                          className="w-4 h-4"
                        />
                        <span>{level.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Salary Range (per month) *</label>
                  <input
                    type="text"
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    placeholder="e.g., $2000 - $3500"
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.salary ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.salary && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.salary}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Number of Positions *</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number.parseInt(e.target.value) })}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.accommodation}
                    onChange={(e) => setFormData({ ...formData, accommodation: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>Company provides accommodation</span>
                </label>
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-medium mb-4">Housing Information</h3>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.housingProvided}
                      onChange={(e) => setFormData({ ...formData, housingProvided: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span>Housing provided by company</span>
                  </label>
                </div>
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-medium mb-4">Language Requirements</h3>
                  <label className="flex items-center gap-3 cursor-pointer mb-4">
                    <input
                      type="checkbox"
                      checked={formData.languageRequired}
                      onChange={(e) => setFormData({ ...formData, languageRequired: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span>English language required</span>
                  </label>
                  {formData.languageRequired && (
                    <div>
                      <label className="block text-sm font-medium mb-2">English Level *</label>
                      <select
                        value={formData.englishLevel}
                        onChange={(e) => setFormData({ ...formData, englishLevel: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.englishLevel ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                      >
                        {englishLevels.map((level) => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                      {errors.englishLevel && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.englishLevel}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Job Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Tell us more about the role, responsibilities, and requirements..."
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.description ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.description}
                    </p>
                  )}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.requester}
                    onChange={(e) => setFormData({ ...formData, requester: e.target.value })}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.requester ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.requester && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.requester}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.email ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full px-4 py-3 rounded-lg bg-input border ${errors.phone ? "border-red-500" : "border-border"} focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" onClick={handlePrev} disabled={step === 1} className="flex-1 bg-transparent">
            <ChevronLeft className="h-4 w-4 mr-2" /> Previous
          </Button>
          {step < steps.length ? (
            <Button onClick={handleNext} className="flex-1">
              Next <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="flex-1">
              <CheckCircle2 className="h-4 w-4 mr-2" /> Submit Request
            </Button>
          )}
          <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
