import { GenerationResult, Mode } from "@/types";

export async function generateRoast(imageFile?: File | null): Promise<GenerationResult> {
  // Placeholder AI roast generation logic
  return {
    success: true,
    result: "Placeholder Roast: You look like you spent 3 hours on that Kasavu mundu only for the Payasam to spill on it in 5 seconds.",
  };
}

export async function generateVibe(imageFile?: File | null): Promise<GenerationResult> {
  // Placeholder AI vibe check logic
  return {
    success: true,
    result: "Placeholder Vibe Check: 100% Traditional Onam Energy. Ready for Saddhya and Pookalam selfies!",
  };
}
