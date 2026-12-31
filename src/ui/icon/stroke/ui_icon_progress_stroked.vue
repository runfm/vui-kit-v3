<template>
  <svg
    class="circular-progress"
    :class="{ 'is-progress-rotating': rotation }"
    :width="size"
    :height="size"
    :viewBox="`0 0 ${size} ${size}`"
  >
    <circle
      class="circular-progress__bar"
      :cx="center"
      :cy="center"
      :r="radius"
      fill="none"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      pathLength="100"
      :stroke-dasharray="`${clampedValue} 100`"
      :transform="`rotate(-90 ${center} ${center})`"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue';

defineOptions({ name: 'UiIconProgressStroked' });

const props = defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
  rotation: {
    type: Boolean,
    default: false,
  },
  value: {
    type: [Number, String],
    default: 75,
  },
});

const strokeWidth = computed(() => {
  const size = parseInt(props.size);
  return Math.max(2, Math.round(size * 0.1));
});

const center = computed(() => {
  const size = parseInt(props.size);
  return size / 2;
});

const radius = computed(() => center.value - strokeWidth.value / 2);

const clampedValue = computed(() => {
  const value = parseInt(props.value);
  return Math.min(100, Math.max(0, value));
});
</script>

<style scoped>
.circular-progress {
  display: inline-block;
  vertical-align: middle;
}

.circular-progress__bar {
  transition: stroke-dasharray 0.3s ease;
}

.is-progress-rotating {
  animation: spin 1.2s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
