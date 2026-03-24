<script setup lang="ts">
const gameStore = useGameStore()

const userInput = ref('')

const sendMessage = async () => {
  await gameStore.talk(userInput.value)
  userInput.value = ''
}
</script>

<template>
  <div :class="$style.GameChatInput">
    <UiInput
      v-model="userInput"
      :class="$style.input"
      @keyup.enter="sendMessage"
    />

    <UiButton
      :class="$style.button"
      @click="sendMessage"
    >
      Send
    </UiButton>
  </div>
</template>

<style lang="scss" module>
  .GameChatInput {
    display: flex;
  }

  .input {
    flex-grow: 1;
  }

  .button {
    margin-left: 1.2rem;
    flex-grow: 0;
  }
</style>
