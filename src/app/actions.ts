"use server";

import {
  CareerAdviceInput,
  generateCareerAdvice,
} from "@/ai/Flow/generate-career-advice";

export async function getCareerAdvice(
  input: CareerAdviceInput
): Promise<string> {
  try {
    const result = await generateCareerAdvice({
      name: input.name,
      classLevel: input.classLevel,
      interests: input.interests,
      prompt: input.prompt,
    });
    return result.advice;
  } catch (error) {
    console.error("Error generating career advice:", error);
    return "I'm sorry, I encountered an error while trying to process your request. Please try again later.";
  }
}
