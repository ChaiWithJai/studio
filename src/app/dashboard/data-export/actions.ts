"use server";

import { deidentifyDataExports, DeidentifyDataExportsOutput } from "@/ai/flows/deidentify-data-exports";

type DeidentificationResult = {
    success: boolean;
    data?: DeidentifyDataExportsOutput;
    error?: string;
};

export async function handleDeidentification(
  text: string
): Promise<DeidentificationResult> {
  if (!text.trim()) {
    return { success: false, error: "Input text cannot be empty." };
  }
  try {
    const result = await deidentifyDataExports({ text });
    return { success: true, data: result };
  } catch (error) {
    console.error("De-identification failed:", error);
    return { success: false, error: "An unexpected error occurred while processing the data." };
  }
}
