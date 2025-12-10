"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Users, Zap, Globe } from "lucide-react"
import JobRequestWizard from "./job-request-wizard"
import LoginForm from "./login-form"

export default function PublicLanding({ onLogin, onSubmitRequest }: any) {
  const [showWizard, setShowWizard] = useState(false)
  const [showLogin, setShowLogin] = useState(false)

  const handleRequestSubmit = (formData: any) => {
    if (onSubmitRequest) {
      onSubmitRequest(formData)
    }
    alert("Request submitted successfully! Finance Manager will review your request soon.")
    setShowWizard(false)
  }

  if (showWizard) {
    return <JobRequestWizard onBack={() => setShowWizard(false)} onSubmit={handleRequestSubmit} />
  }

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8">
          <h1 className="text-2xl font-bold mb-6">Internal Login</h1>
          <LoginForm onLogin={onLogin} onCancel={() => setShowLogin(false)} />
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">EL-Maaly</h1>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => setShowLogin(true)}>
              Internal Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6 text-balance">Global Recruitment Made Simple</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Connect with top international talent. Request positions, manage candidates, and track hiring progress all
            in one place.
          </p>
          <Button size="lg" onClick={() => setShowWizard(true)} className="gap-2">
            Request a Position <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Users,
              title: "Find Global Talent",
              description: "Access our network of international professionals ready to work.",
            },
            {
              icon: Zap,
              title: "Fast Processing",
              description: "Submit requests and get matched with qualified candidates in days.",
            },
            {
              icon: Globe,
              title: "Worldwide Coverage",
              description: "Our agency covers multiple countries and specializations.",
            },
          ].map((feature, i) => {
            const Icon = feature.icon
            return (
              <Card key={i} className="p-8 text-center hover:shadow-lg transition-shadow">
                <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Stats */}
        <Card className="p-12 bg-primary/5">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2500+", label: "Placements" },
              { value: "45", label: "Countries" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "24/7", label: "Support" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}
