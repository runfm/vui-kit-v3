<template>
  <span class="tag cursor-pointer inline-flex align-items-center px-3 py-1 border-radius">
    <span class="tag__text">
      <slot></slot>
    </span>
  </span>
</template>

<script setup>
defineOptions({ name: 'UiTag' });
</script>

<style scoped>
.tag {
  position: relative;
  isolation: isolate;
  font-size: var(--font-size-sm);
  /* Сюда извне по-прежнему прилетает обычный style="color: #..." */
}

/* Фон по-прежнему берет currentColor напрямую от .tag */
.tag::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: currentColor;
  opacity: 1; /* В светлой теме фон сплошной */
  border-radius: inherit;
  pointer-events: none;
  transition:
    opacity 0.15s ease-in-out,
    filter 0.15s ease-in-out;
}

.tag:hover::before {
  filter: brightness(0.92);
}

/* В светлой теме текст перекрывает родительский color белым */
.tag__text {
  color: #ffffff;
}

[data-theme='dark'] .tag__text {
  /* Текст снова начинает наследовать основной color от .tag */
  color: currentColor; /* или color: inherit */
}

[data-theme='dark'] .tag::before {
  opacity: 0.15;
}

[data-theme='dark'] .tag:hover::before {
  filter: none;
  opacity: 0.25;
}
</style>
