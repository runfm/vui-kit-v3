import { effectScope, ref, watchEffect } from 'vue';

const scope = effectScope();
const storegeTheme = localStorage.getItem('theme');
const prefersTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const theme = ref(storegeTheme || prefersTheme || 'light');

scope.run(() => {
  watchEffect(() => {
    document.documentElement.dataset.theme = theme.value;
  });
});

export function useThemeStore() {
  return { theme };
}
