export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImage(file: File): ImageValidationResult {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  const maxSizeMB = 10;

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Invalid file type. Please upload a JPG, JPEG, or PNG image.",
    };
  }

  if (file.size > maxSizeMB * 1024 * 1024) {
    return {
      valid: false,
      error: `File size exceeds ${maxSizeMB}MB limit.`,
    };
  }

  return { valid: true };
}

export async function processImage(file: File): Promise<string> {
  // Placeholder image processing function (returns object URL or base64 preview)
  return URL.createObjectURL(file);
}
