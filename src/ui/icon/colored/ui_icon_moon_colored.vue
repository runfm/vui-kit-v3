<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <g :class="{ 'is-rotating': rotation }">
      <path
        d="M7.6 3.02a10 10 0 1 1 0 17.96a9 9 0 0 0 0-17.96Z"
        fill="#facc15"
        stroke="#f59e0b"
        stroke-linejoin="round"
        stroke-width="0.8"
      />
    </g>
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconMoonColored' });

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
