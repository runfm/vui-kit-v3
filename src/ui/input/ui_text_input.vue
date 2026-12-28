<template>
  <input
    v-model="model"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    :maxlength="props.maxlength"
    :type="inputType"
    class="ui-text-input border-radius"
  />
</template>

<script setup>
defineOptions({ name: 'UiTextInput' });

import { computed } from 'vue';

const model = defineModel({
  type: String,
  default: '',
});

const props = defineProps({
  placeholder: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  maxlength: {
    type: [String, Number],
    default: undefined,
  },
  number: {
    type: [Boolean, Object],
    default: false,
  },
});

const isNumber = computed(() => !!props.number);

const inputType = computed(() => {
  if (!isNumber.value) {
    return 'text';
  }
  return isNumber.value ? 'number' : 'text';
});
</script>

<style scoped>
.ui-text-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-border);
  background-color: var(--color-input-background);
  color: var(--color-text-primary);
  font: inherit;
}

.ui-text-input::placeholder {
  color: var(--color-text-secondary);
  opacity: 1;
}

.ui-text-input:focus-visible {
  outline: 0;
}

.ui-text-input:disabled {
  cursor: not-allowed;
}
</style>
