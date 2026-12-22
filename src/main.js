import { createApp } from 'vue';
import { router } from './router';
import { useThemeStore } from './shared/store/use_theme.store';
import './style/index.scss';
import './style/index.css';
import App from './App.vue';

const app = createApp(App);
const uiComponents = import.meta.glob('./ui/**/*.vue', { eager: true });

for (const [path, module] of Object.entries(uiComponents)) {
  const componentName = path.slice(path.lastIndexOf('/') + 1).replace(/\.vue$/, '');
  app.component(componentName, module.default);
}

app.use(router);
app.mount('#app');

useThemeStore();
