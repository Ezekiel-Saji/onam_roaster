"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhotoUploader from "@/components/PhotoUploader";
import PhotoPreview from "@/components/PhotoPreview";
import ModeSelector from "@/components/ModeSelector";
import ResultSection from "@/components/ResultSection";
import StorySection from "@/components/StorySection";
import Footer from "@/components/Footer";
import { AppState, Mode } from "@/types";
import { processImage } from "@/lib/image";

export default function Home() {
  const router = useRouter();
  const [state, setState] = useState<AppState>({
    image: null,
    previewUrl: null,
    mode: null,
    result: null,
    loading: false,
    showStory: false,
    selectedTemplate: "Default",
  });

  const handlePhotoSelect = async (file: File) => {
    const url = await processImage(file);
    setState({
      image: file,
      previewUrl: url,
      mode: null,
      result: null,
      loading: false,
      showStory: false,
      selectedTemplate: "Default",
    });
  };

  const handleRemovePhoto = () => {
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
    }
    setState({
      image: null,
      previewUrl: null,
      mode: null,
      result: null,
      loading: false,
      showStory: false,
      selectedTemplate: "Default",
    });
  };

  const handleSelectMode = async (mode: Mode) => {
    setState((prev) => ({
      ...prev,
      mode,
      loading: true,
      result: null,
      showStory: false,
    }));

    try {
      // Call placeholder API route
      const response = await fetch(`/api/${mode}`, { method: "POST" });
      const data = await response.json();
      const result = data.result || "Placeholder generation complete.";

      // Save to sessionStorage and navigate to results page
      sessionStorage.setItem(
        "onam_result",
        JSON.stringify({
          previewUrl: state.previewUrl,
          result,
          mode,
        })
      );
      router.push("/results");

      setState((prev) => ({
        ...prev,
        loading: false,
        result,
      }));
    } catch (err) {
      console.error("API error:", err);
      setState((prev) => ({
        ...prev,
        loading: false,
        result: "Failed to generate result. Please try again.",
      }));
    }
  };

  const handleRegenerate = () => {
    if (state.mode) {
      handleSelectMode(state.mode);
    }
  };

  const handleCreateStory = () => {
    setState((prev) => ({
      ...prev,
      showStory: true,
    }));
  };

  const handleChangeStyle = () => {
    const templates = ["Default", "Kasavu Gold", "Floral Pookalam", "Onam Classic"];
    const currentIndex = templates.indexOf(state.selectedTemplate || "Default");
    const nextTemplate = templates[(currentIndex + 1) % templates.length];
    setState((prev) => ({
      ...prev,
      selectedTemplate: nextTemplate,
    }));
  };

  return (
    <div className="flex-1 flex flex-col justify-between">
      <div>
        {/* 1. Header */}
        <Header />

        {/* 2. Hero */}
        <Hero />

        {/* 3. PhotoUploader / 4. PhotoPreview */}
        {!state.previewUrl ? (
          <PhotoUploader onPhotoSelect={handlePhotoSelect} />
        ) : (
          <PhotoPreview
            previewUrl={state.previewUrl}
            onChangePhoto={handleRemovePhoto}
            onRemovePhoto={handleRemovePhoto}
          />
        )}

        {/* 5. ModeSelector */}
        {state.previewUrl && (
          <ModeSelector
            selectedMode={state.mode}
            loading={state.loading}
            onSelectMode={handleSelectMode}
          />
        )}
      </div>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
