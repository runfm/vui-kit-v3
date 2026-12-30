<template>
  <button
    class="ui-button flex-center py-2 px-4 cursor-pointer border"
    :class="[`ui-button--${layout}`, layout === 'ghost' ? 'border-radius-none' : 'border-radius']"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup>
defineOptions({ name: 'UiButton' });

defineProps({
  layout: {
    type: String,
    default: 'default',
    validator: (value) => ['primary', 'default', 'ghost'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
});
</script>

<style scoped>
.ui-button {
  font: inherit;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.ui-button:disabled {
  cursor: not-allowed;
}

.ui-button--primary {
  border-color: var(--color-accent);
  background-color: var(--color-accent);
  color: var(--color-grey-10);
}

.ui-button--primary:disabled {
  background-color: var(--color-accent-muted);
  border-color: var(--color-accent-muted);
}

.ui-button--primary:hover:not(:disabled) {
  background-color: var(--color-red-60);
}

.ui-button--default {
  border-color: var(--color-text-primary);
  background-color: transparent;
  color: var(--color-text-primary);
}

.ui-button--default:disabled {
  border-color: var(--color-text-muted);
  color: var(--color-text-muted);
}

.ui-button--default:hover:not(:disabled) {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.ui-button--ghost {
  border-color: transparent;
  background-color: transparent;
  color: var(--color-text-primary);
}

.ui-button--ghost:disabled {
  color: var(--color-text-muted);
}

.ui-button--ghost:hover:not(:disabled) {
  color: var(--color-accent);
  background-color: var(--color-background);
}
</style>
