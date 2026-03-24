'use client'

import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface CodeComparisonProps {
  original: string
  fixed: string
}

export default function CodeComparison({ original, fixed }: CodeComparisonProps) {
  const [copiedOriginal, setCopiedOriginal] = useState(false)
  const [copiedFixed, setCopiedFixed] = useState(false)

  const copyToClipboard = (text: string, setCopied: (val: boolean) => void) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Code Comparison</h2>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Original Code */}
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="flex items-center justify-between bg-muted px-4 py-2">
            <h3 className="font-medium text-foreground">Original Code</h3>
            <button
              onClick={() => copyToClipboard(original, setCopiedOriginal)}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground transition"
            >
              {copiedOriginal ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto bg-card p-4 text-xs text-foreground font-mono max-h-96 overflow-y-auto">
            <code>{original}</code>
          </pre>
        </div>

        {/* Fixed Code */}
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="flex items-center justify-between bg-muted px-4 py-2">
            <h3 className="font-medium text-foreground">Fixed Code</h3>
            <button
              onClick={() => copyToClipboard(fixed, setCopiedFixed)}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground transition"
            >
              {copiedFixed ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto bg-card p-4 text-xs text-foreground font-mono max-h-96 overflow-y-auto">
            <code>{fixed}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}
