<script setup lang="ts">
import { characters } from '~/assets/json/mock/init.json'

const gameStore = useGameStore()
</script>

<template>
  <div :class="$style.GameCharacterPanel">
    <GameCharacterCard
      v-for="character in characters"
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
