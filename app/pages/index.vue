<script setup lang="ts">
const gameStore = useGameStore()

const selectedCharacter = computed(() => {
  return gameStore.characters.find(c => c.id === gameStore.selectedCharacterId)
})

const selectedCharacterHistory = computed(() => {
  if (!gameStore.selectedCharacterId) return []
  return gameStore.history[gameStore.selectedCharacterId] || []
})
</script>

<template>
  <div :class="$style.IndexPage">
    <GameLayout>
      <template #sidebar>
        <GameSidebar />
      </template>

      <div :class="$style.scene">
        {{ gameStore.scene }}
      </div>

      <GameChatWindow
        :character="selectedCharacter"
        :history="selectedCharacterHistory"
      />

      <GameChatInput
        :class="$style.chatInput"
      />
    </GameLayout>
  </div>
</template>

<style lang="scss" module>
  .IndexPage {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .chatInput {
    margin-top: auto;
  }
</style>
