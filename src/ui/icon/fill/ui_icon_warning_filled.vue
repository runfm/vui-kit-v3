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
      d="M12 3.2 1.8 20.5a1 1 0 0 0 .86 1.5h18.68a1 1 0 0 0 .86-1.5L12 3.2zm0 5.3c.55 0 1 .45 1 1v5a1 1 0 1 1-2 0v-5c0-.55.45-1 1-1zm0 10.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"
    />
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconWarningFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
});
</script>
