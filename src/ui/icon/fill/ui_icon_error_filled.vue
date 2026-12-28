<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.54 12.13a1 1 0 1 1-1.41 1.41L12 13.41l-2.13 2.13a1 1 0 0 1-1.41-1.41L10.59 12 8.46 9.87a1 1 0 1 1 1.41-1.41L12 10.59l2.13-2.13a1 1 0 0 1 1.41 1.41L13.41 12l2.13 2.13z"
    />
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconErrorFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
});
</script>
