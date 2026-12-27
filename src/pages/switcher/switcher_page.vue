<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Single value selector</h1>
      <p>Choose one value from the list.</p>
    </div>

    <div class="flex-column gap-2">
      <h2>Content width</h2>
      <UiSingleValueSelector v-model="selectedItem" :items="items" />
    </div>

    <div class="flex-column gap-2">
      <h2>Full width</h2>
      <UiSingleValueSelector v-model="selectedItem" :items="items" block />
    </div>

    <p>Selected: {{ selectedItem?.label ?? 'None' }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const items = [
  { label: 'First', value: 'first' },
  { label: 'Second', value: 'second' },
  { label: 'Unavailable', value: 'unavailable', disabled: true },
];
const selectedItem = ref(items[0]);
</script>
