<template>
  <section class="layout--default">
    <nav class="px-4 align-items-center surface sticky-top border-bottom flex">
      <router-link to="/text-input">
        <UiButton layout="ghost">Text input</UiButton>
      </router-link>
      <router-link to="/button">
        <UiButton layout="ghost">Button</UiButton>
      </router-link>
      <router-link to="/switcher">
        <UiButton layout="ghost">Switcher</UiButton>
      </router-link>
      <router-link to="/backdrop">
        <UiButton layout="ghost">Backdrop</UiButton>
      </router-link>
      <router-link to="/hint">
        <UiButton layout="ghost">Hint</UiButton>
      </router-link>
      <router-link to="/messages">
        <UiButton layout="ghost">Messages</UiButton>
      </router-link>
      <router-link to="/context_menu">
        <UiButton layout="ghost">Context menu</UiButton>
      </router-link>
      <router-link to="/date-operations">
        <UiButton layout="ghost">Date operations</UiButton>
      </router-link>
      <router-link to="/tags">
        <UiButton layout="ghost">Tags</UiButton>
      </router-link>
      <router-link to="/overflow">
        <UiButton layout="ghost">Overflow</UiButton>
      </router-link>
      <router-link to="/loader">
        <UiButton layout="ghost">Loader</UiButton>
      </router-link>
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
</script>
