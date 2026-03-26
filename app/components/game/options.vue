<script setup lang="ts">
const { apiUrl, mode, storySetting, apiImgUrl } = useRuntimeConfigState()
</script>

<template>
  <div :class="$style.GameOptions">
    <div :class="$style.row">
      <UiInput
        key="apiUrl"
        v-model="apiUrl"
        placeholder="API URL"
      />

      <UiSelect
        key="mode"
        v-model="mode"
        :options="['direct', 'proxy']"
        placeholder="Mode"
      />
    </div>

    <UiInput
      key="apiImgUrl"
      v-model="apiImgUrl"
      placeholder="API Image URL"
    />

    <UiInput
      key="storySetting"
      v-model="storySetting"
      placeholder="Story Setting"
    />
  </div>
</template>

<style lang="scss" module>
  .GameOptions {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  .row {
    display: grid;
    grid-template-columns: 1fr 10rem;
    gap: 1.2rem;
  }
</style>
