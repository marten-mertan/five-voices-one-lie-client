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
    <img
      v-if="props.character.image"
      :src="props.character.image"
      :class="$style.image"
      alt="Character Image"
    >

    <div :class="$style.name">
      {{ props.character.name }}
    </div>
  </div>
</template>

<style lang="scss" module>
  .GameCharacterCard {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: color $default-transition;

    &._active {
      color: $accent;

      .image {
        border-color: $accent;
      }
    }
  }

  .image {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: .8rem;
    border: .2rem solid transparent;
    transition: border $default-transition;
  }

  .name {
    font-weight: bold;
    text-align: center;
    margin-top: .8rem;
  }
</style>
