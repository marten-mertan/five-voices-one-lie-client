<template>
  <div :class="$style.GameLayout">
    <aside :class="$style.sidebar">
      <slot name="sidebar" />
    </aside>

    <main :class="$style.main">
      <slot />
    </main>
  </div>
</template>

<style lang="scss" module>
  .GameLayout {
    display: flex;
    flex-grow: 1;
    background-color: $bg-primary;
  }

  .sidebar {
    flex-shrink: 0;
    width: 30rem;
    padding: 1.2rem;
    background-color: $bg-secondary;
    border-right: .1rem solid $border;
  }

  .main {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    padding: 1.2rem;
    background: radial-gradient(circle at center, rgba(20, 20, 20, 0.4), transparent)
  }
</style>
