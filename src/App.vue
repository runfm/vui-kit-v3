<template>
  <router-view />
  <UiToast />
  <UiContextMenu
    v-if="isMenuOpened"
    :x="position.x"
    :y="position.y"
    :items="items"
    @close="closeMenu"
  />
</template>

<script setup>
import { useContextMenuStore } from '@/shared/store/use_context_menu.store';

const { isMenuOpened, items, position, closeMenu } = useContextMenuStore();
</script>
