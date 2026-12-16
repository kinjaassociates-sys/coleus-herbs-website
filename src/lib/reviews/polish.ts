// AI review polishing — server-side, via Anthropic's API.
//
// STRICT RULES (genuine-feedback-only policy):
//  - The published text is the customer's own words, corrected for grammar,
//    spelling, punctuation and basic formatting ONLY. No new claims, no
//    marketing language, no changed meaning, no invented praise.
//  - The summary is 1–2 sentences distilled from what the customer actually
//    said — never content the customer did not express.
//  - If no API key is configured, or the call fails / returns nothing usable,
//    the raw text is published as-is and `aiPolished` stays false.
//
// The AI is a formatting aid; it is not allowed to be the author of a review.

export interface PolishResult {
  text: string
  summary?: string
  polished: boolean
}

async function callAnthropic(prompt: string): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) throw new Error('ANTHROPIC_API_KEY not set')

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Anthropic API ${res.status}: ${body.slice(0, 300)}`)
  }
  const data = (await res.json()) as {
    content?: { type: string; text?: string }[]
  }
  const text = data.content
    ?.filter((c) => c.type === 'text' && c.text)
    .map((c) => c.text ?? '')
    .join('')
  if (!text) throw new Error('Anthropic returned no text')
  return text
}

function sanitize(raw: string): string {
  // Collapse whitespace/newlines, trim, cap length, strip control chars.
  return raw
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1000)
}

export async function polishReview(
  rawText: string,
  rating: number,
): Promise<PolishResult> {
  const clean = sanitize(rawText)
  if (!clean) return { text: rawText.trim(), polished: false }

  const prompt = `You are a text-cleaning assistant for an e-commerce review.
Below is a real customer's product review. Your job:
1) "cleaned": fix ONLY grammar, spelling, punctuation, capitalization and awkward repetition. Preserve every claim, nuance, tone and detail the customer wrote. Do NOT add praise, product claims, marketing language, or anything the customer did not say. If the customer was negative or mixed, keep it exactly that. Keep it the same length, roughly.
2) "summary": 1-2 sentences that faithfully summarize the customer's actual points. Nothing invented.

Customer rating (for context only, do not mention): ${rating} out of 5
Customer review:
"""
${clean}
"""

Respond with JSON only, exactly this shape:
{"cleaned":"...","summary":"..."}`

  try {
    const out = await callAnthropic(prompt)
    const match = out.match(/\{[\s\S]*\}/)
    if (!match) return { text: clean, polished: true }
    const parsed = JSON.parse(match[0]) as {
      cleaned?: string
      summary?: string
    }
    const cleaned = sanitize(parsed.cleaned ?? '')
    const summary = sanitize(parsed.summary ?? '')
    if (!cleaned) return { text: clean, polished: false }
    return {
      text: cleaned,
      summary: summary || undefined,
      polished: true,
    }
  } catch {
    // No key / call failed → publish the customer's own (light-cleaned) text.
    // This guarantees genuine content, never a fabricated AI review.
    return { text: clean, polished: false }
  }
}
