const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash'
const FALLBACK_MODEL =
  import.meta.env.VITE_GEMINI_FALLBACK_MODEL || 'gemini-2.5-flash-lite'
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504])

const wait = (milliseconds) =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds))

async function requestModel(model, systemPrompt, userInput) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userInput }] }],
      generationConfig: { temperature: 0.7, topP: 0.9, maxOutputTokens: 2048 },
    }),
  })
  const data = await response.json()
  if (!response.ok) {
    const error = new Error(
      data?.error?.message ||
        'Gemini is unavailable right now. Please try again.',
    )
    error.status = response.status
    throw error
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text).filter(Boolean).join('\n')
  if (!text) throw new Error('Gemini returned an empty response. Try rephrasing your request.')
  return text
}

export async function generateGeminiResponse(systemPrompt, userInput) {
  if (!API_KEY) {
    throw new Error(
      'Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env file and restart the development server.',
    )
  }

  const models = [...new Set([MODEL, FALLBACK_MODEL])]
  let lastError

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        return await requestModel(model, systemPrompt, userInput)
      } catch (error) {
        lastError = error
        if (!RETRYABLE_STATUS_CODES.has(error.status)) throw error
        if (attempt === 0) await wait(900)
      }
    }
  }

  throw new Error(
    lastError?.status === 429
      ? 'Gemini’s usage limit is temporarily reached. Please wait a moment and try again.'
      : 'Gemini is experiencing unusually high demand. We retried with a backup model, but it is still busy. Please try again shortly.',
  )
}
