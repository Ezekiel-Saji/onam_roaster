"use client";

import React from "react";

interface PhotoPreviewProps {
  previewUrl: string;
  onChangePhoto: () => void;
  onRemovePhoto: () => void;
}

export function PhotoPreview({
  previewUrl,
  onChangePhoto,
  onRemovePhoto,
}: PhotoPreviewProps) {
  return (
    <section className="w-full max-w-md mx-auto px-4 my-6 text-center">
      <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-gray-900 aspect-square max-h-80 mx-auto flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewUrl}
          alt="Uploaded Onam Preview"
          className="object-contain w-full h-full"
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onChangePhoto}
          className="px-4 py-2 text-sm font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors"
        >
          Change Photo
        </button>
        <button
          type="button"
          onClick={onRemovePhoto}
          className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          Remove Photo
        </button>
      </div>
    </section>
  );
}

export default PhotoPreview;
