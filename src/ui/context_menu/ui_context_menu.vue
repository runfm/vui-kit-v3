<template>
  <Teleport to="body">
    <ul
      ref="menuRef"
      class="ui-context-menu border-radius"
      :class="rootMenu ? 'ui-context-menu--root' : 'ui-context-menu__submenu'"
      :style="rootMenu ? menuStyle : submenuStyle"
      role="menu"
      @pointerdown.stop
    >
      <li
        v-for="(item, index) in items"
        :key="index"
        class="ui-context-menu__item"
        :class="{ 'ui-context-menu__item--has-children': getChildren(item).length }"
        role="none"
        @mouseenter="activateItem(index, item, $event)"
      >
        <div
          class="ui-context-menu__row border-radius-inner"
          role="menuitem"
          :aria-haspopup="getChildren(item).length ? 'menu' : undefined"
          :aria-expanded="getChildren(item).length ? activeItem === index : undefined"
          tabindex="-1"
          @click="selectItem(item)"
        >
          <slot
            name="menu-item"
            :item="item"
            :index="index"
            :has-children="getChildren(item).length > 0"
          >
            {{ getLabel(item) }}
          </slot>
          <UiIconRightTriangleFilled
            v-if="getChildren(item).length"
            class="ui-context-menu__arrow"
            :size="14"
          />
        </div>

        <UiContextMenu
          v-if="activeItem === index && getChildren(item).length"
          :items="getChildren(item)"
          :children-from="childrenFrom"
          :root-menu="false"
          :anchor-element="activeAnchor"
          @close="emit('close')"
          @select="emit('select', $event)"
        >
          <template #menu-item="slotProps">
            <slot name="menu-item" v-bind="slotProps">
              {{ getLabel(slotProps.item) }}
            </slot>
          </template>
        </UiContextMenu>
      </li>
    </ul>
  </Teleport>
</template>

<script setup>
defineOptions({ name: 'UiContextMenu' });

import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import UiIconRightTriangleFilled from '@/ui/icon/fill/ui_icon_right_triangle_filled.vue';

const props = defineProps({
  x: {
    type: Number,
    default: 0,
  },
  y: {
    type: Number,
    default: 0,
  },
  items: {
    type: Array,
    default: () => [],
  },
  childrenFrom: {
    type: String,
    default: 'children',
  },
  rootMenu: {
    type: Boolean,
    default: true,
  },
  anchorElement: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['close', 'select']);
const menuRef = ref(null);
const activeItem = ref(null);
const activeAnchor = ref(null);
const menuPosition = ref({ left: props.x, top: props.y });
const submenuPosition = ref({ left: 0, top: 0 });

const menuStyle = computed(() => ({
  left: `${menuPosition.value.left}px`,
  top: `${menuPosition.value.top}px`,
}));

const submenuStyle = computed(() => ({
  left: `${submenuPosition.value.left}px`,
  top: `${submenuPosition.value.top}px`,
}));

function getChildren(item) {
  if (typeof item !== 'object' || item === null) {
    return [];
  }

  const children = item[props.childrenFrom];
  return Array.isArray(children) ? children : [];
}

function getLabel(item) {
  return typeof item === 'string' ? item : (item?.label ?? '');
}

function activateItem(index, item, event) {
  activeItem.value = getChildren(item).length ? index : null;
  activeAnchor.value = getChildren(item).length ? event.currentTarget : null;
}

function selectItem(item) {
  if (getChildren(item).length) {
    return;
  }

  emit('select', item);
  emit('close');
}

async function updatePosition() {
  if (!menuRef.value) {
    return;
  }

  if (props.rootMenu) {
    menuPosition.value = { left: props.x, top: props.y };
    await nextTick();

    const { offsetWidth: width, offsetHeight: height } = menuRef.value;
    const maxLeft = Math.max(0, window.innerWidth - width);
    const maxTop = Math.max(0, window.innerHeight - height);
    const left = props.x + width > window.innerWidth ? props.x - width : props.x;
    const top = props.y + height > window.innerHeight ? props.y - height : props.y;

    menuPosition.value = {
      left: Math.max(0, Math.min(left, maxLeft)),
      top: Math.max(0, Math.min(top, maxTop)),
    };
    return;
  }

  if (!props.anchorElement) {
    return;
  }

  const width = menuRef.value.offsetWidth;
  const height = menuRef.value.offsetHeight;
  const anchorRect = props.anchorElement.getBoundingClientRect();
  const opensLeft = anchorRect.right + width > window.innerWidth;
  const left = opensLeft ? anchorRect.left - width : anchorRect.right;
  const top = Math.max(0, Math.min(anchorRect.top, window.innerHeight - height));

  submenuPosition.value = {
    left: Math.max(0, Math.min(left, window.innerWidth - width)),
    top,
  };
}

function handleDocumentPointerDown(event) {
  if (props.rootMenu && !menuRef.value?.contains(event.target)) {
    emit('close');
  }
}

function handleDocumentKeyDown(event) {
  if (props.rootMenu && event.key === 'Escape') {
    emit('close');
  }
}

function handleResize() {
  updatePosition();
}

watch(
  () => [props.x, props.y, props.items],
  () => {
    if (props.rootMenu) {
      updatePosition();
    }
  }
);

watch(activeItem, () => {
  if (!props.rootMenu) {
    nextTick(updatePosition);
  }
});

onMounted(() => {
  if (props.rootMenu) {
    document.addEventListener('pointerdown', handleDocumentPointerDown);
    document.addEventListener('keydown', handleDocumentKeyDown);
  }

  window.addEventListener('resize', handleResize);
  updatePosition();
});

onBeforeUnmount(() => {
  if (props.rootMenu) {
    document.removeEventListener('pointerdown', handleDocumentPointerDown);
    document.removeEventListener('keydown', handleDocumentKeyDown);
  }

  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.ui-context-menu {
  --ui-context-menu-padding-vertical: 0.25rem;
  z-index: 1000;
  min-width: 10rem;
  max-width: min(20rem, calc(100vw - 1rem));
  max-height: var(--ui-context-menu-max-height, 50vh);
  margin: 0;
  padding: var(--ui-context-menu-padding-vertical);
  overflow-x: hidden;
  overflow-y: auto;
  list-style: none;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  box-shadow: 0 0.5rem 1.25rem rgb(0 0 0 / 20%);
  transform-origin: top left;
  animation: context-menu-appear 0.12s ease both;
}

.ui-context-menu--root {
  position: fixed;
}

.ui-context-menu__submenu {
  position: fixed;
}

.ui-context-menu__item {
  position: relative;
  min-width: 0;
}

.ui-context-menu__row {
  display: flex;
  min-height: 2rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.375rem 0.625rem;
  cursor: pointer;
  white-space: nowrap;
}

.border-radius-inner {
  border-radius: calc(var(--ui-border-radius-default) - var(--ui-context-menu-padding-vertical));
}

.ui-context-menu__row:hover,
.ui-context-menu__item--has-children > .ui-context-menu__row[aria-expanded='true'] {
  background-color: var(--color-background);
}

.ui-context-menu__arrow {
  flex: 0 0 auto;
}

@media (prefers-reduced-motion: reduce) {
  .ui-context-menu {
    animation-duration: 0.01ms;
  }
}

@keyframes context-menu-appear {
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
