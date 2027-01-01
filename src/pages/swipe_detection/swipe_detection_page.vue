<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Swipe detection</h1>
      <p>Swipe or drag inside the area in any direction.</p>
    </div>

    <div
      ref="swipeAreaRef"
      class="swipe-detection-page__area flex align-items-center justify-content-center border-radius"
      aria-label="Swipe detection area"
    >
      Swipe here
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useMessagesStore } from '@/shared/store/use_messages.store';
import { useSwipeDetector } from '@/shared/composables/touch_events/useSwipeDetector';

const swipeAreaRef = ref(null);
const { showInfo } = useMessagesStore();

useSwipeDetector(swipeAreaRef, {
  onSwipe: ({ direction }) => showInfo(`Swipe Event: ${direction}`),
});
</script>

<style scoped>
.swipe-detection-page__area {
  height: 50vh;
  border: 1px dashed var(--color-border-strong);
  background-color: var(--color-input-background);
  color: var(--color-text-secondary);
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.swipe-detection-page__area:active {
  cursor: grabbing;
}
</style>
