import type { GeminiResponse } from '../types';

const DEFAULT_API_URL = '/api/gemini/chat';

export async function sendToGemini(
  prompt: string,
  options?: { conversationId?: string; systemPrompt?: string }
): Promise<GeminiResponse> {
  const payload: Record<string, unknown> = { prompt };
  if (options?.conversationId) payload.conversationId = options.conversationId;
  if (options?.systemPrompt) payload.systemPrompt = options.systemPrompt;

  let res: Response;
  try {
    res = await fetch(DEFAULT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
    });
  } catch (err: any) {
    // Network errors or CORS
    throw new Error(`Network error when calling proxy: ${err?.message ?? err}`);
  }

  if (!res.ok) {
    // try to parse error body if present
    let content: any = null;
    try {
      content = await res.json();
    } catch {
      content = await res.text().catch(() => null);
    }
    const reason = content?.error || content?.message || (typeof content === 'string' ? content : undefined);
    const code = res.status;
    throw new Error(`Failed to fetch response from Gemini (status ${code})${reason ? `: ${reason}` : ''}`);
  }

  const json = await res.json();

  // Expecting { id, text } from the proxy API
  return json as GeminiResponse;
}
