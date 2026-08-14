import React from "react";

export function Hero() {
  return (
    <section className="w-full text-center py-8 px-4 max-w-2xl mx-auto space-y-4">
      {/* Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
        ONAM UNFILTERED 🌼
      </h1>

      {/* Subtitle Placeholder */}
      <p className="text-xl sm:text-2xl font-medium text-amber-700">
        &quot;How Onam are you, really?&quot;
      </p>

      {/* Introductory Text Placeholder */}
      <p className="text-base text-gray-600">
        Your Onam photo. Our AI. No mercy. Upload your Onam look and find out what the internet would say.
      </p>
    </section>
  );
}

export default Hero;
