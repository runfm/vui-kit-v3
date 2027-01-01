<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Pinch, rotate &amp; drag detection</h1>
      <p>Pinch, rotate with two fingers, or drag with one or two fingers inside the area.</p>
    </div>

    <div
      ref="gestureAreaRef"
      class="pinch-drag-detection-page__area position-relative flex align-items-center justify-content-center border-radius"
      aria-label="Pinch, rotate, and drag detection area"
    >
      <div ref="gestureContentRef" class="pinch-drag-detection-page__content" :style="contentStyle">
        <UiIconHomeFilled :size="64" />
      </div>
      <span v-if="gestureLabels.length" class="pinch-drag-detection-page__gesture">
        {{ gestureLabels.join(' · ') }}
      </span>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { usePinchDragDetector } from '@/shared/composables/touch_events/usePinchDragDetector';

const gestureAreaRef = ref(null);
const gestureContentRef = ref(null);
const dragOffset = ref({ x: 0, y: 0 });
const appliedScale = ref(1);
const appliedRotation = ref(0);
const numberFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
let pairScaleStart = 1;
let pairRotationStart = 0;
let previousPointerCount = 0;
let resizeObserver;

const contentStyle = computed(() => ({
  transform: `translate(${dragOffset.value.x}px, ${dragOffset.value.y}px) rotate(${appliedRotation.value}deg) scale(${appliedScale.value})`,
}));

const { pointerCount, isDragging, isPinching, isRotating, totalX, totalY, scale, rotation } =
  usePinchDragDetector(gestureAreaRef, {
    onDrag: ({ deltaX, deltaY }) => {
      dragOffset.value = clampPosition({
        x: dragOffset.value.x + deltaX,
        y: dragOffset.value.y + deltaY,
      });
    },
  });

function clampPosition(position) {
  const area = gestureAreaRef.value;
  const content = gestureContentRef.value;
  if (!area || !content) {
    return position;
  }

  const angle = (appliedRotation.value * Math.PI) / 180;
  const cosine = Math.abs(Math.cos(angle));
  const sine = Math.abs(Math.sin(angle));
  const scaledWidth = content.offsetWidth * appliedScale.value;
  const scaledHeight = content.offsetHeight * appliedScale.value;
  const boundsWidth = scaledWidth * cosine + scaledHeight * sine;
  const boundsHeight = scaledWidth * sine + scaledHeight * cosine;
  const maxX = Math.max(0, (area.clientWidth - boundsWidth) / 2);
  const maxY = Math.max(0, (area.clientHeight - boundsHeight) / 2);

  return {
    x: Math.max(-maxX, Math.min(maxX, position.x)),
    y: Math.max(-maxY, Math.min(maxY, position.y)),
  };
}

function updateAppliedTransform() {
  appliedScale.value = pairScaleStart * scale.value;
  appliedRotation.value = pairRotationStart + rotation.value;
}

watch(
  pointerCount,
  (nextCount) => {
    if (nextCount === 2 && previousPointerCount !== 2) {
      pairScaleStart = appliedScale.value;
      pairRotationStart = appliedRotation.value;
    } else if (previousPointerCount === 2 && nextCount < 2) {
      updateAppliedTransform();
    }

    previousPointerCount = nextCount;
  },
  { flush: 'sync' }
);

watch(
  [scale, rotation],
  () => {
    if (pointerCount.value === 2) {
      updateAppliedTransform();
    }
  },
  { flush: 'sync' }
);

watch([appliedScale, appliedRotation], () => {
  dragOffset.value = clampPosition(dragOffset.value);
});

onMounted(() => {
  dragOffset.value = clampPosition(dragOffset.value);

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      dragOffset.value = clampPosition(dragOffset.value);
    });
    if (gestureAreaRef.value) {
      resizeObserver.observe(gestureAreaRef.value);
    }
    if (gestureContentRef.value) {
      resizeObserver.observe(gestureContentRef.value);
    }
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});

const gestureLabels = computed(() => {
  const labels = [];

  if (isPinching.value) {
    labels.push(`Щипок: ${numberFormatter.format(scale.value)}×`);
  }

  if (isRotating.value) {
    labels.push(`Поворот: ${numberFormatter.format(rotation.value)}°`);
  }

  if (isDragging.value) {
    labels.push(
      `Drag: ΔX ${numberFormatter.format(totalX.value)} px, ΔY ${numberFormatter.format(totalY.value)} px`
    );
  }

  return labels;
});
</script>

<style scoped>
.pinch-drag-detection-page__area {
  height: 50vh;
  overflow: hidden;
  border: 1px dashed var(--color-border-strong);
  background-color: var(--color-input-background);
  color: var(--color-text-secondary);
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.pinch-drag-detection-page__content {
  display: flex;
  flex: 0 0 64px;
  width: 64px;
  height: 64px;
  align-items: center;
  justify-content: center;
  transform-origin: center;
  touch-action: none;
  user-select: none;
}

.pinch-drag-detection-page__area:active {
  cursor: grabbing;
}

.pinch-drag-detection-page__gesture {
  position: absolute;
  bottom: var(--space-3);
  left: var(--space-3);
  max-width: calc(100% - var(--space-6));
  padding: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--ui-border-radius-default);
  background-color: var(--color-background);
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  pointer-events: none;
}
</style>
