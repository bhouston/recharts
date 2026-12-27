import type { float64 } from '@rattlescript/core';
import { RechartsRootState } from '../store';
import { Margin } from '../../util/types';

/**
 * @ensures Object.is(result, state.layout.width)
 */
export const selectChartWidth = (state: RechartsRootState): float64 => state.layout.width;

/**
 * @ensures Object.is(result, state.layout.height)
 */
export const selectChartHeight = (state: RechartsRootState): float64 => state.layout.height;

/**
 * @ensures same: Object.is(result, state.layout.scale)
 */
export const selectContainerScale: (state: RechartsRootState) => float64 = state => state.layout.scale;

/**
 * @ensures same: Object.is(result.top, state.layout.margin.top) && Object.is(result.right, state.layout.margin.right) && Object.is(result.bottom, state.layout.margin.bottom) && Object.is(result.left, state.layout.margin.left)
 */
export const selectMargin = (state: RechartsRootState): Margin => state.layout.margin;
