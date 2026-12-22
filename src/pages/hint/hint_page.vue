<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Hint</h1>
      <p>Hover or click the elements to preview hint positioning.</p>
    </div>

    <div class="flex-column gap-4 align-items-start">
      <UiHint position="bottom">
        <UiButton>Hover for bottom hint</UiButton>
        <template #hint>Bottom hint</template>
      </UiHint>

      <UiHint position="top">
        <UiButton>Hover for top hint</UiButton>
        <template #hint>Top hint</template>
      </UiHint>

      <UiHint position="left">
        <UiButton>Hover for left hint</UiButton>
        <template #hint>Left hint</template>
      </UiHint>

      <UiHint position="right">
        <UiButton>Hover for right hint</UiButton>
        <template #hint>Right hint</template>
      </UiHint>

      <UiHint position="bottom" only-click>
        <UiButton>Click for hint</UiButton>
        <template #hint>Opened only by clicking</template>
      </UiHint>

      <UiHint position="left" cursor-follow>
        <div class="hint-page__wide-trigger flex align-items-center">
          Move across this wide area
        </div>
        <template #hint>Cursor-follow hint</template>
      </UiHint>

      <UiHint position="bottom" disabled>
        <UiButton>Disabled hint</UiButton>
        <template #hint>This hint should not appear</template>
      </UiHint>
    </div>
  </section>
</template>

<style scoped>
.align-items-start {
  align-items: flex-start;
}

.hint-page__wide-trigger {
  width: min(32rem, 80vw);
  height: 4rem;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: 0.375rem;
  background-color: var(--color-input-background);
  cursor: help;
}
</style>
