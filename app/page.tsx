"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LoadingState from "@/components/LoadingState";
import ResultSection from "@/components/ResultSection";
import StorySection from "@/components/StorySection";
import Footer from "@/components/Footer";
import { AppState, Mode, StoryTemplate } from "@/types";
import { processImage } from "@/lib/image";

export default function Home() {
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
    // previewUrl is a base64 data URL — no blob to revoke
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

      setState((prev) => ({
        ...prev,
        loading: false,
        result: data.result || "Placeholder generation complete.",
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
    const templates: StoryTemplate[] = [
      "Default",
      "Kasavu Gold",
      "Floral Pookalam",
      "Onam Classic",
    ];
    const currentIndex = templates.indexOf(
      (state.selectedTemplate as StoryTemplate) || "Default"
    );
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
        <Hero
          previewUrl={state.previewUrl}
          loading={state.loading}
          selectedMode={state.mode}
          onPhotoSelect={handlePhotoSelect}
          onChangePhoto={handleRemovePhoto}
          onSelectMode={handleSelectMode}
        />

        {/* 6. LoadingState */}
        {state.loading && <LoadingState mode={state.mode} />}

        {/* 7. ResultSection */}
        {state.result && !state.loading && (
          <ResultSection
            result={state.result}
            mode={state.mode}
            onRegenerate={handleRegenerate}
            onCreateStory={handleCreateStory}
          />
        )}

        {/* 8. StorySection */}
        {state.showStory && (
          <StorySection
            previewUrl={state.previewUrl}
            result={state.result}
            mode={state.mode}
            selectedTemplate={state.selectedTemplate}
            onChangeStyle={handleChangeStyle}
          />
        )}
      </div>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
