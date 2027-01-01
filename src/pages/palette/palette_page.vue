<template>
  <section class="palette-page flex-column gap-4">
    <div>
      <h1>Palette</h1>
      <p>Color palette CSS variables</p>
    </div>

    <section v-for="group in colorGroups" :key="group.name" class="flex-column gap-2">
      <h2>{{ group.name }}</h2>
      <div class="palette-page__grid">
        <div v-for="color in group.colors" :key="color" class="palette-page__swatch">
          <div
            class="palette-page__color"
            :style="{ backgroundColor: `var(${color})` }"
            :title="color"
            :aria-label="color"
          >
            <span class="palette-page__tooltip">{{ color }}</span>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup>
const colorGroups = [
  {
    name: 'Base',
    colors: ['--color-white', '--color-black'],
  },
  {
    name: 'Grey',
    colors: Array.from({ length: 9 }, (_, index) => `--color-grey-${(index + 1) * 10}`),
  },
  ...['red', 'blue', 'green', 'orange'].map((name) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    colors: [10, 20, 30, 40, 50, 60, 70, 80, 90].map((shade) => `--color-${name}-${shade}`),
  })),
];
</script>

<style scoped>
.palette-page__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, 2.5rem);
}

.palette-page__swatch {
  position: relative;
  aspect-ratio: 1;
}

.palette-page__color {
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-border);
}

.palette-page__tooltip {
  position: absolute;
  z-index: 1;
  bottom: calc(100% + 0.5rem);
  left: 50%;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--ui-border-radius-default);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  box-shadow: 0 0.25rem 0.75rem rgb(0 0 0 / 25%);
  font-size: 0.75rem;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 0.25rem);
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.palette-page__color:hover .palette-page__tooltip {
  opacity: 1;
  transform: translate(-50%, 0);
}
</style>
