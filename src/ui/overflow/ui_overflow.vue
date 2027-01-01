<template>
  <div ref="rootRef" class="ui-overflow position-relative">
    <div class="ui-overflow__visible flex align-items-center gap-2">
      <span
        v-for="(item, index) in visibleItems"
        :key="index"
        class="ui-overflow__item"
        @click="onItemClick"
      >
        <slot name="item" :label="getLabel(item)" :item="item" :index="index">
          {{ getLabel(item) }}
        </slot>
      </span>

      <button
        v-if="hiddenItems.length"
        ref="triggerRef"
        class="ui-overflow__more inline-flex align-items-center justify-content-center border-radius px-2 py-1 border cursor-pointer"
        :style="{ minWidth: `${buttonWidth}px` }"
        type="button"
        :aria-label="`Show ${hiddenItems.length} hidden items`"
        :aria-expanded="isOpen"
        :aria-controls="listId"
        @click="isOpen = !isOpen"
      >
        +{{ hiddenItems.length }}
      </button>
    </div>

    <ul
      v-if="isOpen && hiddenItems.length"
      :id="listId"
      class="ui-overflow__list position-absolute z-1000 m-0 p-1 surface border-radius border color-text-primary shadow-md"
      role="list"
      aria-label="Hidden items"
    >
      <li
        v-for="{ item, index } in hiddenItems"
        :key="index"
        class="ui-overflow__list-item border-radius-inner"
        role="listitem"
        @click="onItemClick(item)"
      >
        <slot name="item" :label="getLabel(item)" :item="item" :index="index">
          <span class="px-3 py-2">{{ getLabel(item) }}</span>
        </slot>
      </li>
    </ul>

    <div
      ref="measureRef"
      class="ui-overflow__measure flex align-items-center gap-2"
      aria-hidden="true"
      inert
    >
      <span v-for="(item, index) in items" :key="index" class="ui-overflow__item">
        <slot name="item" :label="getLabel(item)" :item="item" :index="index">
          {{ getLabel(item) }}
        </slot>
      </span>
      <span
        ref="measureButtonRef"
        class="ui-overflow__more inline-flex align-items-center justify-content-center border-radius px-2 py-1 border"
      >
        +{{ items.length }}
      </span>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'UiOverflow' });
const emit = defineEmits(['item-click']);

import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  labelFrom: {
    type: String,
    default: 'label',
  },
});

const rootRef = ref(null);
const measureRef = ref(null);
const measureButtonRef = ref(null);
const triggerRef = ref(null);
const visibleCount = ref(props.items.length);
const buttonWidth = ref(0);
const isOpen = ref(false);
const listId = `ui-overflow-list-${useId()}`;
let resizeObserver;

const visibleItems = computed(() => props.items.slice(0, visibleCount.value));
const hiddenItems = computed(() =>
  props.items.slice(visibleCount.value).map((item, index) => ({
    item,
    index: index + visibleCount.value,
  }))
);

function getLabel(item) {
  return typeof item === 'string' ? item : (item?.[props.labelFrom] ?? '');
}

async function updateLayout() {
  await nextTick();

  const rootElement = rootRef.value;
  const measureElement = measureRef.value;
  if (!rootElement || !measureElement) {
    return;
  }

  const availableWidth = rootElement.clientWidth;
  const itemWidths = Array.from(measureElement.children)
    .slice(0, props.items.length)
    .map((element) => element.getBoundingClientRect().width);
  const gap = Number.parseFloat(getComputedStyle(measureElement).columnGap) || 0;
  const measuredButtonWidth = measureButtonRef.value?.getBoundingClientRect().width ?? 0;
  buttonWidth.value = measuredButtonWidth;

  const allItemsWidth =
    itemWidths.reduce((total, width) => total + width, 0) +
    gap * Math.max(0, itemWidths.length - 1);

  if (availableWidth > 0 && allItemsWidth <= availableWidth) {
    visibleCount.value = props.items.length;
    return;
  }

  let nextVisibleCount = 0;
  for (let count = itemWidths.length - 1; count >= 0; count -= 1) {
    const itemsWidth =
      itemWidths.slice(0, count).reduce((total, width) => total + width, 0) + gap * count;

    if (availableWidth > 0 && itemsWidth + measuredButtonWidth <= availableWidth) {
      nextVisibleCount = count;
      break;
    }
  }

  visibleCount.value = nextVisibleCount;
}

function handleDocumentPointerDown(event) {
  if (!rootRef.value?.contains(event.target)) {
    isOpen.value = false;
  }
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    isOpen.value = false;
    triggerRef.value?.focus();
  }
}

const onItemClick = (item) => {
  isOpen.value = false;
  emit('item-click', item);
};

watch(
  () => props.items,
  () => updateLayout(),
  { deep: true, flush: 'post' }
);

watch(isOpen, (open) => {
  if (open) {
    document.addEventListener('pointerdown', handleDocumentPointerDown);
    document.addEventListener('keydown', handleDocumentKeydown);
  } else {
    document.removeEventListener('pointerdown', handleDocumentPointerDown);
    document.removeEventListener('keydown', handleDocumentKeydown);
  }
});

onMounted(() => {
  updateLayout();

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateLayout);
    if (rootRef.value) {
      resizeObserver.observe(rootRef.value);
    }
    if (measureRef.value) {
      resizeObserver.observe(measureRef.value);
    }
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
  document.removeEventListener('keydown', handleDocumentKeydown);
});
</script>

<style scoped>
.ui-overflow {
  width: 100%;
  min-width: 0;
}

.ui-overflow__visible {
  min-width: 0;
  overflow: hidden;
}

.ui-overflow__item {
  flex: 0 0 auto;
  white-space: nowrap;
}

.ui-overflow__more {
  flex: 0 0 auto;
  border-color: var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ui-overflow__visible > .ui-overflow__more {
  margin-left: auto;
}

.ui-overflow__more:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.ui-overflow__list {
  top: calc(100% + var(--space-1));
  right: 0;
  min-width: 10rem;
  max-width: min(20rem, calc(100vw - 1rem));
  max-height: var(--ui-context-menu-max-height, 50vh);
  overflow-x: hidden;
  overflow-y: auto;
  list-style: none;
  border-color: var(--color-border);
  transform-origin: top right;
  animation: overflow-menu-appear 0.12s ease both;
}

.ui-overflow__list-item {
  white-space: nowrap;
}

.ui-overflow__list-item:hover {
  background-color: var(--color-background);
}

.ui-overflow__measure {
  position: absolute;
  top: 0;
  left: -10000px;
  width: max-content;
  visibility: hidden;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .ui-overflow__list {
    animation-duration: 0.01ms;
  }
}

@keyframes overflow-menu-appear {
  from {
    opacity: 0;
    transform: scale(0.85);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
