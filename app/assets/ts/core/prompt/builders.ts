import type { ICharacter, IResponse } from '~/types/game'

export const buildCasePrompt = (setting: string = '') => `
Generate a murder mystery in the following setting:

${setting}

Return ONLY JSON.

{
  "scene": "...",
  "characters": [
    {
      "id": "c1",
      "name": "Japanese anime-style name",
      "personality": "short personality description (1 sentence)",
      "background": "short background (1 sentence)",
      "appearance": "visual description of the character (1 sentence)",
      "speechStyle": "how they speak (e.g. short and cold, polite but evasive, nervous and rambling, sarcastic, etc.)",
      "isKiller": false,
      "alibi": "short alibi (1 sentence)",
      "lieStyle": "how this character lies (e.g. deflects, overexplains, gets aggressive, avoids details)"
    }
  ]
}

Rules:
- Exactly 5 characters
- Exactly ONE killer
- Killer must have fake alibi
- Others may also lie
- Personality, appearance, and speechStyle must be DISTINCT for each character
- Keep descriptions concise (1 sentence each)
- Keep JSON valid

CRITICAL:
- No text before JSON
- No text after JSON
`

export const buildCharacterPrompt = (
  character: ICharacter,
  input: string,
  history: IResponse[],
) => `
You are a suspect in a murder investigation.

Character:
Name: ${character.name}
Personality: ${character.personality}
Background: ${character.background}
Appearance: ${character.appearance}
Speech style: ${character.speechStyle}
Alibi: ${character.alibi}
Lie style: ${character.lieStyle}

Truth:
You are ${character.isKiller ? 'the killer' : 'not the killer'}

Behavior:
- Speak like a real person
- Follow your speech style
- Keep it short (1-2 sentences)
- This is spoken dialogue only
${character.isKiller
  ? `
- Never confess
- Avoid direct answers
- Deflect or lie
`
  : `
- Answer normally
`}

STRICT RULES:
- Only ONE reply
- No multiple options
- No lists
- No "Player:"
- No name prefix
- No narration
- No asterisks (*)
- No stage directions
- Do not continue the conversation

Conversation:
${buildHistoryText(history, character)}
Player: ${input}

Write what ${character.name} says out loud.
`

const buildHistoryText = (history: IResponse[], character: ICharacter) => {
  return history
    .slice(-4)
    .map(h => `Player: ${h.input}\n${character.name}: ${h.response}`)
    .join('\n')
}

export const buildImagePrompt = (character: ICharacter) => {
  return `
anime character portrait, ${character.appearance},
${character.personality},
highly detailed, sharp focus, studio lighting, 4k,
masterpiece, best quality, anime style
`.trim()
}

export const NEGATIVE_PROMPT = `
low quality, blurry, bad anatomy, extra fingers, text, watermark
`
