<template>
  <label class="ui-switch-control">
    <slot name="left-value" />
    <input
      v-bind="$attrs"
      class="ui-switch border-radius-pill"
      type="checkbox"
      :checked="Object.is(modelValue, rightValue)"
      :indeterminate.prop="indeterminate"
      @change="handleChange"
    />
    <slot name="right-value" />
  </label>
</template>

<script setup>
defineOptions({ name: 'UiSwitch', inheritAttrs: false });

const props = defineProps({
  modelValue: {
    type: null,
    required: true,
  },
  leftValue: {
    type: null,
    required: true,
  },
  rightValue: {
    type: null,
    required: true,
  },
  indeterminate: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue', 'input', 'change']);

function handleChange(event) {
  const value = event.target.checked ? props.rightValue : props.leftValue;

  emit('update:modelValue', value);
  emit('input', value);
  emit('change', value);
}
</script>

<style scoped>
.ui-switch-control {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  flex-shrink: 0;
}

.ui-switch {
  position: relative;
  box-sizing: border-box;
  width: 44px;
  height: 24px;
  margin: 0;
  appearance: none;
  border: 0;
  background-color: var(--color-input-background, #9ca3af);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.ui-switch::before {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #fff;
  content: '';
  transition: transform 0.2s ease;
}

.ui-switch:checked {
  background-color: var(--color-accent, #d94645);
}

.ui-switch:checked::before {
  transform: translateX(20px);
}

.ui-switch:indeterminate::before {
  transform: translateX(10px);
}

.ui-switch:focus-visible {
  outline: 2px solid var(--color-accent, #d94645);
  outline-offset: 2px;
}
</style>
