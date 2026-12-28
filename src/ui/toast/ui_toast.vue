<template>
  <div class="ui-toast-container position-fixed z-1000" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="entry in toastEntries"
        :key="entry.key"
        class="ui-toast__stack position-relative"
        :class="{ 'ui-toast__stack--stacked': entry.stacked }"
        :style="getStackStyle(entry)"
      >
        <TransitionGroup name="toast">
          <div
            v-for="(message, index) in entry.messages"
            :key="message.id"
            class="ui-toast__item"
            :class="{
              'ui-toast__item--stacked': entry.stacked,
              'ui-toast__item--stacked-front': entry.stacked && index === 0,
            }"
            :style="getStackItemStyle(index, entry.messages.length, entry.stacked)"
          >
            <article
              class="ui-toast flex align-items-center gap-3 border-radius"
              :class="`ui-toast--${getVisualType(message.type)}`"
              :style="getStackVisualStyle(index, entry.stacked)"
              role="button"
              tabindex="0"
              @click="deleteMessage(message.id)"
              @keydown.enter.space.prevent="deleteMessage(message.id)"
              @mouseenter="pauseMessage(message.id)"
              @mouseleave="resumeMessage(message.id)"
            >
              <div
                v-if="message.duration_ms !== null"
                class="ui-toast__progress"
                :style="{ '--toast-duration': `${message.duration_ms}ms` }"
                aria-hidden="true"
              />
              <div class="ui-toast__icon">
                <slot name="icon" :message="message" :type="message.type">
                  <component :is="getIcon(message.type)" :size="22" />
                </slot>
              </div>
              <div class="ui-toast__content">
                <slot :message="message" :text="message.text" :type="message.type">
                  {{ message.text }}
                </slot>
              </div>
            </article>
          </div>
        </TransitionGroup>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
defineOptions({ name: 'UiToast' });

import { computed } from 'vue';
import { useMessagesStore } from '@/shared/store/use_messages.store';
import UiIconErrorFilled from '@/ui/icon/fill/ui_icon_error_filled.vue';
import UiIconInfoFilled from '@/ui/icon/fill/ui_icon_info_filled.vue';
import UiIconSuccessFilled from '@/ui/icon/fill/ui_icon_success_filled.vue';
import UiIconWarningFilled from '@/ui/icon/fill/ui_icon_warning_filled.vue';

const { messages, deleteMessage, pauseMessage, resumeMessage } = useMessagesStore();

const icons = {
  info: UiIconInfoFilled,
  warning: UiIconWarningFilled,
  success: UiIconSuccessFilled,
  error: UiIconErrorFilled,
};

const toastEntries = computed(() => {
  const entries = [];
  const stacks = new Map();

  for (const message of messages.value) {
    if (!message.stacked) {
      entries.push({
        key: message.id,
        stacked: false,
        messages: [message],
      });
      continue;
    }

    let entry = stacks.get(message.stack_id);

    if (!entry) {
      entry = {
        key: `stack-${message.stack_id}`,
        stacked: true,
        messages: [],
      };
      stacks.set(message.stack_id, entry);
      entries.push(entry);
    }

    entry.messages.push(message);
  }

  return entries;
});

function getVisualType(type) {
  return Object.hasOwn(icons, type) ? type : 'info';
}

function getIcon(type) {
  return icons[getVisualType(type)];
}

function getStackItemStyle(index, length, stacked) {
  if (!stacked) {
    return undefined;
  }

  const offset = (length - 1) * 8;

  return {
    top: index === 0 ? '0px' : `${offset - index * 8}px`,
    zIndex: length - index,
  };
}

function getStackVisualStyle(index, stacked) {
  if (!stacked) {
    return undefined;
  }

  return {
    '--toast-stack-scale': 1 - index * 0.025,
  };
}

function getStackStyle(entry) {
  if (!entry.stacked) {
    return undefined;
  }

  return {
    '--toast-stack-offset': `${(entry.messages.length - 1) * 8}px`,
  };
}
</script>

<style scoped>
.ui-toast-container {
  top: 1rem;
  right: 1rem;
  width: min(24rem, calc(100vw - 2rem));
  pointer-events: none;
}

.ui-toast__stack {
  margin-bottom: 0.75rem;
  pointer-events: none;
}

.ui-toast__stack--stacked {
  padding-top: var(--toast-stack-offset);
}

.ui-toast__item {
  width: 100%;
  position: relative;
}

.ui-toast__item--stacked {
  position: absolute;
}

.ui-toast__item--stacked-front {
  position: relative;
}

.ui-toast {
  position: relative;
  width: 100%;
  transform: scale(var(--toast-stack-scale, 1));
  overflow: hidden;
  padding: 0.875rem;
  border: 1px solid var(--color-border);
  border-left: 0.25rem solid var(--toast-accent);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 18%);
  pointer-events: auto;
  cursor: pointer;
}

.ui-toast__progress {
  position: absolute;
  z-index: 0;
  inset: 0 auto 0 0;
  width: 100%;
  background-color: var(--toast-accent);
  pointer-events: none;
  animation: toast-progress var(--toast-duration) linear forwards;
}

[data-theme='dark'] .ui-toast__progress {
  opacity: 0.09;
}

[data-theme='light'] .ui-toast__progress {
  opacity: 0.04;
}

.ui-toast:hover .ui-toast__progress {
  animation-play-state: paused;
}

.ui-toast--success {
  --toast-accent: var(--color-green-50);
}

.ui-toast--warning {
  --toast-accent: var(--color-orange-50);
}

.ui-toast--info {
  --toast-accent: var(--color-blue-50);
}

.ui-toast--error {
  --toast-accent: var(--color-red-50);
}

.ui-toast__icon {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  color: var(--toast-accent);
}

.ui-toast__content {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.toast-enter-active,
.toast-leave-active,
.toast-move {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(1rem);
}

.toast-leave-active {
  position: absolute;
}

@keyframes toast-progress {
  to {
    width: 0;
  }
}
</style>
