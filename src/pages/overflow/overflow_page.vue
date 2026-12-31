<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Overflow</h1>
      <p>Items that do not fit are available from the +N button.</p>
    </div>

    <div class="overflow-page__example">
      <UiOverflow :items="items">
        <template #item="{ label }">
          {{ label }}
        </template>
      </UiOverflow>
    </div>

    <div class="overflow-page__example">
      <UiOverflow :items="itemsObjects" label-from="name">
        <template #item="{ label }">
          {{ label }}
        </template>
      </UiOverflow>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 100 }, (_, index) => `item${index + 1}`));
const itemsObjects = ref([
  { id: 1, name: 'First object' },
  { id: 2, name: 'Second object' },
  { id: 3, name: 'Third object' },
  { id: 4, name: 'Fourth object' },
  { id: 5, name: 'Fifth object' },
]);
</script>

<style scoped>
.overflow-page__example {
  max-width: 32rem;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--ui-border-radius-default);
}
</style>
