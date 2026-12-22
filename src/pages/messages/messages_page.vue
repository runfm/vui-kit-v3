<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Messages</h1>
      <p>
        Use the buttons to display notifications. Click the error button repeatedly to preview
        stacking.
      </p>
    </div>

    <div class="flex-column gap-2 align-items-start">
      <UiButton @click="showInfo('Information message')">Show info</UiButton>
      <UiButton @click="showSuccess('Success message')">Show success</UiButton>
      <UiButton @click="showWarning('Warning message', { duration: null })">Show warning</UiButton>
      <UiButton
        @click="
          showError({
            duration: null,
            text: 'Grouped error message',
            stacked: true,
            group_type: 'messages-playground-error',
          })
        "
      >
        Show grouped error
      </UiButton>
      <UiButton
        @click="
          showMessage({
            text: 'Custom message with fallback info icon',
            type: 'custom',
          })
        "
      >
        Show custom message
      </UiButton>
    </div>
  </section>
</template>

<script setup>
import { useMessagesStore } from '@/shared/store/use_messages.store';

const { showInfo, showSuccess, showWarning, showError, showMessage } = useMessagesStore();
</script>

<style scoped>
.align-items-start {
  align-items: flex-start;
}
</style>
