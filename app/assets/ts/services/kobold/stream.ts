export const streamKobold = async (
  prompt: string,
  onToken: (token: string) => void,
  onEnd?: () => void,
  options?: {
    temperature?: number
    maxLength?: number
    topP?: number
    repPen?: number
    stream?: boolean
  },
) => {
  const { mode, koboldUrl } = useRuntimeConfigState()

  const url = mode.value === 'proxy' ? '/api/kobold/stream' : `${koboldUrl.value}/api/extra/generate/stream`

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      max_length: options?.maxLength ?? 300,
      temperature: options?.temperature ?? 0.7,
      topP: options?.topP ?? 0.9,
      repPen: options?.repPen ?? 1.2,
      stream: options?.stream ?? true,
    }),
  })

  if (!res.body) {
    throw new Error('No stream body')
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()

  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    let boundary

    while ((boundary = buffer.indexOf('\n\n')) !== -1) {
      const chunk = buffer.slice(0, boundary).trim()
      buffer = buffer.slice(boundary + 2)

      if (!chunk) continue

      const lines = chunk.split('\n')

      let dataLine = ''

      for (const line of lines) {
        if (line.startsWith('data:')) {
          dataLine = line.replace('data:', '').trim()
        }
      }

      if (!dataLine) continue

      try {
        const json = JSON.parse(dataLine)

        if (json.token) {
          onToken(json.token)
        }

        if (json.finish_reason && json.finish_reason !== 'null') {
          onEnd?.()
          return
        }
      } catch (e) {
        console.warn(e)
        console.warn('Bad SSE data:', dataLine)
      }
    }
  }

  onEnd?.()
}
