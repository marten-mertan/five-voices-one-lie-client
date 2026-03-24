<script setup lang="ts">
const { koboldUrl, mode, storySetting } = useRuntimeConfigState()
</script>

<template>
  <div :class="$style.GameOptions">
    <div :class="$style.row">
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
    </div>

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
    display: flex;
    gap: 1.2rem;
  }
</style>
