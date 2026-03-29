<script setup lang="ts">
// TODO: Remove MOCK DATA after tests
import { characters } from '~/assets/json/mock/init.json'

const gameStore = useGameStore()

const chars = computed(() => {
  return gameStore.characters.length ? gameStore.characters : characters
})
</script>

<template>
  <div :class="$style.GameCharacterPanel">
    <GameCharacterCard
      v-for="character in chars"
      :key="character.id"
      :character="character"
      :is-active="character.id === gameStore.selectedCharacterId"
    />
  </div>
</template>

<style lang="scss" module>
  .GameCharacterPanel {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.2rem;
  }
</style>
