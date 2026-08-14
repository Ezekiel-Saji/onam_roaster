export type Mode = "roast" | "vibe";

export type StoryTemplate = string;

export interface GenerationResult {
  success: boolean;
  result: string;
}

export interface AppState {
  image: File | null;
  previewUrl: string | null;
  mode: Mode | null;
  result: string | null;
  loading: boolean;
  showStory: boolean;
  selectedTemplate: StoryTemplate | null;
}
