export const safeParse = (text: string) => {
  const cleaned = text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim()

  const jsonString = extractJSON(cleaned)

  if (!jsonString) {
    console.error('NO JSON FOUND:', text)
    throw new Error('No JSON found')
  }

  let fixed = jsonString

  fixed = fixMissingCommas(fixed)
  fixed = fixed.replace(/,\s*}/g, '}')
  fixed = fixed.replace(/,\s*]/g, ']')

  try {
    return JSON.parse(fixed)
  } catch (e) {
    console.error('FINAL PARSE FAIL:', fixed)
    throw e
  }
}

const extractJSON = (text: string): string | null => {
  const start = text.indexOf('{')
  if (start === -1) return null

  let depth = 0

  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++
    if (text[i] === '}') depth--

    if (depth === 0) {
      return text.slice(start, i + 1)
    }
  }

  return null
}

const fixMissingCommas = (text: string) => {
  return text.replace(
    /("\s*)\n\s*(")/g,
    '$1,\n$2',
  )
}

export const cleanCharacterReply = (text: string, name: string) => {
  let cleaned = text.trimStart()

  const prefixRegex = /^([^:\r\n]+:\s*)+/m
  cleaned = cleaned.replace(prefixRegex, '')

  if (name) {
    const nameRegex = new RegExp(`^(${name}:\\s*)+`, 'i')
    cleaned = cleaned.replace(nameRegex, '')
  }

  return cleaned.trim()
}
