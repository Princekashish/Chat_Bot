"use server";
import { ai } from "@/ai/genkit";
import { z } from "genkit";

const CareerAdviceInputSchema = z.object({
  name: z.string().describe("The name of the student."),
  classLevel: z
    .string()
    .describe("The current class level of the student (e.g., Class 10)."),
  interests: z.string().describe("The interests of the student."),
  prompt: z
    .string()
    .describe("The career-related question or prompt from the student."),
});
export type CareerAdviceInput = z.infer<typeof CareerAdviceInputSchema>;

const CareerAdviceOutputSchema = z.object({
  advice: z
    .string()
    .describe(
      "Personalized career advice for the student, formatted in a point-wise list."
    ),
});
export type CareerAdviceOutput = z.infer<typeof CareerAdviceOutputSchema>;

export async function generateCareerAdvice(
  input: CareerAdviceInput
): Promise<CareerAdviceOutput> {
  return generateCareerAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: "careerAdvicePrompt",
  input: { schema: CareerAdviceInputSchema },
  output: { schema: CareerAdviceOutputSchema },
  prompt: `You are a career counselor specializing in advising Class 10 students.

  The student's name is {{name}}, they are in {{classLevel}}, and their interests include {{interests}}.

    Based on this information and the student's question, provide personalized and relevant career advice. Your response should be a point-wise list.

  Question: {{{prompt}}}
  `,
});

const generateCareerAdviceFlow = ai.defineFlow(
  {
    name: "generateCareerAdviceFlow",
    inputSchema: CareerAdviceInputSchema,
    outputSchema: CareerAdviceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
