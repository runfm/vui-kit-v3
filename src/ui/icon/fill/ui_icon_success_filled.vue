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
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5.2 7.7-5.8 6a1 1 0 0 1-1.43 0l-3.17-3.2a1 1 0 1 1 1.42-1.4l2.45 2.47 5.1-5.27a1 1 0 1 1 1.43 1.4z"
    />
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconSuccessFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
});
</script>
