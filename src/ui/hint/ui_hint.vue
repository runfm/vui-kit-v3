<template>
  <span
    ref="triggerRef"
    class="ui-hint__trigger"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @mousemove="handleMouseMove"
    @click="handleClick"
  >
    <slot />
  </span>

  <Teleport to="body">
    <Transition name="hint">
      <div
        v-if="isOpen"
        ref="hintRef"
        class="ui-hint position-fixed z-1000 border-radius"
        :style="hintStyle"
        role="tooltip"
      >
        <slot name="hint" />
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineOptions({ name: 'UiHint' });

import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  position: {
    type: String,
    default: 'bottom',
    validator: (value) => ['top', 'bottom', 'left', 'right'].includes(value),
  },
  cursorFollow: {
    type: Boolean,
    default: false,
  },
  onlyClick: {
    type: Boolean,
    default: false,
  },
});

const triggerRef = ref(null);
const hintRef = ref(null);
const isOpen = ref(false);
const hintPosition = ref({ left: 0, top: 0 });
const cursorPosition = ref({ x: 0, y: 0 });
const gap = 8;

const hintStyle = computed(() => ({
  left: `${hintPosition.value.left}px`,
  top: `${hintPosition.value.top}px`,
}));

function openHint() {
  if (props.disabled) {
    return;
  }

  isOpen.value = true;
  nextTick(updatePosition);
}

function closeHint() {
  isOpen.value = false;
}

function handleMouseEnter(event) {
  if (props.onlyClick) {
    return;
  }

  cursorPosition.value = {
    x: event.clientX,
    y: event.clientY,
  };
  openHint();
}

function handleMouseMove(event) {
  if (!isOpen.value || !props.cursorFollow) {
    return;
  }

  cursorPosition.value = {
    x: event.clientX,
    y: event.clientY,
  };
  updatePosition();
}

function handleMouseLeave() {
  if (!props.onlyClick) {
    closeHint();
  }
}

function handleClick() {
  if (!props.onlyClick) {
    return;
  }

  if (isOpen.value) {
    closeHint();
  } else {
    openHint();
  }
}

function getOppositePosition(position) {
  return {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
  }[position];
}

function getCandidate(position, triggerRect, hintRect) {
  const anchor = props.cursorFollow
    ? {
        left: cursorPosition.value.x,
        right: cursorPosition.value.x,
        top: cursorPosition.value.y,
        bottom: cursorPosition.value.y,
        width: 0,
        height: 0,
      }
    : triggerRect;

  const centerX = anchor.left + anchor.width / 2;
  const centerY = anchor.top + anchor.height / 2;

  if (position === 'top') {
    return {
      left: centerX - hintRect.width / 2,
      top: anchor.top - hintRect.height - gap,
    };
  }

  if (position === 'bottom') {
    return {
      left: centerX - hintRect.width / 2,
      top: anchor.bottom + gap,
    };
  }

  if (position === 'left') {
    return {
      left: anchor.left - hintRect.width - gap,
      top: centerY - hintRect.height / 2,
    };
  }

  return {
    left: anchor.right + gap,
    top: centerY - hintRect.height / 2,
  };
}

function updatePosition() {
  if (!isOpen.value || !triggerRef.value || !hintRef.value) {
    return;
  }

  const triggerRect = triggerRef.value.getBoundingClientRect();
  const hintRect = hintRef.value.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const requestedPosition = props.position;
  const oppositePosition = getOppositePosition(requestedPosition);
  const candidates = [
    getCandidate(requestedPosition, triggerRect, hintRect),
    getCandidate(oppositePosition, triggerRect, hintRect),
  ];

  const fittingCandidate = candidates.find(
    (candidate) =>
      candidate.left >= 0 &&
      candidate.top >= 0 &&
      candidate.left + hintRect.width <= viewportWidth &&
      candidate.top + hintRect.height <= viewportHeight
  );

  const candidate = fittingCandidate || candidates[0];
  hintPosition.value = {
    left: Math.max(0, Math.min(candidate.left, viewportWidth - hintRect.width)),
    top: Math.max(0, Math.min(candidate.top, viewportHeight - hintRect.height)),
  };
}

function handleDocumentPointerDown(event) {
  if (
    isOpen.value &&
    !triggerRef.value?.contains(event.target) &&
    !hintRef.value?.contains(event.target)
  ) {
    closeHint();
  }
}

function handleScrollOrResize() {
  updatePosition();
}

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) {
      closeHint();
    }
  }
);

onMounted(() => {
  document.addEventListener('pointerdown', handleDocumentPointerDown);
  window.addEventListener('resize', handleScrollOrResize);
  window.addEventListener('scroll', handleScrollOrResize, true);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
  window.removeEventListener('resize', handleScrollOrResize);
  window.removeEventListener('scroll', handleScrollOrResize, true);
});
</script>

<style scoped>
.ui-hint__trigger {
  display: inline-flex;
}

.ui-hint {
  max-width: min(20rem, calc(100vw - 1rem));
  padding: 0.5rem 0.75rem;
  background-color: var(--color-input-background);
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  line-height: 1.25;
  box-shadow: 0 0.25rem 0.75rem rgb(0 0 0 / 25%);
  pointer-events: none;
}

.hint-enter-active,
.hint-leave-active {
  transition:
    opacity 0.12s ease,
    transform 0.12s ease;
}

.hint-enter-from,
.hint-leave-to {
  opacity: 0;
  transform: translateY(0.25rem);
}
</style>
