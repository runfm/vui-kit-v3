<template>
  <button
    class="ui-button"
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1rem;
  border: 1px solid;
  font: inherit;
  cursor: pointer;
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
  background-color: var(--color-input-background);
}

.ui-button--primary:hover:not(:disabled) {
  background-color: var(--color-red-60);
}

.ui-button--default {
  border-color: var(--color-text-primary);
  background-color: transparent;
  color: var(--color-text-primary);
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

.ui-button--ghost:hover:not(:disabled) {
  color: var(--color-accent);
  background-color: var(--color-input-background);
}
</style>
