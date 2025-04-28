"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Upload, X } from "lucide-react"
import { UploadDropzone } from "@/lib/uploadthings"
import axios from "axios"


interface ProfileImageUploadProps {
  onClose: () => void
  onUpload: (imageUrl: string) => void
}

export default function ProfileImageUpload({ onClose, onUpload }: ProfileImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (fileUrl: string) => {
    const response = await axios.post("/api/user",{image:fileUrl})
    if(response.data.success){
      setIsUploading(true)
      setPreviewImage(fileUrl)
      onUpload(fileUrl)
      setIsUploading(false)
    }
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-[#1a1a1a] border-[#1c1c1c] text-white">
        <DialogHeader>
          <DialogTitle>Update profile image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!previewImage ? (
            <UploadDropzone
              endpoint="imageUploader"
              onClientUploadComplete={(res) => {
                if (res && res.length > 0) {
                  handleUpload(res[0].url)
                }
              }}
              onUploadError={(error) => alert(`Upload failed: ${error.message}`)}
              className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors border-[#1c1c1c] hover:border-[#6957E1]/50 hover:bg-[#1c1c1c]"
            />
          ) : (
            <div className="relative">
              <img
                src={previewImage || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg"
              />
              <Button
                variant="outline"
                size="icon"
                className="absolute top-2 right-2 rounded-full bg-[#1a1a1a]/80 hover:bg-red-500/90 border-0"
                onClick={() => setPreviewImage(null)}
              >
                <X size={18} />
              </Button>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {/* <Button
            disabled={!previewImage || isUploading}
            className="bg-[#6957E1] hover:bg-[#8575e9]"
            onClick={() => onUpload(previewImage as string)}
          >
            {isUploading ? "Uploading..." : "Save"}
          </Button> */}
        </div>
      </DialogContent>
    </Dialog>
  )
}
