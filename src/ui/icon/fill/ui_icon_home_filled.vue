<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <g :class="{ 'is-rotating': rotation }">
      <path d="M12 3 2 11h2v10h6v-6h4v6h6V11h2L12 3z" />
    </g>
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconHomeFilled' });

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
  rotation: {
    type: Boolean,
    default: false,
  },
});
</script>
