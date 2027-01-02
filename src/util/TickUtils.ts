import type { float64 } from '@verifyscript/core';
import { getAngledRectangleWidth } from './CartesianUtils';
import { getEveryNth } from './getEveryNth';
import { Size, CartesianTickItem, CartesianViewBoxRequired } from './types';

/**
 * @requires contentSize.width >= 1 && contentSize.width <= 1000000 && contentSize.height >= 0 && contentSize.height <= 1000000 && unitSize.width >= 0 && unitSize.width <= 1000000 && unitSize.height >= 0 && unitSize.height <= 1000000 && angle !== undefined && Number.isFinite(angle)
 * @ensures positive: result >= 0 || Number.isNaN(result)
 */
export function getAngledTickWidth(contentSize: Size, unitSize: Size, angle: number | undefined) {
  const size = { width: contentSize.width + unitSize.width, height: contentSize.height + unitSize.height };

  return getAngledRectangleWidth(size, angle);
}

/**
 * @ensures forward: implies(sign === 1, Object.is(result.start, sizeKey === 'width' ? viewBox.x : viewBox.y) && Object.is(result.end, sizeKey === 'width' ? viewBox.x + viewBox.width : viewBox.y + viewBox.height))
 * @ensures backward: implies(sign !== 1, Object.is(result.end, sizeKey === 'width' ? viewBox.x : viewBox.y) && Object.is(result.start, sizeKey === 'width' ? viewBox.x + viewBox.width : viewBox.y + viewBox.height))
 */
export function getTickBoundaries(
  viewBox: CartesianViewBoxRequired,
  sign: float64,
  sizeKey: string,
): { readonly start: float64; readonly end: float64 } {
  const isWidth = sizeKey === 'width';
  const { x, y, width, height } = viewBox;
  if (sign === 1) {
    return {
      start: isWidth ? x : y,
      end: isWidth ? x + width : y + height,
    };
  }
  return {
    start: isWidth ? x + width : y + height,
    end: isWidth ? x : y,
  };
}

/**
 * @pure getSize
 * @ensures hiddenOutside: implies(sign * tickPosition < sign * start || sign * tickPosition > sign * end, !result)
 * @ensures startFits: implies(result, sign * (tickPosition - (sign * getSize()) / 2 - start) >= 0)
 * @ensures endFits: implies(result, sign * (tickPosition + (sign * getSize()) / 2 - end) <= 0)
 */
export function isVisible(
  sign: number,
  tickPosition: number,
  getSize: () => number,
  start: number,
  end: number,
): boolean {
  /* Since getSize() is expensive (it reads the ticks' size from the DOM), we do this check first to avoid calculating
   * the tick's size. */
  if (sign * tickPosition < sign * start || sign * tickPosition > sign * end) {
    return false;
  }

  const size = getSize();

  return sign * (tickPosition - (sign * size) / 2 - start) >= 0 && sign * (tickPosition + (sign * size) / 2 - end) <= 0;
}

export function getNumberIntervalTicks(
  ticks: ReadonlyArray<CartesianTickItem>,
  interval: number,
): ReadonlyArray<CartesianTickItem> | undefined {
  return getEveryNth(ticks, interval + 1);
}
