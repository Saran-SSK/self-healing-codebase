'use client'

import { AlertCircle } from 'lucide-react'

interface IssuesPanelProps {
  issues: string[]
}

export default function IssuesPanel({ issues }: IssuesPanelProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="h-5 w-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">Found {issues.length} Issues</h2>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {issues.map((issue, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-muted p-3 hover:bg-muted hover:bg-opacity-80 transition"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm text-foreground">{issue}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
