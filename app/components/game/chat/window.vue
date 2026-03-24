<script setup lang="ts">
import type { ICharacter, IResponse } from '~/types/game'

const props = defineProps<{
  character: ICharacter | undefined
  history: IResponse[]
}>()
</script>

<template>
  <div :class="$style.GameChatWindow">
    <div
      v-for="(message, idx) in props.history"
      :key="idx"
    >
      <b>Вы:</b> {{ message.input }}<br />
      <b>{{ props.character?.name }}:</b>
      {{ message.response }}
    </div>
  </div>
</template>

<style lang="scss" module>
  .GameChatWindow {
    //
  }
</style>
