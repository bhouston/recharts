import type { float64 } from '@verifyscript/core';
import { ChartOffsetInternal, Coordinate, LayoutType } from '../types';

export type CursorRectangle = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * @ensures band: Object.is(layout === 'horizontal' ? result.width : result.height, tooltipAxisBandSize)
 * @ensures across: Object.is(layout === 'horizontal' ? result.height : result.width, (layout === 'horizontal' ? offset.height : offset.width) - 1)
 * @ensures horizontal: implies(layout === 'horizontal', Object.is(result.x, activeCoordinate.x - tooltipAxisBandSize / 2) && Object.is(result.y, offset.top + 0.5))
 * @ensures vertical: implies(layout !== 'horizontal', Object.is(result.x, offset.left + 0.5) && Object.is(result.y, activeCoordinate.y - tooltipAxisBandSize / 2))
 */
export function getCursorRectangle(
  layout: LayoutType,
  activeCoordinate: Coordinate,
  offset: ChartOffsetInternal,
  tooltipAxisBandSize: float64,
): { readonly x: float64; readonly y: float64; readonly width: float64; readonly height: float64 } {
  const halfSize = tooltipAxisBandSize / 2;

  return {
    x: layout === 'horizontal' ? activeCoordinate.x - halfSize : offset.left + 0.5,
    y: layout === 'horizontal' ? offset.top + 0.5 : activeCoordinate.y - halfSize,
    width: layout === 'horizontal' ? tooltipAxisBandSize : offset.width - 1,
    height: layout === 'horizontal' ? offset.height - 1 : tooltipAxisBandSize,
  };
}
