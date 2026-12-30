<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Button</h1>
      <p>Button layouts, disabled states, and native button types.</p>
    </div>

    <div class="flex-column gap-2">
      <h2>Layouts</h2>
      <div class="flex gap-2">
        <UiButton>Default</UiButton>
        <UiButton layout="primary">Primary</UiButton>
        <UiButton layout="ghost">Ghost</UiButton>
      </div>
    </div>

    <div class="flex-column gap-2">
      <h2>Disabled</h2>
      <div class="flex gap-2">
        <UiButton disabled>Default disabled</UiButton>
        <UiButton layout="primary" disabled>Primary disabled</UiButton>
        <UiButton layout="ghost" disabled>Ghost disabled</UiButton>
      </div>
    </div>

    <div class="flex-column gap-2">
      <h2>Button types</h2>
      <form class="flex gap-2" @submit.prevent>
        <input type="text" value="Form field" aria-label="Example form field" />
        <UiButton type="button">Button</UiButton>
        <UiButton type="submit" layout="primary">Submit</UiButton>
        <UiButton type="reset" layout="ghost">Reset</UiButton>
      </form>
    </div>
  </section>
</template>
