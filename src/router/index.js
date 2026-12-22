import { createWebHistory, createRouter } from 'vue-router';

import DefaultLayout from '@/layouts/default/default_layout.vue';
import BackdropPage from '@/pages/backdrop/backdrop_page.vue';
import HintPage from '@/pages/hint/hint_page.vue';
import MessagesPage from '@/pages/messages/messages_page.vue';
import TextInputPage from '@/pages/text_input/text_input_page.vue';
import SwitcherPage from '@/pages/switcher/switcher_page.vue';

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    redirect: '/text-input',
    children: [
      {
        path: 'text-input',
        component: TextInputPage,
      },
      {
        path: 'switcher',
        component: SwitcherPage,
      },
      {
        path: 'backdrop',
        component: BackdropPage,
      },
      {
        path: 'hint',
        component: HintPage,
      },
      {
        path: 'messages',
        component: MessagesPage,
      },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
