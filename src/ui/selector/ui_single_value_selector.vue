<template>
  <div
    ref="rootRef"
    class="ui-single-value-selector border-radius"
    :class="{ 'ui-single-value-selector--block': block }"
    role="radiogroup"
    aria-label="Value selector"
    @scroll="updateBackdropPosition"
  >
    <span
      class="ui-single-value-selector__backdrop border-radius-inner"
      :class="{ 'ui-single-value-selector__backdrop--ready': isPositionReady }"
      :style="backdropStyle"
      aria-hidden="true"
    />
    <button
      v-for="(item, index) in items"
      :key="index"
      :ref="(element) => setItemRef(element, index)"
      class="ui-single-value-selector__option border-radius-inner"
      :class="{ 'ui-single-value-selector__option--selected': isSelected(item) }"
      type="button"
      role="radio"
      :aria-checked="isSelected(item)"
      :disabled="disabled || isItemDisabled(item)"
      :tabindex="index === tabbableIndex ? 0 : -1"
      @click="selectItem(item)"
      @keydown="handleKeydown($event, index)"
    >
      {{ getLabel(item) }}
    </button>
  </div>
</template>

<script setup>
defineOptions({ name: 'UiSingleValueSelector' });

import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  toRaw,
  watch,
} from 'vue';

const model = defineModel({
  type: Object,
  default: null,
});

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  labelFrom: {
    type: String,
    default: 'label',
  },
  disabledFrom: {
    type: String,
    default: 'disabled',
  },
  block: {
    type: Boolean,
    default: false,
  },
});

const rootRef = ref(null);
const itemRefs = [];
const isPositionReady = ref(false);
const backdropPosition = ref({ left: 0, width: 0 });
let resizeObserver;

const selectedIndex = computed(() =>
  props.items.findIndex((item) => toRaw(item) === toRaw(model.value)),
);

const tabbableIndex = computed(() => {
  if (selectedIndex.value >= 0 && !isItemDisabled(props.items[selectedIndex.value])) {
    return selectedIndex.value;
  }

  return props.items.findIndex((item) => !props.disabled && !isItemDisabled(item));
});

const backdropStyle = computed(() => ({
  width: `${backdropPosition.value.width}px`,
  transform: `translateX(${backdropPosition.value.left}px)`,
  opacity: selectedIndex.value >= 0 ? 1 : 0,
}));

function getLabel(item) {
  return item?.[props.labelFrom] ?? '';
}

function isItemDisabled(item) {
  return Boolean(item?.[props.disabledFrom]);
}

function isSelected(item) {
  return toRaw(item) === toRaw(model.value);
}

function setItemRef(element, index) {
  if (element) {
    itemRefs[index] = element;
  } else {
    delete itemRefs[index];
  }
}

function updateBackdropPosition() {
  const selectedElement = itemRefs[selectedIndex.value];

  if (!selectedElement) {
    if (backdropPosition.value.left !== 0 || backdropPosition.value.width !== 0) {
      backdropPosition.value = { left: 0, width: 0 };
    }
    return;
  }

  const rootElement = rootRef.value;
  const rootRect = rootElement.getBoundingClientRect();
  const selectedRect = selectedElement.getBoundingClientRect();
  const nextPosition = {
    left: selectedRect.left - rootRect.left - rootElement.clientLeft + rootElement.scrollLeft,
    width: selectedRect.width,
  };

  if (
    nextPosition.left !== backdropPosition.value.left ||
    nextPosition.width !== backdropPosition.value.width
  ) {
    backdropPosition.value = nextPosition;
  }
}

function selectItem(item) {
  if (props.disabled || isItemDisabled(item)) {
    return;
  }

  model.value = item;
}

function handleKeydown(event, index) {
  const enabledIndexes = props.items.reduce((indexes, item, itemIndex) => {
    if (!props.disabled && !isItemDisabled(item)) {
      indexes.push(itemIndex);
    }
    return indexes;
  }, []);

  if (!enabledIndexes.length) {
    return;
  }

  let targetIndex;
  switch (event.key) {
    case 'Home':
      targetIndex = enabledIndexes[0];
      break;
    case 'End':
      targetIndex = enabledIndexes[enabledIndexes.length - 1];
      break;
    case 'ArrowRight':
    case 'ArrowDown': {
      const currentPosition = enabledIndexes.indexOf(index);
      targetIndex = enabledIndexes[(currentPosition + 1) % enabledIndexes.length];
      break;
    }
    case 'ArrowLeft':
    case 'ArrowUp': {
      const currentPosition = enabledIndexes.indexOf(index);
      targetIndex =
        enabledIndexes[(currentPosition - 1 + enabledIndexes.length) % enabledIndexes.length];
      break;
    }
    default:
      return;
  }

  event.preventDefault();
  itemRefs[targetIndex]?.focus();
  selectItem(props.items[targetIndex]);
}

watch(
  () => [props.items, model.value],
  () => nextTick(updateBackdropPosition),
  { deep: true, flush: 'post' },
);

onMounted(() => {
  updateBackdropPosition();
  nextTick(() => {
    isPositionReady.value = true;
  });

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateBackdropPosition);
    if (rootRef.value) {
      resizeObserver.observe(rootRef.value);
    }
  }
});

onUpdated(updateBackdropPosition);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});
</script>

<style scoped>
.ui-single-value-selector {
  --ui-single-value-selector-content-padding-vertical: 0.25rem;

  position: relative;
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  min-width: 0;
  align-items: stretch;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0 var(--ui-single-value-selector-content-padding-vertical);
  border: 1px solid var(--color-border);
  background-color: var(--color-input-background);
  vertical-align: middle;
}

.ui-single-value-selector--block {
  display: flex;
  width: 100%;
}

.border-radius-inner {
  border-radius: calc(var(--ui-border-radius-default) - var(--ui-single-value-selector-content-padding-vertical));
}

.ui-single-value-selector__backdrop {
  position: absolute;
  top: var(--ui-single-value-selector-content-padding-vertical);
  bottom: var(--ui-single-value-selector-content-padding-vertical);
  left: 0;
  z-index: 0;
  background-color: var(--color-surface);
  pointer-events: none;
}

.ui-single-value-selector__backdrop--ready {
  transition:
    transform 0.2s ease,
    width 0.2s ease,
    opacity 0.2s ease;
}

.ui-single-value-selector__option {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  min-width: 0;
  padding: 0.5rem 0.875rem;
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease;
}

.ui-single-value-selector--block .ui-single-value-selector__option {
  flex: 1 0 auto;
}

.ui-single-value-selector__option:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-single-value-selector__option:focus-visible {
  outline: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ui-single-value-selector__backdrop,
  .ui-single-value-selector__option {
    transition-duration: 0.01ms;
  }
}
</style>
