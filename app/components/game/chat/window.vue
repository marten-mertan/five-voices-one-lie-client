<script setup lang="ts">
import type { ICharacter, IResponse } from '~/types/game'

const gameStore = useGameStore()

const props = defineProps<{
  character: ICharacter | undefined
  history: IResponse[]
}>()
</script>

<template>
  <div :class="$style.GameChatWindow">
    <template
      v-for="(message, idx) in props.history"
      :key="idx"
    >
      <GameChatMessage
        :message="message.input"
        is-user
      />
      <GameChatMessage
        :message="message.response"
      />
    </template>
    <GameChatMessage
      v-if="gameStore.lastMessage"
      :message="gameStore.lastMessage"
    />
  </div>
</template>

<style lang="scss" module>
  .GameChatWindow {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
    overflow-y: auto;
  }
</style>
