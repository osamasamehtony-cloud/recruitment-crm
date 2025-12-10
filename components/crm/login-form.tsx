"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function LoginForm({ onLogin, onCancel }: any) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const demoUsers = {
    "manager@elmaaly.com": {
      password: "password",
      name: "Sarah Admin",
      role: "account_manager",
      description: "Account Manager - Approve job requests & manage accounts",
    },
    "finance@elmaaly.com": {
      password: "password",
      name: "Ahmed Finance",
      role: "finance",
      description: "Finance Manager - Budget approval & payment processing",
    },
    "ops@elmaaly.com": {
      password: "password",
      name: "Fatima Ops",
      role: "operations",
      description: "Operations Manager - Recruitment & candidate sourcing",
    },
    "top@elmaaly.com": {
      password: "password",
      name: "Mr. Hassan",
      role: "management",
      description: "Executive - View reports & strategic analytics",
    },
    "admin@elmaaly.com": {
      password: "password",
      name: "Admin User",
      role: "admin",
      description: "System Admin - Manage users & system settings",
    },
  }

  const handleLogin = () => {
    const user = (demoUsers as any)[email]
    if (user && user.password === password) {
      onLogin({ email, ...user })
    } else {
      alert("Invalid credentials. Select an account below or type the email/password.")
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Select Demo Account</label>
        <div className="grid gap-2 mb-6 max-h-60 overflow-y-auto">
          {Object.entries(demoUsers).map(([email_key, user_data]: any) => (
            <button
              key={email_key}
              onClick={() => setEmail(email_key)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                email === email_key ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
            >
              <p className="font-semibold text-sm">{user_data.name}</p>
              <p className="text-xs text-muted-foreground">{user_data.description}</p>
              <p className="text-xs text-primary mt-1">Email: {email_key}</p>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="manager@elmaaly.com"
          className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <p className="text-xs text-muted-foreground mt-1">All demo accounts use: password</p>
      </div>
      <div className="flex gap-2 pt-4">
        <Button onClick={handleLogin} className="flex-1">
          Login
        </Button>
        <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
          Back
        </Button>
      </div>
    </div>
  )
}
