"use client";

import React, { useRef, useState } from "react";
import { validateImage } from "@/lib/image";

interface PhotoUploaderProps {
  onPhotoSelect: (file: File) => void;
}

export function PhotoUploader({ onPhotoSelect }: PhotoUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const validation = validateImage(file);
    if (!validation.valid) {
      setErrorMsg(validation.error || "Invalid file selection.");
      return;
    }
    setErrorMsg(null);
    onPhotoSelect(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  return (
    <section className="w-full max-w-md mx-auto px-4 my-6">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          dragActive
            ? "border-amber-500 bg-amber-50"
            : "border-gray-300 bg-gray-50 hover:bg-gray-100"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg, image/jpg, image/png"
          onChange={handleChange}
          className="hidden"
          id="photo-upload-input"
        />

        <div className="space-y-4">
          <div className="text-4xl">📸</div>
          <div className="font-semibold text-gray-700">
            Drop your Onam photo here
          </div>
          <div className="text-xs text-gray-500">
            Supports JPG, JPEG, PNG (Max 10MB)
          </div>

          <button
            type="button"
            className="w-full sm:w-auto px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg shadow-sm transition-colors"
          >
            Choose Photo / Take Picture
          </button>
        </div>
      </div>

      {errorMsg && (
        <p className="mt-2 text-center text-sm text-red-600">{errorMsg}</p>
      )}
    </section>
  );
}

export default PhotoUploader;
