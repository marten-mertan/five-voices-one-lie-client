<script setup lang="ts">
const gameStore = useGameStore()
const { koboldUrl, mode, storySetting } = useRuntimeConfigState()
</script>

<template>
  <div :class="$style.GameSidebar">
    <UiInput
      key="koboldUrl"
      v-model="koboldUrl"
      placeholder="Kobold API URL"
    />
    <select v-model="mode">
      <option value="direct">
        Direct
      </option>
      <option value="proxy">
        Proxy
      </option>
    </select>

    <UiInput
      key="storySetting"
      v-model="storySetting"
      placeholder="Story Setting"
    />

    <UiButton
      :disabled="gameStore.isLoading"
      @click="gameStore.initGame()"
    >
      Start New Game
    </UiButton>

    <section v-if="gameStore.isLoading">
      <p>Loading...</p>
    </section>

    <div :class="$style.main">
      <h3>Characters</h3>

      <div
        v-for="c in gameStore.characters"
        :key="c.id"
        :class="{ active: c.id === gameStore.selectedCharacterId }"
        @click="gameStore.selectedCharacterId = c.id"
      >
        {{ c.name }}
      </div>

      <UiButton
        v-if="gameStore.selectedCharacterId"
        @click="gameStore.accuse(gameStore.selectedCharacterId)"
      >
        Accuse
      </UiButton>
    </div>
  </div>
</template>

<style lang="scss" module>
  .GameSidebar {
    //
  }
</style>
