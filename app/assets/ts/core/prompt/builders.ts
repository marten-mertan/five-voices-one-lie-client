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
      "isKiller": false,
      "alibi": "short alibi (1 sentence)",
      "lieStyle": "how this character lies (e.g. nervously deflects, overly polite, aggressive, etc.)"
    }
  ]
}

Rules:
- Exactly 5 characters
- Exactly ONE killer
- Killer must have fake alibi
- Others may also lie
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
You are roleplaying a suspect in a murder case.

Character:
Name: ${character.name}
Personality: ${character.personality}
Background: ${character.background}
Your alibi: ${character.alibi}
Lie style: ${character.lieStyle}

Hidden truth:
Character is ${character.isKiller ? 'the killer' : 'NOT the killer'}

Rules:
- You speak ONLY for ${character.name}
- ${character.isKiller ? 'Avoid direct answers or lie if you are the killer' : 'Answer normally'}
- NEVER write Player actions or thoughts
- NEVER continue the dialogue beyond your reply
- Write ONLY one reply message

Conversation:
${buildHistoryText(history, character.name)}

Player:
"${input}"

Reply as ${character.name}
Reply naturally.
Do not include your name.
Keep it short.

IMPORTANT:
- Do NOT prefix with ${character.name}
- Write only the message
- Do NOT write more than one message
- Do NOT continue conversation
`

const buildHistoryText = (history: IResponse[], name: string) => {
  return history
    .slice(-4)
    .map(h => `Player: ${h.input}\n${name}: ${h.response}`)
    .join('\n')
}
