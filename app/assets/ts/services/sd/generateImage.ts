import { NEGATIVE_PROMPT, buildImagePrompt } from '~/assets/ts/core/prompt/builders'
import { imageQueue } from '~/assets/ts/services/sd/queue'
import type { ICharacter } from '~/types/game'

export const generateImage = async (prompt: string): Promise<string> => {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Invalid prompt: must be a non-empty string')
  }

  let res: Response

  try {
    res = await fetch('/api/sd/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        negative_prompt: NEGATIVE_PROMPT,
        steps: 20,
        width: 200,
        height: 200,
        sampler_name: 'Euler a',
        seed: Math.floor(Math.random() * 1000000),
      }),
    })
  } catch (err) {
    throw new Error(`Network error: ${(err as Error).message}`)
  }

  const data = await res.json()

  return `data:image/png;base64,${data.images[0]}`
}

export const generateImages = async (characters: ICharacter[]) => {
  for (const char of characters) {
    imageQueue.add(async () => {
      const prompt = buildImagePrompt(char)

      const img = await generateImage(prompt)

      char.image = img
    })
  }
}
