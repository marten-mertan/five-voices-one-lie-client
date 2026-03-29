<script setup lang="ts">
const props = withDefaults(defineProps<{
  message: string
  isUser?: boolean
}>(), {
  isUser: false,
})

const $style = useCssModule()

const classList = computed(() => {
  return {
    [$style._user]: props.isUser,
  }
})
</script>

<template>
  <div :class="[$style.GameChatMessage, classList]">
    {{ props.message }}
  </div>
</template>

<style lang="scss" module>
  .GameChatMessage {
    background: $bg-tertiary;
    border: .1rem solid $border;
    border-radius: 1.4rem;
    padding: 1.4rem 1.8rem;
    max-width: 62rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
    transition: all 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);

    &._user {
      align-self: flex-end;
    }
  }
</style>
