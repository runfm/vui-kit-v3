import { ref } from 'vue';

const isMenuOpened = ref(false);
const items = ref([]);
const position = ref({ x: 0, y: 0 });

function openMenu(x, y, menuItems) {
  position.value = { x, y };
  items.value = menuItems;
  isMenuOpened.value = true;
}

function closeMenu() {
  isMenuOpened.value = false;
}

export function useContextMenuStore() {
  return {
    isMenuOpened,
    items,
    position,
    openMenu,
    closeMenu,
  };
}
