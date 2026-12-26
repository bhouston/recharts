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

export const selectContainerScale: (state: RechartsRootState) => number = state => state.layout.scale;

export const selectMargin = (state: RechartsRootState): Margin => state.layout.margin;
