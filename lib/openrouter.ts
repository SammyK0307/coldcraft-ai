export interface GenerateEmailParams {
  yourName: string;
  yourRole: string;
  recipientName: string;
  recipientCompany: string;
  recipientRole: string;
  purpose: string;
  tone: string;
  length: string;
  additionalContext: string;
}

export interface GeneratedOutput {
  subjectLine: string;
  coldEmail: string;
  linkedinMessage: string;
  followUpEmail: string;
}

const lengthGuide: Record<string, string> = {
  short: "Keep it under 100 words per section. Be punchy and direct.",
  medium: "Aim for 150–200 words per section. Balance detail with brevity.",
  long: "Write 250–300 words per section. Be thorough and detailed.",
};

const toneGuide: Record<string, string> = {
  professional: "Use formal, polished language. Be respectful and direct.",
  friendly: "Use warm, approachable language. Be conversational and genuine.",
  confident: "Use assertive, bold language. Show conviction and certainty.",
  persuasive: "Use compelling language with social proof. Focus on value and outcomes.",
};

export async function generateEmails(
  params: GenerateEmailParams
): Promise<GeneratedOutput> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set");

  const prompt = `You are an expert cold email copywriter who writes emails that get high response rates. 

Generate 4 pieces of outreach content for the following context:

SENDER: ${params.yourName} (${params.yourRole})
RECIPIENT: ${params.recipientName} at ${params.recipientCompany} (${params.recipientRole})
PURPOSE: ${params.purpose}
TONE: ${toneGuide[params.tone] || params.tone}
LENGTH GUIDE: ${lengthGuide[params.length] || params.length}
ADDITIONAL CONTEXT: ${params.additionalContext || "None provided"}

Return ONLY a valid JSON object (no markdown, no backticks, no explanation) with exactly these keys:
{
  "subjectLine": "A compelling email subject line (max 60 chars)",
  "coldEmail": "The full cold email body including greeting and sign-off. Use \\n for line breaks.",
  "linkedinMessage": "A connection request or InMail message optimized for LinkedIn (max 300 chars for connection request, or longer for InMail). Use \\n for line breaks.",
  "followUpEmail": "A follow-up email to send 5-7 days after the initial cold email if no reply. Use \\n for line breaks."
}

Make all content highly personalized, specific to the recipient and company. Avoid generic phrases like "I hope this email finds you well." Be direct and lead with value.`;

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://coldcraft.ai",
        "X-Title": "ColdCraft AI",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 2000,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenRouter API error: ${response.status} – ${error}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) throw new Error("No content returned from API");

  try {
    const cleaned = content
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();
    return JSON.parse(cleaned) as GeneratedOutput;
  } catch {
    throw new Error("Failed to parse AI response as JSON");
  }
}
