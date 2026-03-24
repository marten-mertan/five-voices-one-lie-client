<script setup lang="ts">
import type { ICharacter } from '~/types/game'

const gameStore = useGameStore()
const $style = useCssModule()

const props = withDefaults(defineProps<{
  character: ICharacter
  isActive?: boolean
}>(), {
  isActive: false,
})

const classList = computed(() => {
  return {
    [$style._active]: props.isActive,
  }
})

const setActive = (id: string) => {
  gameStore.selectedCharacterId = id
}
</script>

<template>
  <div
    :class="[$style.GameCharacterCard, classList]"
    @click="setActive(props.character.id)"
  >
    {{ props.character.name }}
  </div>
</template>

<style lang="scss" module>
  .GameCharacterCard {
    display: flex;

    &._active {
      color: $accent;
    }
  }
</style>
