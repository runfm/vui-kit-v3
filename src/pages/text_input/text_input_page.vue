<template>
  <section>
    <h1>Text Input</h1>
    <p>This is a simple text input page.</p>
    <div class="flex-column gap-2">
      <UiTextInput placeholder="Enter text here" />
      <UiTextInput placeholder="Enter number here" number />
      <UiTextInput placeholder="Enter float here" :number="{ integer: false, precision: 2 }" />
    </div>
  </section>
</template>
