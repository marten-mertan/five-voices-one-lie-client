import { defineStore } from 'pinia'
import type { IGameState, ICharacter } from '~/types/game'
import { streamKobold } from '~/assets/ts/services/kobold/stream'
import { cleanCharacterReply, safeParse } from '~/assets/ts/core/ai/helpers'
import { buildCasePrompt, buildCharacterPrompt } from '~/assets/ts/core/prompt/builders'
import { GEN_PRESETS } from '~/assets/ts/services/kobold/presets'

export const useGameStore = defineStore('game', {
  state: (): IGameState => ({
    scene: '',
    characters: [],

    caseTruth: {
      killerId: '',
    },

    selectedCharacterId: null,

    history: {},
    lastMessage: '',

    isLoading: false,
  }),

  actions: {
    async initGame() {
      this.isLoading = true

      let buffer = ''

      const { storySetting } = useRuntimeConfigState()

      await streamKobold(
        buildCasePrompt(storySetting.value),
        (t) => {
          buffer += t
        },
        undefined,
        GEN_PRESETS.JSON,
      )

      const data = safeParse(buffer)

      const killerId = data.characters.find((c: ICharacter) => c.isKiller)?.id

      console.log('Killer ID:', killerId)

      this.caseTruth = {
        killerId: killerId,
      }

      this.characters = data.characters.map((c: ICharacter) => ({
        id: c.id,
        name: c.name,
        personality: c.personality,
        background: c.background,
        alibi: c.alibi,
        lieStyle: c.lieStyle,
        isKiller: c.isKiller,
      }))

      this.scene = data.scene

      this.isLoading = false
    },

    async talk(input: string) {
      if (!this.selectedCharacterId) return

      const id = this.selectedCharacterId

      const character = this.characters.find(
        c => c.id === id,
      )

      if (!character) return

      const charHistory = this.history[id] || []

      const prompt = buildCharacterPrompt(
        character,
        input,
        charHistory,
      )

      this.lastMessage = ''

      await streamKobold(
        prompt,
        (t) => {
          this.lastMessage += t
        },
        undefined,
        GEN_PRESETS.DIALOG,
      )

      this.lastMessage = cleanCharacterReply(this.lastMessage, character.name)

      if (!this.history[id]) {
        this.history[id] = []
      }

      this.history[id].push({
        input,
        response: this.lastMessage,
      })
    },

    accuse(characterId: string) {
      if (characterId === this.caseTruth.killerId) {
        this.lastMessage = 'Вы раскрыли дело. Убийца пойман.'
      } else {
        this.lastMessage = 'Вы ошиблись. Убийца избежал наказания.'
      }
    },
  },
})
