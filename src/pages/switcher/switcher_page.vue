<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Single value selector</h1>
      <p>Choose one value from the list.</p>
    </div>

    <div class="flex-column gap-2">
      <h2>Content width</h2>
      <UiSingleValueSelector v-model="selectedItem" :items="simpleItems" />
    </div>

    <div class="flex-column gap-2">
      <h2>Full width</h2>
      <UiSingleValueSelector v-model="selectedItem" :items="blockItems" block />
    </div>

    <div class="flex-column gap-2">
      <h2>Large options list</h2>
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
  { label: 'Third', value: 'third' },
  { label: 'Fourth', value: 'fourth' },
  { label: 'Fifth', value: 'fifth' },
  { label: 'Unavailable', value: 'unavailable', disabled: true },
  { label: 'Sixth', value: 'sixth' },
  { label: 'Seventh', value: 'seventh' },
  { label: 'Eighth', value: 'eighth' },
  { label: 'Ninth', value: 'ninth' },
  { label: 'Tenth', value: 'tenth' },
  { label: 'Eleventh', value: 'eleventh' },
  { label: 'Twelfth', value: 'twelfth' },
  { label: 'Thirteenth', value: 'thirteenth' },
  { label: 'Fourteenth', value: 'fourteenth' },
  { label: 'Fifteenth', value: 'fifteenth' },
];

const blockItems = [...items.slice(0, 3)]

const simpleItems = [...items.slice(0, 3)]

const selectedItem = ref(items[0]);
</script>
