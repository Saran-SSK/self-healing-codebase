'use client'

import { Terminal } from 'lucide-react'

interface LogsPanelProps {
  logs: string
}

export default function LogsPanel({ logs }: LogsPanelProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Terminal className="h-5 w-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">Output & Logs</h2>
      </div>

      <div className="rounded-lg border border-border bg-muted p-4">
        <pre className="overflow-x-auto text-xs text-foreground font-mono max-h-64 overflow-y-auto">
          <code>{logs}</code>
        </pre>
      </div>
    </div>
  )
}
