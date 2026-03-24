'use client'

import { useState, useRef } from 'react'
import { Upload, File } from 'lucide-react'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  selectedFile: File | null
}

export default function FileUpload({ onFileSelect, selectedFile }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileSelect(files[0])
    }
  }

  const handleFileSelect = (file: File) => {
    console.log('File selected:', file)
    console.log('File name:', file.name)
    console.log('File size:', file.size)
    
    if (file.name.endsWith('.py')) {
      console.log('Calling onFileSelect with:', file)
      onFileSelect(file)
    } else {
      alert('Please select a Python (.py) file')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('Input change triggered')
    console.log('Files:', e.target.files)
    const files = e.target.files
    if (files && files[0]) {
      console.log('Calling handleFileSelect with:', files[0])
      handleFileSelect(files[0])
    } else {
      console.log('No files found')
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Upload Python File</h2>

      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`rounded-lg border-2 border-dashed p-8 text-center cursor-pointer transition ${
          isDragging
            ? 'border-accent bg-accent bg-opacity-10'
            : 'border-border hover:border-accent hover:bg-muted'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".py"
          onChange={handleInputChange}
          className="hidden"
        />
        <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
        <p className="font-medium text-foreground">Drag and drop your file</p>
        <p className="text-sm text-muted-foreground">or click to select</p>
      </div>

      {selectedFile && (
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-muted p-3">
          <File className="h-5 w-5 text-accent" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{selectedFile.name}</p>
            <p className="text-xs text-muted-foreground">
              {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
