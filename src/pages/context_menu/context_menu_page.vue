<template>
  <section class="flex-column gap-4">
    <div>
      <h1>Context menu</h1>
      <p>Right-click inside the area to open the context menu.</p>
    </div>

    <div
      class="context-menu-page__area flex align-items-center justify-content-center border-radius"
      @contextmenu.prevent="openContextMenu"
    >
      Right-click here
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useContextMenuStore } from '@/shared/store/use_context_menu.store';

const { openMenu } = useContextMenuStore();

const testItems = ref([
  'item 1',
  'item 2',
  'item 3',
  {
    label: 'item with child',
    children: ['item 10', 'item 20', 'item 30'],
  },
]);

function openContextMenu(event) {
  openMenu(event.clientX, event.clientY, testItems.value);
}
</script>

<style scoped>
.context-menu-page__area {
  height: 50vh;
  border: 1px dashed var(--color-border-strong);
  background-color: var(--color-input-background);
  color: var(--color-text-secondary);
  cursor: context-menu;
}
</style>
