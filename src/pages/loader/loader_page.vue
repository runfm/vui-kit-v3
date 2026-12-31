<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Loader</h1>
      <p>animated loader</p>
    </div>

    <div class="flex align-items-center gap-16">
      <div>
        <h2>default</h2>
        <UiIconProgressStroked />
      </div>
      <div>
        <h2>Size x2</h2>
        <UiIconProgressStroked size="48" />
      </div>
      <div>
        <h2>Size x4</h2>
        <UiIconProgressStroked size="96" />
      </div>
      <div>
        <h2>Size x4, accent color</h2>
        <UiIconProgressStroked size="96" class="color-accent" />
      </div>
      <div>
        <h2>Size x4, accent color, rotation</h2>
        <UiIconProgressStroked size="96" class="color-accent" rotation />
      </div>
      <div>
        <h2>Size x4, accent color, rotation, live</h2>
        <UiIconProgressStroked size="96" class="color-accent" rotation :value="progress" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const progress = ref(0);

let timerId = null;

let step = 10;

onMounted(() => {
  timerId = setInterval(() => {
    let value = progress.value;
    value += step;

    if (value >= 100) {
      step *= -1;
      value = 100;
    } else if (value <= 0) {
      step *= -1;
      value = 0;
    }
    progress.value = value;
  }, 1500);
});

onUnmounted(() => {
  clearInterval(timerId);
});
</script>

<style scoped>
.align-items-start {
  align-items: flex-start;
}

.hint-page__wide-trigger {
  width: min(32rem, 80vw);
  height: 4rem;
  justify-content: center;
  border: 1px solid var(--color-border);
  background-color: var(--color-input-background);
  cursor: help;
}
</style>
