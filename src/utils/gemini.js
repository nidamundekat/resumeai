/**
 * OpenRouter AI integration for AI-powered resume content generation.
 * Uses DeepSeek Chat model through OpenRouter API.
 */

const OPENROUTER_API_URL =
  'https://openrouter.ai/api/v1/chat/completions'

/**
 * Generate a professional summary using AI
 * @param {object} params - { jobRole, skills, experienceLevel }
 * @returns {Promise<{ summary: string, objective: string }>}
 */
export async function generateWithGemini({
  jobRole,
  skills,
  experienceLevel,
}) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY

  // If API key missing
  if (!apiKey) {
    console.warn('OpenRouter API key missing. Using fallback content.')

    return {
      summary:
        'Passionate and detail-oriented professional with strong technical and problem-solving skills. Experienced in building responsive and user-focused applications while collaborating effectively in team environments. Dedicated to continuous learning and delivering high-quality results.',

      objective:
        'Seeking an opportunity to contribute technical expertise, creativity, and dedication within a growth-oriented organization while continuously enhancing professional and technical skills.',
    }
  }

  const prompt = `
You are an expert resume writer.

Generate:
1. Professional Summary
2. Career Objective

Profile Details:
- Job Role: ${jobRole}
- Skills: ${skills}
- Experience Level: ${experienceLevel}

Requirements:
- Professional tone
- Strong resume language
- Concise and impactful

Return ONLY valid JSON:

{
  "summary": "Professional summary here...",
  "objective": "Career objective here..."
}
`

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-chat',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    // If API request fails
    if (!response.ok) {
      const err = await response.json().catch(() => ({}))

      console.error('OpenRouter API Error:', err)

      return {
        summary:
          'Creative and motivated professional with strong analytical, communication, and technical skills. Experienced in building responsive and user-friendly solutions while effectively collaborating within team environments.',

        objective:
          'Aspiring to secure a challenging role where I can apply technical knowledge, creativity, and problem-solving abilities to contribute to organizational success.',
      }
    }

    const data = await response.json()

    const rawText =
      data?.choices?.[0]?.message?.content || ''

    if (!rawText) {
      throw new Error('No content returned from AI.')
    }

    // Clean markdown if present
    const cleaned = rawText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim()

    try {
      return JSON.parse(cleaned)
    } catch {
      return {
        summary: cleaned,
        objective:
          'Seeking opportunities to contribute skills and continuously grow professionally.',
      }
    }
  } catch (error) {
    console.error('AI Generation Error:', error)

    return {
      summary:
        'Detail-oriented and adaptable professional with strong technical and interpersonal skills. Passionate about developing innovative solutions and contributing effectively within collaborative environments.',

      objective:
        'Looking for opportunities to apply my skills and knowledge in a dynamic organization while continuously improving professionally.',
    }
  }
}
