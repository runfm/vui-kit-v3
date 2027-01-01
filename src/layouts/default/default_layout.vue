<template>
  <section class="layout--default">
    <nav class="px-4 gap-4 align-items-center surface sticky-top z-10 border-bottom flex">
      <UiOverflow :items="links" class="py-2">
        <template #item="{ item: { link, label } }">
          <router-link :to="link">
            <UiButton layout="ghost">{{ label }}</UiButton>
          </router-link>
        </template>
      </UiOverflow>

      <div class="grow-1"></div>
      <UiSwitch v-model="theme" left-value="dark" right-value="light">
        <template #left-value>
          <UiIconMoonColored />
        </template>
        <template #right-value>
          <UiIconSunColored />
        </template>
      </UiSwitch>
    </nav>
    <main class="p-4">
      <router-view />
    </main>
  </section>
</template>

<script setup>
import { useThemeStore } from '@/shared/store/use_theme.store';

const { theme } = useThemeStore();

const links = [
  {
    link: '/text-input',
    label: 'Text input',
  },
  {
    link: '/button',
    label: 'Button',
  },
  {
    link: '/switcher',
    label: 'Switcher',
  },
  {
    link: '/backdrop',
    label: 'Backdrop',
  },
  {
    link: '/hint',
    label: 'Hint',
  },
  {
    link: '/messages',
    label: 'Messages',
  },
  {
    link: '/context_menu',
    label: 'Context menu',
  },
  {
    link: '/swipe-detection',
    label: 'Swipe detection',
  },
  {
    link: '/pinch-drag-detection',
    label: 'Pinch & Drag detection',
  },
  {
    link: '/date-operations',
    label: 'Date operations',
  },
  {
    link: '/tags',
    label: 'Tags',
  },
  {
    link: '/overflow',
    label: 'Overflow',
  },
  {
    link: '/loader',
    label: 'Loader',
  },
  {
    link: '/palette',
    label: 'Palette',
  },
];
</script>
