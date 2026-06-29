import { NextRequest, NextResponse } from "next/server";
import { generateEmails, GenerateEmailParams } from "@/lib/openrouter";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateEmailParams = await req.json();

    const required: (keyof GenerateEmailParams)[] = [
      "yourName",
      "yourRole",
      "recipientName",
      "recipientCompany",
      "recipientRole",
      "purpose",
      "tone",
      "length",
    ];

    for (const field of required) {
      if (!body[field]?.toString().trim()) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const result = await generateEmails(body);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    console.error("[/api/generate]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
