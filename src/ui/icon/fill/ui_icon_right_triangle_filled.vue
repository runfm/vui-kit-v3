<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M7 3.5v17l13-8.5-13-8.5z" />
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconRightTriangleFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 16,
  },
});
</script>
