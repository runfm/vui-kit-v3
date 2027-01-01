import { createWebHistory, createRouter } from 'vue-router';

import DefaultLayout from '@/layouts/default/default_layout.vue';
import BackdropPage from '@/pages/backdrop/backdrop_page.vue';
import ButtonPage from '@/pages/button/button_page.vue';
import ContextMenuPage from '@/pages/context_menu/context_menu_page.vue';
import DateOperationsPage from '@/pages/date_operations/date_operations_page.vue';
import HintPage from '@/pages/hint/hint_page.vue';
import MessagesPage from '@/pages/messages/messages_page.vue';
import OverflowPage from '@/pages/overflow/overflow_page.vue';
import PinchDragDetectionPage from '@/pages/pinch_drag_detection/pinch_drag_detection_page.vue';
import SwipeDetectionPage from '@/pages/swipe_detection/swipe_detection_page.vue';
import TextInputPage from '@/pages/text_input/text_input_page.vue';
import SwitcherPage from '@/pages/switcher/switcher_page.vue';
import TagsPage from '@/pages/tags/tags_page.vue';
import LoaderPage from '@/pages/loader/loader_page.vue';
import PalettePage from '@/pages/palette/palette_page.vue';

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
        path: 'button',
        component: ButtonPage,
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
      {
        path: 'context_menu',
        component: ContextMenuPage,
      },
      {
        path: 'swipe-detection',
        component: SwipeDetectionPage,
      },
      {
        path: 'pinch-drag-detection',
        component: PinchDragDetectionPage,
      },
      {
        path: 'date-operations',
        component: DateOperationsPage,
      },
      {
        path: 'tags',
        component: TagsPage,
      },
      {
        path: 'overflow',
        component: OverflowPage,
      },
      {
        path: 'loader',
        component: LoaderPage,
      },
      {
        path: 'palette',
        component: PalettePage,
      },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
