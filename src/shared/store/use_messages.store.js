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
    if (timer.timeout_id !== null) {
      clearTimeout(timer.timeout_id);
    }
    timers.delete(message_id);
  }

  if (
    message.stacked &&
    !messages.value.some((currentMessage) => currentMessage.stack_id === message.stack_id)
  ) {
    stackIds.delete(message.group_type);
  }
}

function pauseMessage(message_id) {
  const timer = timers.get(message_id);

  if (!timer || timer.timeout_id === null) {
    return;
  }

  clearTimeout(timer.timeout_id);
  timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.started_at));
  timer.timeout_id = null;
}

function resumeMessage(message_id) {
  const timer = timers.get(message_id);

  if (!timer || timer.timeout_id !== null) {
    return;
  }

  timer.started_at = Date.now();
  timer.timeout_id = setTimeout(() => deleteMessage(message_id), timer.remaining);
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
    duration_ms: duration === null ? null : Math.max(0, Number(duration) * 1000),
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

  if (message.duration_ms !== null) {
    const timer = {
      remaining: message.duration_ms,
      started_at: Date.now(),
      timeout_id: null,
    };
    timer.timeout_id = setTimeout(() => deleteMessage(id), timer.remaining);
    timers.set(id, timer);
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
    pauseMessage,
    resumeMessage,
    showInfo,
    showSuccess,
    showWarning,
    showError,
    showMessage,
  };
}
