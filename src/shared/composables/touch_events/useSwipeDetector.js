import { onBeforeUnmount, onMounted, ref, unref, watch } from 'vue';

/**
 * @typedef {'left' | 'right' | 'up' | 'down'} SwipeDirection
 * @typedef {{ direction: SwipeDirection, deltaX: number, deltaY: number, event: PointerEvent }} SwipeDetail
 */

/**
 * Detects pointer swipes on an element.
 *
 * @param {import('vue').MaybeRef<HTMLElement | null>} target
 * @param {{
 *   threshold?: number,
 *   onSwipe?: (swipe: SwipeDetail) => void,
 * }} [options]
 */
export function useSwipeDetector(target, options = {}) {
  const { threshold = 50, onSwipe } = options;

  if (!Number.isFinite(threshold) || threshold <= 0) {
    throw new RangeError('Swipe threshold must be a positive finite number');
  }

  if (onSwipe !== undefined && typeof onSwipe !== 'function') {
    throw new TypeError('onSwipe must be a function');
  }

  const isSwiping = ref(false);
  const direction = ref(null);
  const deltaX = ref(0);
  const deltaY = ref(0);

  let element;
  let isMounted = false;
  let activePointerId = null;
  let startX = 0;
  let startY = 0;

  function updatePosition(event) {
    deltaX.value = event.clientX - startX;
    deltaY.value = event.clientY - startY;

    if (Math.hypot(deltaX.value, deltaY.value) < threshold) {
      direction.value = null;
      return;
    }

    if (Math.abs(deltaX.value) >= Math.abs(deltaY.value)) {
      direction.value = deltaX.value > 0 ? 'right' : 'left';
    } else {
      direction.value = deltaY.value > 0 ? 'down' : 'up';
    }
  }

  function handlePointerDown(event) {
    if (event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) {
      return;
    }

    activePointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    isSwiping.value = true;
    direction.value = null;
    deltaX.value = 0;
    deltaY.value = 0;
    element.setPointerCapture?.(event.pointerId);
  }

  function handlePointerMove(event) {
    if (!isSwiping.value || event.pointerId !== activePointerId) {
      return;
    }

    updatePosition(event);
  }

  function handlePointerUp(event) {
    if (!isSwiping.value || event.pointerId !== activePointerId) {
      return;
    }

    updatePosition(event);
    const swipe =
      direction.value === null
        ? null
        : {
            direction: direction.value,
            deltaX: deltaX.value,
            deltaY: deltaY.value,
            event,
          };

    isSwiping.value = false;
    activePointerId = null;

    if (swipe) {
      onSwipe?.(swipe);
    }
  }

  function handlePointerCancel(event) {
    if (!isSwiping.value || event.pointerId !== activePointerId) {
      return;
    }

    isSwiping.value = false;
    activePointerId = null;
    direction.value = null;
    deltaX.value = 0;
    deltaY.value = 0;
  }

  function detachListeners() {
    element?.removeEventListener('pointerdown', handlePointerDown);
    element?.removeEventListener('pointermove', handlePointerMove);
    element?.removeEventListener('pointerup', handlePointerUp);
    element?.removeEventListener('pointercancel', handlePointerCancel);
    element = null;
    isSwiping.value = false;
    activePointerId = null;
  }

  function attachListeners(nextElement) {
    if (!nextElement || typeof nextElement.addEventListener !== 'function') {
      return;
    }

    element = nextElement;
    element.addEventListener('pointerdown', handlePointerDown);
    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('pointerup', handlePointerUp);
    element.addEventListener('pointercancel', handlePointerCancel);
  }

  onMounted(() => {
    isMounted = true;
    attachListeners(unref(target));
  });

  watch(
    () => unref(target),
    (nextElement) => {
      if (isMounted && nextElement !== element) {
        detachListeners();
        attachListeners(nextElement);
      }
    },
    { flush: 'post' }
  );

  onBeforeUnmount(detachListeners);

  return {
    isSwiping,
    direction,
    deltaX,
    deltaY,
  };
}
