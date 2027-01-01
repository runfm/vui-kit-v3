import { onBeforeUnmount, onMounted, ref, unref, watch } from 'vue';

/**
 * @typedef {{
 *   centerX: number,
 *   centerY: number,
 *   pointerCount: number,
 *   event: PointerEvent,
 * }} GesturePosition
 * @typedef {GesturePosition & {
 *   deltaX: number,
 *   deltaY: number,
 *   totalX: number,
 *   totalY: number,
 * }} DragDetail
 * @typedef {GesturePosition & {
 *   distance: number,
 *   scale: number,
 *   scaleDelta: number,
 * }} PinchDetail
 * @typedef {GesturePosition & {
 *   rotation: number,
 *   rotationDelta: number,
 * }} RotateDetail
 */

/**
 * Detects one- and two-pointer drag, pinch, and rotation gestures.
 *
 * @param {import('vue').MaybeRef<HTMLElement | null>} target
 * @param {{
 *   pinchThreshold?: number,
 *   rotationThreshold?: number,
 *   onDrag?: (gesture: DragDetail) => void,
 *   onPinch?: (gesture: PinchDetail) => void,
 *   onRotate?: (gesture: RotateDetail) => void,
 * }} [options]
 */
export function usePinchDragDetector(target, options = {}) {
  const { pinchThreshold = 0.01, rotationThreshold = 2, onDrag, onPinch, onRotate } = options;

  if (!Number.isFinite(pinchThreshold) || pinchThreshold <= 0) {
    throw new RangeError('Pinch threshold must be a positive finite number');
  }

  if (!Number.isFinite(rotationThreshold) || rotationThreshold <= 0) {
    throw new RangeError('Rotation threshold must be a positive finite number');
  }

  for (const [name, callback] of Object.entries({ onDrag, onPinch, onRotate })) {
    if (callback !== undefined && typeof callback !== 'function') {
      throw new TypeError(`${name} must be a function`);
    }
  }

  const pointerCount = ref(0);
  const isDragging = ref(false);
  const isPinching = ref(false);
  const isRotating = ref(false);
  const deltaX = ref(0);
  const deltaY = ref(0);
  const totalX = ref(0);
  const totalY = ref(0);
  const centerX = ref(0);
  const centerY = ref(0);
  const scale = ref(1);
  const rotation = ref(0);

  const pointers = new Map();
  let element;
  let isMounted = false;
  let previousCenter;
  let pairStartDistance = 0;
  let previousScale = 1;
  let previousAngle = 0;

  function getCenter() {
    const activePointers = Array.from(pointers.values());
    const position = activePointers.reduce(
      (center, pointer) => ({
        x: center.x + pointer.x / activePointers.length,
        y: center.y + pointer.y / activePointers.length,
      }),
      { x: 0, y: 0 }
    );

    return position;
  }

  function getPairMetrics() {
    const [first, second] = pointers.values();
    const deltaX = second.x - first.x;
    const deltaY = second.y - first.y;

    return {
      distance: Math.hypot(deltaX, deltaY),
      angle: (Math.atan2(deltaY, deltaX) * 180) / Math.PI,
    };
  }

  function resetPairState() {
    isPinching.value = false;
    isRotating.value = false;
    scale.value = 1;
    rotation.value = 0;
    previousScale = 1;
    previousAngle = 0;
    pairStartDistance = 0;
  }

  function startPairGesture() {
    const { distance, angle } = getPairMetrics();

    pairStartDistance = distance;
    previousAngle = angle;
    previousScale = 1;
    scale.value = 1;
    rotation.value = 0;
    isPinching.value = false;
    isRotating.value = false;
  }

  function updatePairGesture(event, center) {
    const { distance, angle } = getPairMetrics();

    if (pairStartDistance === 0) {
      if (distance > 0) {
        pairStartDistance = distance;
        previousAngle = angle;
      }
      return;
    }

    const nextScale = distance / pairStartDistance;
    const scaleDelta = nextScale - previousScale;
    scale.value = nextScale;
    isPinching.value = Math.abs(nextScale - 1) >= pinchThreshold;

    if (isPinching.value && scaleDelta !== 0) {
      onPinch?.({
        distance,
        scale: nextScale,
        scaleDelta,
        centerX: center.x,
        centerY: center.y,
        pointerCount: 2,
        event,
      });
    }
    previousScale = nextScale;

    const rotationDelta = distance === 0 ? 0 : normalizeAngle(angle - previousAngle);
    if (distance > 0) {
      previousAngle = angle;
    }
    rotation.value += rotationDelta;
    isRotating.value = Math.abs(rotation.value) >= rotationThreshold;

    if (isRotating.value && rotationDelta !== 0) {
      onRotate?.({
        rotation: rotation.value,
        rotationDelta,
        centerX: center.x,
        centerY: center.y,
        pointerCount: 2,
        event,
      });
    }
  }

  function updateGesture(event) {
    const center = getCenter();
    const nextDeltaX = center.x - previousCenter.x;
    const nextDeltaY = center.y - previousCenter.y;

    centerX.value = center.x;
    centerY.value = center.y;
    deltaX.value = nextDeltaX;
    deltaY.value = nextDeltaY;
    previousCenter = center;

    if (nextDeltaX !== 0 || nextDeltaY !== 0) {
      isDragging.value = true;
      totalX.value += nextDeltaX;
      totalY.value += nextDeltaY;
      onDrag?.({
        deltaX: nextDeltaX,
        deltaY: nextDeltaY,
        totalX: totalX.value,
        totalY: totalY.value,
        centerX: center.x,
        centerY: center.y,
        pointerCount: pointers.size,
        event,
      });
    }

    if (pointers.size === 2) {
      updatePairGesture(event, center);
    }
  }

  function rebaseCenter() {
    if (pointers.size === 0) {
      pointerCount.value = 0;
      isDragging.value = false;
      resetPairState();
      return;
    }

    const center = getCenter();
    pointerCount.value = pointers.size;
    centerX.value = center.x;
    centerY.value = center.y;
    deltaX.value = 0;
    deltaY.value = 0;
    previousCenter = center;

    if (pointers.size === 2) {
      startPairGesture();
    } else {
      resetPairState();
    }
  }

  function handlePointerDown(event) {
    if (
      pointers.has(event.pointerId) ||
      pointers.size >= 2 ||
      (event.pointerType === 'mouse' && event.button !== 0)
    ) {
      return;
    }

    if (
      pointers.size === 1 &&
      (event.pointerType !== 'touch' || pointers.values().next().value.pointerType !== 'touch')
    ) {
      return;
    }

    pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
      pointerType: event.pointerType,
    });

    if (pointers.size === 1) {
      totalX.value = 0;
      totalY.value = 0;
      isDragging.value = false;
      resetPairState();
    }

    rebaseCenter();
    element.setPointerCapture?.(event.pointerId);
  }

  function handlePointerMove(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) {
      return;
    }

    pointer.x = event.clientX;
    pointer.y = event.clientY;
    updateGesture(event);
  }

  function handlePointerUp(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) {
      return;
    }

    pointer.x = event.clientX;
    pointer.y = event.clientY;
    updateGesture(event);
    pointers.delete(event.pointerId);
    rebaseCenter();
  }

  function handlePointerCancel(event) {
    if (!pointers.delete(event.pointerId)) {
      return;
    }

    rebaseCenter();
  }

  function detachListeners() {
    element?.removeEventListener('pointerdown', handlePointerDown);
    element?.removeEventListener('pointermove', handlePointerMove);
    element?.removeEventListener('pointerup', handlePointerUp);
    element?.removeEventListener('pointercancel', handlePointerCancel);
    element = null;
    pointers.clear();
    rebaseCenter();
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
    pointerCount,
    isDragging,
    isPinching,
    isRotating,
    deltaX,
    deltaY,
    totalX,
    totalY,
    centerX,
    centerY,
    scale,
    rotation,
  };
}

function normalizeAngle(angle) {
  if (angle > 180) {
    return angle - 360;
  }

  if (angle < -180) {
    return angle + 360;
  }

  return angle;
}
