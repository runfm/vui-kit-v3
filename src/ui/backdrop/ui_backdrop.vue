<template>
  <Transition name="backdrop">
    <div
      v-if="isOpen"
      class="ui-backdrop position-fixed z-1000 flex align-items-center"
      @click.self="handleBackdropClick"
    >
      <slot />
      <UiButton
        v-if="closableOptions.button"
        class="ui-backdrop__close position-absolute"
        layout="ghost"
        aria-label="Close"
        @click="emitClose"
      >
        <UiIconCrossFilled />
      </UiButton>
    </div>
  </Transition>
</template>

<script setup>
defineOptions({ name: 'UiBackdrop' });

import { computed, onBeforeUnmount, onMounted, watch } from 'vue';

const props = defineProps({
  closable: {
    type: [Boolean, Object],
    default: false,
  },
});

const isOpen = defineModel({
  type: Boolean,
  default: false,
});

const emit = defineEmits(['close']);

const closableOptions = computed(() => {
  if (props.closable === true) {
    return { esc: true, click: true, button: true };
  }

  if (typeof props.closable === 'object' && props.closable !== null) {
    return {
      esc: props.closable.esc === true,
      click: props.closable.click === true,
      button: props.closable.button === true,
    };
  }

  return { esc: false, click: false, button: false };
});

function emitClose() {
  isOpen.value = false;
  emit('close');
}

function handleBackdropClick() {
  if (closableOptions.value.click) {
    emitClose();
  }
}

function handleKeydown(event) {
  if (isOpen.value && event.key === 'Escape' && closableOptions.value.esc) {
    emitClose();
  }
}

onMounted(() => {
  if (isOpen.value) {
    window.addEventListener('keydown', handleKeydown);
  }
});

watch(isOpen, (open) => {
  if (open) {
    window.addEventListener('keydown', handleKeydown);
  } else {
    window.removeEventListener('keydown', handleKeydown);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.ui-backdrop {
  inset: 0;
  justify-content: center;
  background-color: rgb(0 0 0 / 50%);
  backdrop-filter: blur(2px);
}

.backdrop-enter-active,
.backdrop-leave-active {
  transition:
    opacity 0.1s ease,
    backdrop-filter 0.1s ease;
}

.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
  backdrop-filter: blur(0);
}

.ui-backdrop__close {
  top: 1rem;
  right: 1rem;
  color: white;
}
</style>
