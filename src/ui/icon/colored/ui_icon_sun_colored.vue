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
        d="M12 1.6v3.2M12 19.2v3.2M22.4 12h-3.2M4.8 12H1.6M18.36 4.84 16.1 7.1M7.9 16.1l-2.26 2.26M16.1 16.1l2.26 2.26M7.9 7.9 5.64 5.64"
        fill="none"
        stroke="#f59e0b"
        stroke-linecap="round"
        stroke-width="2"
      />
      <circle cx="12" cy="12" r="5.2" fill="#facc15" stroke="#f59e0b" stroke-width="1.2" />
      <circle cx="10.2" cy="10.1" r="1.2" fill="#fef08a" />
    </g>
  </svg>
</template>

<script setup>
defineOptions({ name: 'UiIconSunColored' });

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
