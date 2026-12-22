import { ref } from 'vue';

const messages = ref([]);
const stack_length = ref(5);
const timers = new Map();
const stackIds = new Map();
let nextMessageId = 1;
let nextStackId = 1;

function deleteMessage(message_id) {
  const messageIndex = messages.value.findIndex((message) => message.id === message_id);

  if (messageIndex === -1) {
    return;
  }

  const [message] = messages.value.splice(messageIndex, 1);
  const timer = timers.get(message_id);

  if (timer !== undefined) {
    clearTimeout(timer);
    timers.delete(message_id);
  }

  if (
    message.stacked &&
    !messages.value.some((currentMessage) => currentMessage.stack_id === message.stack_id)
  ) {
    stackIds.delete(message.group_type);
  }
}

function addMessage(
  { text, type, group_type, stacked = false, duration = 5 } = {},
) {
  const id = `message-${nextMessageId++}`;
  let stack_id;

  if (stacked) {
    stack_id = stackIds.get(group_type);

    if (stack_id === undefined) {
      stack_id = nextStackId++;
      stackIds.set(group_type, stack_id);
    }
  }

  const message = {
    id,
    text,
    type,
    group_type,
    stacked,
    stack_id,
  };

  messages.value.unshift(message);

  if (stacked) {
    const groupMessages = messages.value.filter(
      (currentMessage) => currentMessage.stack_id === stack_id,
    );

    while (groupMessages.length > stack_length.value) {
      deleteMessage(groupMessages.pop().id);
    }
  }

  if (duration !== null) {
    timers.set(id, setTimeout(() => deleteMessage(id), Math.max(0, Number(duration) * 1000)));
  }

  return id;
}

function showTypedMessage(type, message, options = {}) {
  if (typeof message === 'object' && message !== null) {
    return addMessage({ ...message, type });
  }

  return addMessage({ ...options, text: message, type });
}

function showInfo(message, options) {
  return showTypedMessage('info', message, options);
}

function showSuccess(message, options) {
  return showTypedMessage('success', message, options);
}

function showWarning(message, options) {
  return showTypedMessage('warning', message, options);
}

function showError(message, options) {
  return showTypedMessage('error', message, options);
}

function showMessage(message) {
  return addMessage(message);
}

export function useMessagesStore() {
  return {
    messages,
    stack_length,
    addMessage,
    deleteMessage,
    showInfo,
    showSuccess,
    showWarning,
    showError,
    showMessage,
  };
}
