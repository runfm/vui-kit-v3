import { createApp } from 'vue';
import { router } from './router';
import { useThemeStore } from './shared/store/use_theme.store';
import './style/index.scss';
import './style/index.css';
import App from './App.vue';

const app = createApp(App);
const uiComponents = import.meta.glob('./ui/**/*.vue', { eager: true });

for (const [path, module] of Object.entries(uiComponents)) {
  const fileName = path.slice(path.lastIndexOf('/') + 1).replace(/\.vue$/, '');
  const componentName =
    module.default.name ||
    fileName.replace(/(^|_)([a-z])/g, (_, separator, letter) => letter.toUpperCase());
  app.component(componentName, module.default);
}

app.use(router);
app.mount('#app');

useThemeStore();
