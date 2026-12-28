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
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM14 17h-4v-1.5h1v-4h-1V10h3v5.5h1V17z"
    />
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconInfoFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
});
</script>
