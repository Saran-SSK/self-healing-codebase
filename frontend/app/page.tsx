'use client'

import { useState } from 'react'
import FileUpload from '@/components/file-upload'
import IssuesPanel from '@/components/issues-panel'
import CodeComparison from '@/components/code-comparison'
import LogsPanel from '@/components/logs-panel'

export default function Home() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [issues, setIssues] = useState<Array<any>>([])
  const [originalCode, setOriginalCode] = useState('')
  const [fixedCode, setFixedCode] = useState('')
  const [logs, setLogs] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileUpload = (file: File) => {
    console.log('handleFileUpload called with:', file)
    console.log('File name:', file.name)
    console.log('File size:', file.size)
    
    setUploadedFile(file)
    setIssues([])
    setOriginalCode('')
    setFixedCode('')
    setLogs('')
    
    console.log('uploadedFile state set to:', file)
  }

  const handleAnalyze = async () => {
    if (!uploadedFile) return

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', uploadedFile)

      const response = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Analysis failed')
      const data = await response.json()
      setIssues(data.issues || [])
      setLogs(`Found ${data.issues?.length || 0} issues in the code`)
    } catch (error) {
      setLogs(`Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleFix = async () => {
    if (!uploadedFile) return

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', uploadedFile)

      const response = await fetch('http://127.0.0.1:8000/fix', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Fix failed')
      const data = await response.json()
      
      // Read the file content to display as original code
      const fileContent = await uploadedFile.text()
      setOriginalCode(fileContent)
      setFixedCode(data.fixed_code || '')
      setLogs('Code fixed successfully')
    } catch (error) {
      setLogs(`Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleValidate = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/validate', {
        method: 'GET',
      })

      if (!response.ok) throw new Error('Validation failed')
      const data = await response.json()
      setLogs(data.result || 'Validation complete')
    } catch (error) {
      setLogs(`Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleExplain = async () => {
    if (!originalCode || !fixedCode) {
      setLogs('Please fix the code first to get an explanation')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          original_code: originalCode,
          fixed_code: fixedCode,
        }),
      })

      if (!response.ok) throw new Error('Explanation failed')
      const data = await response.json()
      setLogs(data.explanation || 'No explanation available')
    } catch (error) {
      setLogs(`Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight">Self-Healing Codebase System</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Analyze, fix, and validate your Python code automatically
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Upload & Controls */}
          <div className="lg:col-span-1">
            <FileUpload onFileSelect={handleFileUpload} selectedFile={uploadedFile} />
            
            {/* Debug Info */}
            <div className="mt-4 p-3 rounded-lg bg-muted text-xs">
              <p className="font-mono">Debug Info:</p>
              <p>uploadedFile: {uploadedFile ? uploadedFile.name : 'null'}</p>
              <p>uploadedFile size: {uploadedFile ? uploadedFile.size : 'N/A'}</p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleAnalyze}
                disabled={!uploadedFile || loading}
                className="w-full rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
              <button
                onClick={handleFix}
                disabled={!uploadedFile || loading}
                className="w-full rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Fixing...' : 'Fix'}
              </button>
              <button
                onClick={handleValidate}
                disabled={loading}
                className="w-full rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Validating...' : 'Validate'}
              </button>
              <button
                onClick={handleExplain}
                disabled={loading || !originalCode || !fixedCode}
                className="w-full rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Explaining...' : 'Explain'}
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {issues.length > 0 && <IssuesPanel issues={issues} />}

            {(originalCode || fixedCode) && (
              <CodeComparison original={originalCode} fixed={fixedCode} />
            )}

            {logs && <LogsPanel logs={logs} />}
          </div>
        </div>
      </main>
    </div>
  )
}
