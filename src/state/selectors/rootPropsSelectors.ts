import type { float64 } from '@verifyscript/core';
import { RechartsRootState } from '../store';
import { StackOffsetType } from '../../util/types';
import { SyncMethod } from '../../synchronisation/types';
import { BaseValue } from '../../cartesian/Area';

/**
 * @ensures none: implies(state.rootProps.maxBarSize === undefined, result === undefined)
 * @ensures size: implies(state.rootProps.maxBarSize !== undefined, Object.is(result, state.rootProps.maxBarSize))
 */
export const selectRootMaxBarSize = (state: RechartsRootState): float64 | undefined => state.rootProps.maxBarSize;
/**
 * @ensures Object.is(result, state.rootProps.barGap)
 */
export const selectBarGap = (state: RechartsRootState): string | number => state.rootProps.barGap;
/**
 * @ensures Object.is(result, state.rootProps.barCategoryGap)
 */
export const selectBarCategoryGap = (state: RechartsRootState): string | number => state.rootProps.barCategoryGap;
/**
 * @ensures Object.is(result, state.rootProps.barSize)
 */
export const selectRootBarSize = (state: RechartsRootState): string | number | undefined => state.rootProps.barSize;
/**
 * @ensures result === state.rootProps.stackOffset
 */
export const selectStackOffsetType = (state: RechartsRootState): StackOffsetType => state.rootProps.stackOffset;
/**
 * @ensures result === state.rootProps.reverseStackOrder
 */
export const selectReverseStackOrder = (state: RechartsRootState): boolean => state.rootProps.reverseStackOrder;
/**
 * @ensures result === state.options.chartName
 */
export const selectChartName = (state: RechartsRootState) => state.options.chartName;

/**
 * @ensures Object.is(result, state.rootProps.syncId)
 */
export const selectSyncId = (state: RechartsRootState) => state.rootProps.syncId;
export const selectSyncMethod = (state: RechartsRootState): SyncMethod => state.rootProps.syncMethod;
export const selectEventEmitter = (state: RechartsRootState) => state.options.eventEmitter;
/**
 * @ensures same: Object.is(result, state.rootProps.baseValue)
 */
export const selectChartBaseValue: (state: RechartsRootState) => BaseValue | undefined = (state: RechartsRootState) =>
  state.rootProps.baseValue;
