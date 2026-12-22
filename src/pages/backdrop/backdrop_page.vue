<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Backdrop</h1>
      <p>Choose how the backdrop can be closed, then open it to try those options.</p>
    </div>

    <div class="flex-column gap-2">
      <label>
        <input v-model="closable.esc" type="checkbox" />
        Close with Escape
      </label>
      <label>
        <input v-model="closable.click" type="checkbox" />
        Close by clicking the backdrop
      </label>
      <label>
        <input v-model="closable.button" type="checkbox" />
        Show close button
      </label>
    </div>

    <div>
      <UiButton @click="isOpen = true">Open backdrop</UiButton>
    </div>

    <UiBackdrop v-model="isOpen" :closable="closable">
      <div class="backdrop-page__content">
        <p>Backdrop is open.</p>
        <UiButton @click="isOpen = false">Close</UiButton>
      </div>
    </UiBackdrop>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';

const isOpen = ref(false);
const closable = reactive({
  esc: true,
  click: true,
  button: true,
});
</script>

<style scoped>
.backdrop-page__content {
  padding: 1rem;
  border-radius: 0.375rem;
  background-color: var(--color-background);
  color: var(--color-text-primary);
  text-align: center;
}
</style>
