<script setup lang="ts">
const gameStore = useGameStore()
</script>

<template>
  <div :class="$style.GameSidebar">
    <GameOptions />

    <UiButton
      :disabled="gameStore.isLoading"
      @click="gameStore.initGame()"
    >
      Start New Game
    </UiButton>

    <section v-if="gameStore.isLoading">
      <p>Loading...</p>
    </section>

    <GameCharacterPanel />

    <UiButton
      v-if="gameStore.selectedCharacterId"
      @click="gameStore.accuse(gameStore.selectedCharacterId)"
    >
      Accuse
    </UiButton>
  </div>
</template>

<style lang="scss" module>
  .GameSidebar {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }
</style>
