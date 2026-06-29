import { generateText } from "ai";

import { assertApiKey, chatModel } from "./client";
import { VISION_SYSTEM } from "./prompts";

export async function extractAdTextFromImage(
  bytes: Uint8Array,
  mediaType: string
): Promise<string> {
  assertApiKey();

  const { text } = await generateText({
    model: chatModel(),
    system: VISION_SYSTEM,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Transcribe all text from this ad image." },
          { type: "image", image: bytes, mediaType },
        ],
      },
    ],
    temperature: 0,
  });

  return text.trim();
}
